# RustEastCoast

Alchemy v2 + Effect v4 infrastructure for redirecting:

- `https://rusteastcoast.com/`
- `https://www.rusteastcoast.com/`
- `https://rusteastcoast.org/`
- `https://www.rusteastcoast.org/`

Both redirect with HTTP `301` to `https://linktr.ee/RustEastCoast`.

## Deploy

```sh
bun install
bun run deploy -- --yes
```

The Cloudflare zone for `rusteastcoast.com` must already exist and the domain's nameservers must point at Cloudflare.

## GitHub Actions

Add this repository secret before relying on CI deploys:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

The token needs permission to deploy Workers, attach custom domains for the `rusteastcoast.com` zone, and bootstrap the Alchemy Cloudflare state store.
