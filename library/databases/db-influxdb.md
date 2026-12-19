---
id: db-influxdb
title: InfluxDB
category: databases
tags: [influxdb, time-series, metrics, iot, line-protocol, telegraf]
summary: Store and query metrics and IoT data in InfluxDB with line protocol, tag versus field design, Telegraf and retention.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# InfluxDB

**Use when:** you collect metrics, sensor readings or application telemetry at high write rates
and query them by time window. InfluxDB 3 (Core and Enterprise) uses SQL and InfluxQL on Apache
Arrow and Parquet; InfluxDB 2 uses Flux, which is now in maintenance mode.

## Quick start
```bash
# InfluxDB 3 Core (ask first); check `influxdb3 --help` for your version's flags
influxdb3 serve --node-id host01 --object-store file --data-dir ~/.influxdb3
influxdb3 create token --admin
influxdb3 create database sensors
influxdb3 write --database sensors \
  'climate,site=riyadh-dc1,room=a temp_c=23.4,humidity=41i 1766145600000000000'
influxdb3 query --database sensors \
  "SELECT date_bin(INTERVAL '5 minutes', time) AS t, avg(temp_c)
   FROM climate WHERE time > now() - INTERVAL '1 hour' GROUP BY 1 ORDER BY 1"
```

## Core moves
- Line protocol: `measurement,tag=v,tag2=v field=1.0,field2=5i timestamp`. Tags are indexed
  strings for grouping and filtering; fields hold the measured values.
- Tags should have bounded values (site, room, device model). Unique ids per event belong in
  fields, not tags.
- Write in batches of about 5,000 to 10,000 lines and use the coarsest timestamp precision you
  need (seconds is often enough).
- Collect host, Docker, MQTT or SNMP metrics with Telegraf instead of custom scripts.
- Set retention per database or bucket so old raw data expires automatically.
- Downsample old data into hourly or daily tables for long range dashboards.
- Visualize with Grafana using the SQL or InfluxQL data source.

## Pitfalls
- Series cardinality explosion in v1 and v2: putting user ids, request ids or timestamps in tags
  multiplies series and memory. Keep them in fields.
- Mixing a field's type (int in one write, float in another) rejects writes; use `i` suffix
  consistently or always floats.
- Flux scripts will not run on InfluxDB 3; plan to port them to SQL or InfluxQL.
- Clock skew on devices produces future or past points; stamp on a synced gateway or server.

## Done when
- [ ] Schema doc lists each measurement with its tags and fields.
- [ ] No tag has unbounded values.
- [ ] Retention and downsampling are configured.
- [ ] Writes are batched and dashboards query by time windows with aggregation.
