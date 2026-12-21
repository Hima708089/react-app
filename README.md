# My React App

A small Vite + React app.

## Run locally
```bash
npm install
npm run dev
```

## Build and deploy to the Apache VM
```bash
npm run build
scp -i ~/Downloads/frontendVM_key.pem -r dist/* azureuser@172.128.35.86:/tmp/site/
# on the VM:
sudo cp -r /tmp/site/* /var/www/html/
```
