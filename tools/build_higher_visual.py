"""Compile the two languages together and check each assigned topic exactly once."""
import argparse
from collections import Counter
import json
import math
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
src = root / 'build'
parser = argparse.ArgumentParser()
parser.add_argument('--preview', action='store_true', help='Allow a partial bank for local testing')
preview = parser.parse_args().preview
modes = Counter()
bank = {}
problems = []
for name in ['science','tech','society','clinical','health']:
    plan_name = 'clinical' if name == 'health' else name
    plan = (src / f'visual-plan-{plan_name}.txt').read_text(encoding='utf-8-sig')
    expected = {s.partition('|')[0] for s in plan.splitlines() if s.strip()}
    if plan_name == 'clinical':
        expected = {key for key in expected if (int(key.split('.')[0]) >= 94) == (name == 'health')}
    path = src / f'visual-{name}.txt'
    if preview and not path.exists():
        continue
    for line in path.read_text(encoding='utf-8-sig').splitlines():
        if not line.strip():
            continue
        key, mode, *parts = [s.strip() for s in line.split('|')]
        rows = [[s.strip() for s in p.split('~')] for p in parts]
        error = ''
        if key in bank or key not in expected:
            error = 'unexpected or repeated key'
        elif mode not in {'match','compare','timeline','path','layers','cards','dial'}:
            error = 'unknown mode'
        elif not 2 <= len(parts) <= {'compare':2,'match':4}.get(mode,5):
            error = 'row count'
        elif any(len(row)!=4 or not all(row) or any('\ufffd' in s for s in row) for row in rows):
            error = 'incomplete translation'
        # Case is meaningful in genetic notation, formulas and source code.
        elif any(len({row[col] for row in rows})!=len(rows)
                 for col in ([0,1,2,3] if mode=='match' else [0,2])):
            error = 'repeated label or match target'
        elif key.split('.')[0] not in {'78','80','103'} and any(re.search('[А-Яа-яЁё]', s) for row in rows for s in row[2:]):
            error = 'Cyrillic in English'
        if error:
            problems.append(f'{name} {key} {mode} {error}')
            continue
        bank[key] = '|'.join([mode] + ['~'.join(row) for row in rows])
        modes[mode] += 1
    missing = expected-bank.keys()
    print(name,len(expected)-len(missing),'/',len(expected))
    if missing and not preview:
        problems.append(f'{name} missing {sorted(missing)[:15]}')
series = {}
for name in ['science','tech','society','clinical']:
    path = src / f'series-{name}.txt'
    if not path.exists() and preview:
        continue
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        if not line.strip():
            continue
        key,ru,en,values = [s.strip() for s in line.split('|')]
        v = list(map(float,values.split()))
        raw = bank.get(key, '')
        if not raw.startswith('dial|') or raw.count('|') != len(v) or not ru or not en or key in series or not all(map(math.isfinite,v)):
            problems.append(f'{name} {key} bad chart data')
            continue
        series[key] = [ru,en,v]
if problems:
    print(*problems,sep='\n')
    if not preview:
        raise SystemExit(1)
target = root / 'web/data/higher/visual.js'
target.write_text('"use strict";\nSP.higher.visuals = '+json.dumps(bank, ensure_ascii=False,indent=1)+';\n'
                  +'SP.higher.series = '+json.dumps(series,ensure_ascii=False)+';\n', encoding='utf-8')
print(len(bank),dict(modes),'charts',len(series))
