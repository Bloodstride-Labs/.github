"""Read-only deployment and first-time contributor checks. Never check out a PR."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import os
import sys
import time
import urllib.request

LABS = 'https://bloodstride-labs.vercel.app'
PAGES = {
    'spanstride': (LABS+'/spanstride', ['Spanstride','Input format','Run locally'], 'spanstride.wasm'),
    'timestride': (LABS+'/timestride', ['Timestride','Input format','Run locally'], 'timestride.wasm'),
    'csvstride': (LABS+'/csvstride', ['Csvstride','Delimited data','Setup'], 'csvstride.wasm'),
    'jsonstride': (LABS+'/jsonstride', ['Jsonstride','JSON tools','Setup'], 'jsonstride.wasm'),
    'textstride': (LABS+'/textstride', ['Textstride','Fuzzy search','Setup'], 'textstride.wasm'),
    'forgestride': (LABS+'/forgestride', ['Forgestride','GitHub REST SDK','Setup'], 'forgestride.wasm'),
    'sheetstride': (LABS+'/sheetstride', ['Sheetstride','Excel tables','Setup'], 'sheetstride.wasm'),
    'docstride': (LABS+'/docstride', ['Docstride','Word reports','Setup'], 'docstride.wasm'),
    'pagestride': (LABS+'/pagestride', ['Pagestride','PDF generation','Setup'], 'pagestride.wasm'),
    'mathstride': (LABS+'/mathstride', ['Mathstride','Numerical computing','Setup'], 'mathstride.wasm'),
    'framegate': ('https://framegate.vercel.app', ['OpenCV','NumPy','Rust wide','Rust imageproc'], 'cases.json'),
    'maskstride': ('https://maskstride.vercel.app', ['OpenCV','NumPy','Pillow'], 'image-comparison.json'),
    'windowjoin': ('https://windowjoin.vercel.app', ['useCompact','codes'], 'results.json'),
    'pulse-asgi': ('https://pulse-asgi.vercel.app', ['Uvicorn','Granian','Hypercorn'], 'results.json'),
    'bloodframe': (LABS+'/bloodframe', ['Bloodframe','Rolling window','group'], 'bloodframe.wasm'),
    'runmask': (LABS+'/runmask', ['Runmask','COCO','Capture silhouette'], 'runmask.wasm'),
    'peakstride': (LABS+'/peakstride', ['Peakstride','NumPy reshape','NumPy reduceat'], 'peakstride.wasm'),
    '.github': (LABS, ['Framegate','Maskstride','Runmask','Peakstride','Windowjoin','Pulse ASGI'], 'project-stars.js')
}


def read(url):
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={'User-Agent':'Bloodstride-site-monitor'})
            if url.startswith('https://api.github.com/repos/Bloodstride-Labs/') and os.getenv('GH_TOKEN'):
                req.add_unredirected_header('Authorization', 'Bearer ' + os.environ['GH_TOKEN'])
            with urllib.request.urlopen(req, timeout=18) as response:
                data = response.read(10_000_001)
            if not data or len(data)>10_000_000:
                raise ValueError('Empty or oversized response')
            return data
        except OSError:
            if attempt == 2:
                raise
            time.sleep(2**attempt)


def inspect(name):
    url, labels, asset = PAGES[name]
    try:
        text = read(url+'/').decode()
        missing = [label for label in labels if label not in text]
        if missing:
            raise ValueError('Missing page markers: '+', '.join(missing))
        raw = read(url+'/'+asset)
        if asset.endswith('.wasm') and raw[:4]!=b'\0asm':
            raise ValueError('Invalid WebAssembly header')
        if asset.endswith('.json') and not json.loads(raw):
            raise ValueError('Missing benchmark data')
        if name=='framegate':
            data=json.loads(raw)
            if len(data)!=30 or sum('allFocused' in row for row in data)!=6:
                raise ValueError('Incomplete comparison coverage')
        if name=='.github':
            lab=read(LABS+'/workflows/').decode()
            if 'Build report' not in lab or 'createLab' not in read(LABS+'/workflows/core.mjs').decode():
                raise ValueError('Report Lab missing')
            checks=read(LABS+'/validation/').decode()
            if not all('id="'+n+'"' in checks for n in PAGES if n!='.github'):
                raise ValueError('Incomplete release checks page')
            guide=read(LABS+'/contribute').decode()
            if not all('data-project="'+n+'"' in guide for n in PAGES if n!='.github'):
                raise ValueError('Incomplete contribution directory')
        site = 'OK'
    except (OSError, ValueError, KeyError, TypeError) as exc:
        site = 'Failed'
        print(f'{name} public site check failed: {exc}',file=sys.stderr)
    api='https://api.github.com/repos/Bloodstride-Labs/'+name
    try:
        pulls = json.loads(read(api+'/pulls?state=open&per_page=100'))
        runs = json.loads(read(api+'/actions/runs?event=pull_request&per_page=100'))['workflow_runs']
        open_heads = {pr['head']['sha'] for pr in pulls}
        pending = {run['head_sha'] for run in runs if run['conclusion']=='action_required'}
        failed = {run['head_sha'] for run in runs if run['conclusion'] in ('failure','timed_out')}
        def numbers(heads):
            return ', '.join(f"[#{int(pr['number'])}](https://github.com/Bloodstride-Labs/{name}/pull/{int(pr['number'])})"
                             for pr in pulls if pr['head']['sha'] in heads) or '—'
        return site,str(len(pulls)),numbers(open_heads & pending),numbers(open_heads & failed)
    except (OSError, ValueError, TypeError, KeyError) as exc:
        print(f'{name} queue unavailable: {exc}',file=sys.stderr)
        return site,'Unavailable','—','—'


def main():
    summary=['## Production and pull requests','',
             '| Project | Live site | Open PRs | Needs run approval | Failed run on current head |',
             '| --- | --- | ---: | --- | --- |']
    bad=False
    with ThreadPoolExecutor(3) as pool:
        for name, (site, count, pending, failed) in zip(PAGES,pool.map(inspect,PAGES)):
            link=f'[{name}]({PAGES[name][0]})'
            summary.append(f'| {link} | {site} | {count} | {pending} | {failed} |')
            bad |= site!='OK' or count=='Unavailable'
    summary.extend(['','Queue covers the latest 100 open PRs and 100 pull-request runs per repository. Review reruns before acting. No code from forks is executed by this monitor.'])
    report='\n'.join(summary)
    print(report)
    if 'GITHUB_STEP_SUMMARY' in os.environ:
        Path(os.environ['GITHUB_STEP_SUMMARY']).write_text(report+'\n',encoding='utf8')
    if bad:
        raise SystemExit(1)


if __name__=='__main__':
    main()
