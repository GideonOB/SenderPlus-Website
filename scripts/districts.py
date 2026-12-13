"""Run from repository root with Python 3 and shapely 2.2. See MAPS.md."""
import json
import urllib.request
from pathlib import Path

import shapely as s
from shapely.affinity import scale, translate

SOURCE = 'https://raw.githubusercontent.com/PeterMwinlaaru/ghana-night-lights/158e5b08ab66e9d272bf5b02a5de672c6a7b7df1/data/GHA/districts.geojson'
features = json.load(urllib.request.urlopen(SOURCE))['features']


def outline(g):
    return ''.join('M' + ' '.join(f'{x:.2f},{y:.2f}' for x,y in ring.coords) + 'Z'
                   for polygon in s.get_parts(g) for ring in [polygon.exterior, *polygon.interiors])


def render(region, palette, corrections, metros, municipalities, inset, direct):
    accra = region == 'Greater Accra'
    selected = [f for f in features if f['properties']['region'] == region]
    assert len(selected) == (29 if accra else 43)
    shapes = [s.geometry.shape(f['geometry']) for f in selected]
    left, _, right, top = s.total_bounds(shapes)
    unit = 980 / (right-left)
    shapes = {i: scale(translate(g,-left,-top),unit,-unit*1.006,origin=(0,0))
              for i,g in enumerate(shapes,1)}
    centers = {i:s.maximum_inscribed_circle(g,tolerance=.2).coords[0] for i,g in shapes.items()}
    colors = {}
    for i,g in sorted(shapes.items(), key=lambda pair:-pair[1].area):
        used = {colors[j] for j in colors if shapes[j].distance(g)<.6}
        colors[i] = next(c for c in sorted(palette,key=lambda c:list(colors.values()).count(c)) if c not in used)

    cx,cy,r,zoom,urban = inset
    bottom = 690 if accra else 845
    height = bottom + ((len(selected)+2)//3)*30 + 65
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 1020 {height}" width="1020" height="{height}" font-family="Arial,sans-serif" fill="#172329">',
           f'<title>{region} · {len(selected)} assemblies</title>',
           '<desc>Ghana Statistical Service, 2021 census geography. Numbers correspond to the assembly key below. Colours distinguish neighbours.</desc>',
           '<defs><g id="land" fill-rule="evenodd" stroke="white" stroke-width="1.3" stroke-linejoin="round">']
    names = {}
    for i,g in shapes.items():
        name = corrections.get(i,selected[i-1]['properties']['name'].replace(' Municipal',''))
        names[i] = name
        svg.append(f'<path fill="#{colors[i]}" d="{outline(g)}"><title>{name}</title></path>')
    svg.extend(['</g><clipPath id="lens"><circle r="150"/></clipPath></defs>', '<use href="#land"/>'])

    def label(i,x,y,words=None):
        if words:
            lines = words.split('|')
            for j,line in enumerate(lines):
                svg.append(f'<text x="{x}" y="{y+6+19*(j-(len(lines)-1)/2)}" font-size="18" font-weight="bold" text-anchor="middle" stroke="white" stroke-width="3" paint-order="stroke">{line}</text>')
        else:
            svg.append(f'<g transform="translate({x} {y})"><circle r="11" fill="white"/><text y="5" font-size="14" font-weight="bold" text-anchor="middle">{i}</text></g>')

    for i,(x,y) in centers.items():
        if i not in urban and i not in metros:
            label(i,x,y,direct.get(i))
    tx,ty = (740,473) if accra else (811,595)
    svg.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" stroke="#172329" stroke-dasharray="4 3" fill="none"/>')
    svg.append(f'<g transform="translate({tx} {ty})"><circle r="155" fill="white" stroke="#172329"/><g clip-path="url(#lens)"><use href="#land" transform="scale({zoom}) translate({-cx} {-cy})" stroke="white" /></g>')
    for i in urban:
        x,y = centers[i]
        label(i,(x-cx)*zoom,(y-cy)*zoom)
    city = 'Accra' if accra else 'Kumasi'
    svg.append(f'<text text-anchor="middle" y="184" font-size="21" font-weight="bold">{city} area · ×{zoom}</text></g>')
    for i in metros:
        x,y = centers[i]
        dx,dy = (64,70) if i==25 else (20,110)
        if not accra:
            dx,dy = -28,30
        svg.append(f'<path d="M{x},{y}l{dx},{dy}" stroke="#172329" stroke-width="2"/><circle cx="{x}" cy="{y}" r="6" stroke="white" stroke-width="2"/><text x="{x+dx}" y="{y+dy+19}" text-anchor="middle" font-size="23" font-weight="bold" stroke="white" stroke-width="4" paint-order="stroke">{names[i]}</text>')
    svg.append(f'<path d="M0 {bottom-15}h980" stroke="#9caaaf"/><text y="{bottom+9}" font-size="16" font-weight="bold">2021 ASSEMBLIES　 /　 MET · Metropolitan　　 M · Municipal　　 D · District</text>')
    for i,name in names.items():
        x,y = (i-1)%3*330,bottom+44+(i-1)//3*30
        kind = 'MET' if i in metros else 'M' if i in municipalities else 'D'
        svg.append(f'<g transform="translate({x} {y})" font-size="17"><rect y="-17" width="7" height="20" fill="#{colors[i]}"/><text x="14" font-weight="bold">{i:02}</text><text x="45">{name} · {kind}</text></g>')
    svg.append('</svg>')
    Path('public/maps/'+region.lower().replace(' ','-')+'-districts.svg').write_text('\n'.join(svg))


render('Greater Accra','77c4e0 218f99 a4e5dd 459dc9 65c8bb c4e9fa 477494 97bccc'.split(),
       {7:'Accra',13:'Ledzokuku',17:'Okaikwei North',21:'La Nkwantanang Madina',25:'Tema'},
       [7,25],set(range(1,25)),(231,438,50,3,range(4,12)),
       {1:'Ga|South',19:'Ga West',22:'Kpone|Katamanso',26:'Ningo|Prampram',27:'Shai Osudoku',28:'Ada West',29:'Ada East'})
render('Ashanti','b22222 e78069 f4b498 933855 d45149 f49889 803142 e5a480'.split(),
       {12:'Bosomtwe',14:'Asante Akim Central',23:'Kumasi',31:'Atwima Nwabiagya',37:'Offinso',41:'Ejura Sekyedumase'},
       [23],{7,9,14,15,19,20,21,22,24,25,26,27,28,31,34,37,40,41},
       (370,416,43,3.5,range(21,28)),
       {1:'Amansie|South',2:'Amansie|Central',3:'Akrofuom',4:'Adansi|South',5:'Adansi|Asokwa',9:'Bekwai',13:'Bosome|Freho',15:'Asante Akim|South',16:'Asante Akim|North',32:'Atwima|Mponua',34:'Ahafo Ano|North',36:'Offinso|North',37:'Offinso',40:'Mampong',41:'Ejura|Sekyedumase',42:'Sekyere|Central',43:'Sekyere|Afram Plains'})
