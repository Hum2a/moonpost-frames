# Security Policy

## Reporting a Vulnerability

Please report security issues privately through GitHub Security Advisories on this repository rather than opening a public issue.

## Security Boundaries

- **Iframe isolation:** All `@hum2a/playground` specimen embeds run strictly inside `sandbox="allow-scripts"` without `allow-same-origin`.
- **No user data / no auth:** Moonpost Frames is a static showcase site with no user accounts, cookies, backend database, or tracking scripts.
- **No secrets in repo:** Deployment credentials belong exclusively in GitHub Actions secrets (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`).
