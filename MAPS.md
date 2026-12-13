# Coverage maps

Ghana Statistical Service, Data Science Unit (2026), [Night-time Lights and Development in Ghana](https://github.com/PeterMwinlaaru/ghana-night-lights/tree/158e5b08ab66e9d272bf5b02a5de672c6a7b7df1/data/GHA), districts.geojson and meta.json. The metadata identifies the 2021 Population and Housing Census scheme of 261 assemblies. These are generalised display boundaries. The maps do not show statistical submetros, service zones or later changes in legal status.

**Publication check** — The linked distribution credits GSS but provides no explicit reuse licence for the boundaries. Confirm commercial redistribution rights with GSS before publishing these derivatives. No open licence is assumed. The separate geoBoundaries 2019 CC BY dataset has 260 units and was not used.

Greater Accra has 29 entries (2 metropolitan, 23 municipal, 4 district). Ashanti has 43 (1 metropolitan, 18 municipal, 24 district). All 72 are named in the keys. The inset numbers identify the smaller urban assemblies. The dots locate the named metropolitan assemblies using interior points, not surveyed city centres.

The GSS layer contains abbreviated and inconsistent names. The generator expands AMA, TMA and KMA and normalises spelling and assembly suffixes. Names and classifications were compared with the [district compilation](https://github.com/ericaddojr/ghana-geo-data/blob/main/NOTICE.md) referencing Wikipedia contributors, Districts of Ghana (CC BY-SA 4.0). Obuasi East is shown as a district for the census period. The GSS layer does not specify every legal status. Verify the classifications against the 2021 assembly register before publication.

## Rebuilding

Run `python scripts/districts.py` from the website root with Python 3 and Shapely 2.2 installed in a separate development environment. No build or browser dependency is required. The script downloads the pinned GeoJSON and writes both transparent SVGs. It adjusts longitudinal scale for latitude, places labels at interior points, colours adjacent shapes separately and reuses the original paths in the zoom windows.

When updating the source, review the feature order, corrections, status sets and inset positions together. The key numbers are local to each illustration. Check labels and dimensions in the page and standalone views.
