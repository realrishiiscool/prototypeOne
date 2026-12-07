# Ubuntu deployment with Cloudflare Tunnel

This serves the app at `https://medhaxl.com` and optionally
`https://www.medhaxl.com`. Cloudflare Tunnel connects outbound from the home
server, so router port forwarding for ports 80, 443, or 3000 is not needed.

## Prepare the Ubuntu host

Add `medhaxl.com` to Cloudflare and update the domain registrar's nameservers
to the ones Cloudflare provides. Wait until the zone is **Active**. Then, from
`/mnt/storage/prototypeOne`, run:

```bash
python3 deploy/ubuntu/setup_production.py
```

The script asks for the MySQL administrator password without echoing it,
creates a schema-scoped app account, generates a long JWT secret, writes a
private `.env.production` file, builds the app, applies migrations, and installs
one systemd service. It imports only the schema portion of `setup-database.sql`
and stops before that file's development seed data. It never drops tables or
deletes existing rows. The app binds only to `127.0.0.1:3000`.

Check the local service after it completes:

```bash
curl --fail http://127.0.0.1:3000/api/health
sudo systemctl status mrtechlms --no-pager
```

Create or reset the real administrator before publishing the site:

```bash
set -a
source .env.production
set +a
npm run create-admin
```

The SQL setup you already imported includes development accounts with known
passwords. Reset or suspend those accounts before adding a public Cloudflare
route; the setup script deliberately preserves existing records.

## Cloudflare Tunnel

In the Cloudflare dashboard, open **Networking → Tunnels**, create a tunnel,
and install `cloudflared` on Ubuntu using the command Cloudflare displays for
that tunnel. In **Published application routes**, add:

| Public hostname | Service |
| --- | --- |
| `medhaxl.com` | `http://127.0.0.1:3000` |
| `www.medhaxl.com` | `http://127.0.0.1:3000` |

Install the tunnel as a system service using Cloudflare's provided command,
then confirm both services are active:

```bash
sudo systemctl status mrtechlms --no-pager
sudo systemctl status cloudflared --no-pager
```

Cloudflare's current instructions are in its
[tunnel setup guide](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/)
and [tunnel DNS routing guide](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/routing-to-tunnel/dns/).

## Updating after a pull

```bash
cd /mnt/storage/prototypeOne
git pull
npm ci
npm run build
npm run migrate
sudo systemctl restart mrtechlms
sudo systemctl status mrtechlms --no-pager
```
