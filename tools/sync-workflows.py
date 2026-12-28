"""Refresh browser functions from sibling library checkouts after their PRs merge."""
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
projects = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent
functions = {'csvstride':'convert','bloodframe':'analyze','timestride':'analyze',
             'spanstride':'analyze','sheetstride':'report','pagestride':'report','docstride':'report'}
site = root / 'site'
# Keep every embedded adapter and its matching binary together.
for folder in site.iterdir():
    name = folder.name
    if not folder.is_dir() or not (folder / (name + '.wasm')).exists():
        continue
    library = projects / name / 'web'
    for rel in [name + '.mjs', name + '.wasm', name + '.d.mts', 'workbench/bridge.mjs']:
        if (folder / rel).is_file():
            (folder / rel).write_bytes((library / rel).read_bytes())

# Publish the keyboard-accessible file reader next to its matching adapter.
peak = projects / 'peakstride' / 'web'
target = site / 'peakstride'
(target / 'viewport.mjs').write_bytes((peak / 'viewport.mjs').read_bytes())
marker = '<section class="quick" id="range-reader"'
source = (peak / 'index.html').read_text(encoding='utf8')
fragment = source[source.index(marker):source.index('<!-- comparisons -->')]
page = (target / 'index.html').read_text(encoding='utf8')
before = page.split(marker)[0] if marker in page else page.split('<!-- comparisons -->')[0]
(target / 'index.html').write_text(before + fragment + page[page.index('<!-- comparisons -->'):], encoding='utf8')

for project, command in functions.items():
    library = projects / project
    bridge = library / 'web/workbench/bridge.mjs'
    if project in ('sheetstride', 'pagestride'):
        function = bridge.read_text(encoding='utf8').strip().replace(
            'export function processData(', 'export function run(')
    else:
        text = (library / 'tools' / (command + '.mjs')).read_text(encoding='utf8')
        start = text.index('export function run(')
        end = text.index('if(process.argv[1]',start)
        function = text[start:end].strip().replace('export function run(', 'export function run(api,')
    if 'process.' in function or 'Buffer.' in function:
        raise ValueError('Expected a portable function for '+project)
    out = site / 'workflows' / (project + '.mjs')
    out.parent.mkdir(exist_ok=True)
    out.write_text('// From Bloodstride-Labs/'+project+'/tools/'+command+'.mjs via tools/sync-workflows.py\n'+function+'\n',encoding='utf8')
