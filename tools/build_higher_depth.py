"""Assemble the bilingual study cases from the separate author files in build/.
The generated classic script works without a server or a network connection.
"""
from pathlib import Path
import argparse
import json
import re
from collections import Counter
from urllib.parse import urlsplit, urlunsplit

root = Path(__file__).resolve().parents[1]
src = root / 'build'
out = root / 'web/data/higher/depth.js'
authors = dict(science=[*range(1,28),101,102], tech=[*range(28,55),103],
               society=[*range(55,81),97,98,99],clinical=[*range(81,97),100])
parser = argparse.ArgumentParser()
parser.add_argument('--preview',action='store_true',help='Compile unfinished drafts for local browser testing')
preview = parser.parse_args().preview
records, sources = {}, {}
def source_link(link):
    p = urlsplit(link)
    ignore = {'trk', 'erid', 'ruleredirectid', 'os'}
    if p.hostname == 'openstax.org':
        ignore.add('query')
    if p.hostname == 'www.ncbi.nlm.nih.gov':
        ignore.add('report')
    query = '&'.join(pair for pair in p.query.split('&') if pair.split('=')[0] not in ignore)
    return urlunsplit(p._replace(query=query))
def rows(name, size):
    path = src / (name + '.txt')
    if preview and not path.exists():
        return
    for i, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(),1):
        if not line.strip():
            continue
        row = [s.strip() for s in line.split('|')]
        if len(row) != size or not all(row):
            if preview:
                print(name,i,'skipping',len(row))
                continue
            raise ValueError(f"{name}:{i} invalid row of {len(row)} fields")
        yield row

for author, ids in authors.items():
    expected = {f'{n}.{k}' for n in ids for k in range(1,31)}
    for key,*data in rows('deeper-'+author,11):
        assert key in expected and key not in records, (author,key)
        assert data[2]!=data[3] and data[7]!=data[8],(key,'answers')
        assert not any('\ufffd' in s or '\\x00' in s for s in data),key
        records[key] = "|".join(data)
    missing = expected-records.keys()
    print(author,len(expected)-len(missing),'/',len(expected))
    if missing and not preview:
        raise ValueError(f'{len(missing)} missing. {sorted(missing)[:10]}')
    for ns,ru,en,url in rows('deeper-sources-'+author,4):
        url=source_link(url)
        assert re.fullmatch(r'https://\S+',url),url
        for n in map(int,ns.split(',')):
            assert n in ids,(author,n)
            sources.setdefault(n,{})[url]=[ru,en,url]
for n,ru,en,url in rows('deeper-models',4):
    url=source_link(url)
    assert 1 <= int(n) <= 12 and re.fullmatch(r'https://\S+',url), url
    sources.setdefault(int(n),{})[url]=[ru,en,url]
def js(v):
    return json.dumps(v,ensure_ascii=False,separators=(',',':'))
data = ['"use strict";','// One row per immutable topic. Fields are unpacked only for the open subject.','SP.higher.addDepth({']
for key in sorted(records,key=lambda k:tuple(map(int,k.split('.')))):
    data.append('  '+js(key)+':'+js(records[key])+',')
data.append('}, {')
for n in sorted(sources):
    data.append('  '+str(n)+':'+js(list(sources[n].values()))+',')
data.append('});\n')
out.write_text('\n'.join(data),encoding='utf-8')
print('Bilingual cases',len(records),'linked source pages',len(set().union(*sources.values())),'subjects',len(sources))

