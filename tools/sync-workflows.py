"""Refresh browser functions from sibling library checkouts after their PRs merge."""
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
projects = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent
functions = {'csvstride':'convert','bloodframe':'analyze','timestride':'analyze',
             'spanstride':'analyze','sheetstride':'report','pagestride':'report','docstride':'report'}
site = root / 'site'
for project, command in functions.items():
    library = projects / project
    for extension in ['wasm','mjs']:
        asset = project + '.' + extension
        (site / project / asset).write_bytes((library / 'web' / asset).read_bytes())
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
