## Support
Restart Docker to apply changes:
```shell
sudo docker compose stop
sudo docker compose up --build
```

If automatic deployment on Raspberry Pi fails, run:
```shell
sudo chown -R www-data:www-data /home/stoobit-analytics
sudo chmod -R 775 /home/stoobit-analytics
```
