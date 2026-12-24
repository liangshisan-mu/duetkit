# Authentication for DuetKit

> DuetKit has no accounts, no API keys and no authentication. Every public endpoint is a read-only `GET`. Last updated December 24, 2026.

## Discover

There is no protected resource. The API surface is documented at https://duetkit.is-an.ai/openapi.json and https://duetkit.is-an.ai/developers.html.

## Pick a method

None. Use plain HTTPS requests. No OAuth, no bearer token and no cookie is required.

## Register

No registration. There is nothing to sign up for and no API key to generate.

## Claim

Nothing to claim. No account exists to link.

## Exchange

No token exchange. Skip any OAuth flow.

## Use

```bash
curl -s https://duetkit.is-an.ai/api/countries.json
curl -s https://duetkit.is-an.ai/api/pricing.json
```

## Handle errors

Check the JSON body contains the expected fields (`countries` or `individual`). Because the site is hosted on a static object store, unknown paths can return the homepage HTML with HTTP 200; a non-JSON content type means the path is wrong. Stick to the endpoints listed here.

## Resources

- Developer guide: https://duetkit.is-an.ai/developers.html
- OpenAPI: https://duetkit.is-an.ai/openapi.json
- Agent quick reference: https://duetkit.is-an.ai/agent.md
