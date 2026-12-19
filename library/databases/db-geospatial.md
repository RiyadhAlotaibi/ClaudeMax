---
id: db-geospatial
title: Geospatial data
category: databases
tags: [postgis, geospatial, gis, nearest, geography, mongodb-geo]
summary: Store and query locations with PostGIS, MySQL and MongoDB, with correct lon and lat order, spatial indexes and meter distances.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Geospatial data

**Use when:** the app finds nearest branches or drivers, checks delivery zones, draws maps or
computes distances.

## Quick start: PostGIS
```sql
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE TABLE branch (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  location geography(Point, 4326) NOT NULL
);
CREATE INDEX branch_location_gist ON branch USING gist (location);

-- Riyadh: lat 24.7136, lon 46.6753. ST_MakePoint takes (lon, lat)
INSERT INTO branch (name, location)
VALUES ('Olaya', ST_SetSRID(ST_MakePoint(46.6753, 24.7136), 4326)::geography);

-- branches within 5 km, nearest first
SELECT name, round(ST_Distance(location, me)::numeric) AS meters
FROM branch, (SELECT ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography AS me) p
WHERE ST_DWithin(location, me, 5000)
ORDER BY location <-> me
LIMIT 10;

-- is the customer inside a delivery zone polygon?
SELECT z.name FROM delivery_zone z
WHERE ST_Covers(z.area, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography);
```

## Core moves
- `geography` works in meters on the earth's surface and is right for most apps; `geometry` in
  a projected SRID is faster for heavy GIS math over a city or country.
- Filter with `ST_DWithin` (index assisted), then sort with `<->` for KNN; avoid
  `WHERE ST_Distance(...) < x`, which cannot use the index.
- SRID 4326 is WGS 84, what GPS and web maps return.
- Load GeoJSON with `ST_GeomFromGeoJSON` and return it with `ST_AsGeoJSON` for Leaflet or MapLibre.
- MongoDB: store GeoJSON `{ type: "Point", coordinates: [lon, lat] }`, create a `2dsphere` index
  and query with `$near` and `$maxDistance` in meters.
- MySQL 8: `POINT SRID 4326` columns with a `SPATIAL INDEX` and `ST_Distance_Sphere`.
- For heatmaps and aggregation by area, bucket points into H3 hexagons (`h3` extension or library).

## Pitfalls
- Swapped coordinates: PostGIS and GeoJSON use (lon, lat), but MySQL 8 follows the EPSG axis
  order for SRID 4326, which is (lat, lon) in `ST_GeomFromText`. Test with a known city.
- Degrees are not meters; `ST_DWithin` on `geometry(4326)` with 5000 means 5000 degrees.
- Storing lat and lon as two float columns with a B-tree index cannot do radius queries
  efficiently.
- Customer location is personal data; store only the precision you need and protect it.

## Done when
- [ ] Location columns have a spatial index and an explicit SRID.
- [ ] A test with known Riyadh and Jeddah points returns the expected distance (about 845 km
      straight line).
- [ ] Radius queries use `ST_DWithin` or `$near` and show index use in the plan.
- [ ] Map output uses GeoJSON in (lon, lat) order.
