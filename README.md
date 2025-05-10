### Support
**Database**
  - [Database Schemes](https://github.com/stoobit-analytics/stoobit-analytics-platform/blob/main/DATABASE%20SCHEMES.md)

**Frontend**
  - [Dashboard Scheme](https://github.com/stoobit-analytics/stoobit-analytics-platform/blob/main/DASHBOARD%20SCHEME.md)
  - [Widget Examples](https://github.com/stoobit-analytics/stoobit-analytics-platform/blob/main/WIDGET%20EXAMPLES.md)

**SDK**
  - [Default Properties](https://github.com/stoobit-analytics/stoobit-analytics-platform/blob/main/DEFAULT%20PROPERTIES.md)
---
Restart Docker to apply changes:
```shell
sudo docker compose stop && sudo docker compose up --build  -d
```

Log into Database:
```shell
sudo psql -h localhost -U postgres -d analytics
```

If automatic deployment on Raspberry Pi fails, run:
```shell
sudo chown -R www-data:www-data /home/stoobit-analytics
sudo chmod -R 775 /home/stoobit-analytics
```
