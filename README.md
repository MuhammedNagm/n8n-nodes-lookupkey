# n8n-nodes-lookupkey

An [n8n](https://n8n.io) community node for [LookupKey](https://lookupkey.com): one API key for every check your app needs.

## Operations

| Operation | What it does | Credits |
| --- | --- | --- |
| Signup Check | Returns `allow`, `review` or `block`, a 0 to 100 score and the reasons, from an email and an optional IP (under **Options**) | 3 |
| Email Lookup | Syntax, mail server, disposable, role address and typo checks | 1 |
| IP Lookup | Location, network, datacenter detection and blocklists | 1 |
| Domain Lookup | Domain age, DNS, SPF/DMARC and SSL | 2 |
| Get Account | Plan and credits remaining | free |

Failed lookups are not charged. New accounts get 100 free credits.

## Install

In n8n: **Settings → Community Nodes → Install**, then enter `n8n-nodes-lookupkey`.

## Credentials

Create an API key at [lookupkey.com/dashboard](https://lookupkey.com/dashboard), then add a **LookupKey API** credential in n8n and paste the key.

## Example

Webhook (new signup) → **LookupKey: Signup Check** → **Switch** on `{{$json.data.verdict}}`:

- `allow`: create the account
- `review`: create it with limits, or send it to a human
- `block`: reject

The node is also marked usable as a tool, so n8n's AI Agent can call it.

## Develop

```bash
npm install
npm run lint
npm run dev    # starts a local n8n with this node loaded
```

## Release

Releases are published to npm from GitHub Actions with npm provenance (`.github/workflows/publish.yml`), as n8n requires for verified community nodes. Bump `version` in `package.json`, then push a tag with the same version (for example `0.2.0`).

## License

MIT
