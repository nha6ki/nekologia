"""Nekologia O02. Reproduce the descriptive check on the public, shifted GPS data.
Python 3.10+, standard library only. Pass the unmodified ZIP archive at
https://github.com/richbi/CatTrack_public/archive/00aa63138ceed84271c7bd728af6d0fd422f0744.zip
Run: python3 roaming_check.py CatTrack_public-00aa63138ceed84271c7bd728af6d0fd422f0744.zip
Sensitivity analysis only. The README specifies EPSG:25833 but the numerical
ranges in the CSVs do not fit those units for Norway. We conditionally interpret
x,y as longitude,latitude in degrees. Neither units nor time zone are certified.
Daily local equirectangular approximation with R=6371008.8 m. Keep file dates.
No home coordinates are inferred. Neither output is distance from home.
"""
import csv
import io
import math
import sys
import zipfile
from collections import defaultdict
from datetime import datetime
from statistics import median


def hull(points):
    # Convex hull vertices suffice for the largest observed point separation.
    pts = sorted(set(points))
    if len(pts) < 3:
        return pts

    def half(seq):
        out = []
        for x, y in seq:
            while len(out) >= 2:
                a, b = out[-2]
                u, v = out[-1]
                if (u-a)*(y-b) > (v-b)*(x-a):
                    break
                out.pop()
            out.append((x, y))
        return out[:-1]
    return half(pts) + half(reversed(pts))


def measures(rows, step):
    # Keep the first fix of each clock bin. At step=0, use all fixes.
    selected = []
    prev = None
    for t, x, y in rows:
        key = (t.hour * 60 + t.minute) // step if step else None
        if not step or key != prev:
            selected.append((t, x, y))
        prev = key
    xy = [(x, y) for t, x, y in selected]
    assert all(0<x<30 and 50<y<72 for x,y in xy), "Coordinate assumption failed"
    factor = math.pi * 6371008.8 / 180
    lon,lat = rows[0][1:]
    scale = factor * math.cos(math.radians(lat))
    xy = [((x-lon)*scale,(y-lat)*factor) for x,y in xy]
    segments = [math.dist(a,b) for a,b in zip(xy,xy[1:])]
    total = math.fsum(segments)
    short = math.fsum(s for s,a,b in zip(segments,selected,selected[1:])
                      if 0 < (b[0]-a[0]).total_seconds() <= 900)
    boundary = hull(xy)
    diameter = max((math.dist(a,b) for i,a in enumerate(boundary)
                    for b in boundary[:i]), default=0)
    assert diameter <= total + 1e-6
    return len(xy),total,diameter,short


def analyze(z):
    files = sorted(f for f in z.namelist() if f.lower().endswith('.csv'))
    assert len(files) == 92
    results = []
    n, tied = 0, 0
    for cat, f in enumerate(files):
        days = defaultdict(list)
        with z.open(f) as raw:
            table = csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig'))
            assert table.fieldnames == ['x','y','datetime']
            for row in table:
                t = datetime.fromisoformat(row['datetime'])
                x,y = float(row['x']),float(row['y'])
                assert math.isfinite(x) and math.isfinite(y)
                days[t.date()].append((t,x,y))
                n += 1
        for day,rows in days.items():
            rows.sort(key=lambda r:r[0])
            tied += len(rows) - len(set(r[0] for r in rows))
            results.append((cat, [measures(rows,step) for step in (0,5,15)]))
    print('cats, fixes, recorded cat-days, timestamp ties',len(files),n,len(results),tied)
    # Hold the eligible days constant when varying temporal sampling.
    eligible = [(i,ms) for i,ms in results if ms[2][0] >= 2]
    print('cats, days with >=2 occupied quarter-hour bins',len(set(i for i,_ in eligible)),len(eligible))
    for idx,label in enumerate(('All fixes','5 min','15 min')):
        for metric in (1,3):
            group = [(i,ms[idx]) for i,ms in eligible if ms[idx][metric] >= 2000]
            event = [(i,m) for i,m in group if m[2] >= 2000]
            print(label, 'all gaps' if metric==1 else 'gaps 1-900 s only',
                  'path >=2km (days,cats)',len(group),len(set(i for i,m in group)),
                  'also span >=2km (days,cats)',len(event),len(set(i for i,m in event)),
                  'median span (m)',round(median(m[2] for i,m in group),1) if group else None)
    print('days with 2km span among all days; number of cats',len(set(i for i,ms in results if ms[0][2]>=2000)))
    print('all days: spans >=2km, >=4km, maximum span (m)',
          *(sum(ms[0][2]>=cut for i,ms in results) for cut in (2000,4000)),
          round(max(ms[0][2] for i,ms in results),1))
    return results

if __name__=='__main__':
    with zipfile.ZipFile(sys.argv[1]) as z:
        analyze(z)

