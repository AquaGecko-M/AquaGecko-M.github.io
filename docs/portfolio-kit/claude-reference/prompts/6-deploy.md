# Stage 6: Deploy

First inspect (read only) how my domain currently reaches this server and what else is running. Then propose a plan and wait.
- Serve only the built output folder, never the project root or .git
- HTTPS on
- Prefer a tunnel (e.g. Cloudflare Tunnel) over opening router ports, if it fits my setup
- Keep admin panels and other services off the public site
- Cache headers for static files
- A one-command deploy script and a one-command rollback
Give me each server command with what it does. Do not run destructive commands.
