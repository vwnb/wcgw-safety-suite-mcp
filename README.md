# WCGW Safety Suite MCP

[![HOL Guard](https://hol.org/api/registry/badges/plugin?slug=vwnb%2Fwcgw-safety-suite-mcp&metric=release&format=svg)](https://hol.org/registry/plugins/vwnb%2Fwcgw-safety-suite-mcp?utm_source=hol_marketplace&utm_medium=plugins_badge&utm_campaign=plugins&utm_content=vwnb%2Fwcgw-safety-suite-mcp&ref=plugin-author-3e1624e5)

Public MCP connection surface for WCGW Safety Suite. This repository contains install metadata, discovery documents, and a thin local JSON-RPC proxy. The hosted service owns authentication and all product functionality.

This repository is published by WCGW Software and does not contain WCGW Safety Suite domain logic, evaluation rules, standards content, workflow skills, database schema, seeds, or credentials.

## Hosted endpoint

- Server name: `io.github.vwnb/wcgw.world`
- MCP URL: `https://wcgw-safety-suite.vercel.app/wcgwmcp`
- Transport: Streamable HTTP
- Version: `1.0.7`
- Website: https://wcgw.world/

## Client config

Use the included `.mcp.json` with an MCP client that supports HTTP OAuth:

```json
{
  "mcpServers": {
    "wcgw": {
      "type": "http",
      "url": "https://wcgw-safety-suite.vercel.app/wcgwmcp",
      "oauth": {
        "clientId": "3TVAgIdtz8vaBOal0M9TMpGbX4BuqqK1"
      }
    }
  }
}
```

## Discovery

- `server.json`: MCP registry manifest
- `glama.json`: Glama maintainer metadata
- `mcp-server.card.json`: static copy of the public server card
- `.mcp.json`: client config
- `.codex-plugin/plugin.json`: plugin manifest
- Hosted server card: https://wcgw-safety-suite.vercel.app/wcgwmcp/server-card
- Hosted OAuth protected resource metadata: https://wcgw-safety-suite.vercel.app/.well-known/oauth-protected-resource/wcgwmcp
- Hosted `llms.txt`: https://wcgw-safety-suite.vercel.app/llms.txt
- HOL plugin card: https://hol.org/registry/plugins/vwnb%2Fwcgw-safety-suite-mcp/.well-known/card.json
- HOL listing: https://hol.org/registry/plugins/vwnb%2Fwcgw-safety-suite-mcp

## HOL release evidence

The repository-published card is `.well-known/hol-plugin-card.json`; it is self-published and keeps `identity.verified` set to `false`. The HOL listing is the authority for registry-verified owner and release evidence.

After a GitHub Release is published, the pinned `plugin-release.yml` workflow calls the trusted HOL reusable workflow to run the Plugin Kit, publish SARIF where configured, and register release evidence. Repository scans run through the pinned `guarded-repository.yml` workflow with private visibility.

A HOL release attestation records that the published artifacts were scanned and checked under recorded versions; it does not mean the package is vulnerability-free, and packaged runtimes mean the Plugin Kit can build a package, not that each runtime was load-tested.

## Local loopback proxy

For clients that require a loopback MCP URL, run the stateless proxy and point the client at `http://127.0.0.1:3000/mcp`:

```sh
npm start
```

Example config: `examples/local-proxy.mcp.json`.

The proxy forwards JSON-RPC POST bodies and the `Authorization` header to the hosted endpoint. It holds no credentials and stores no request or response data. It is a protocol adapter, not a separate MCP implementation.

## Tools

Tool descriptions are served by the hosted MCP server. Public discovery names include `reconnect_wcgw`, `get_graph_completeness`, `run_graph_query`, `evaluate_work_item`, and `list_my_projects`.

WCGW Safety Suite supports engineering review and traceability. It does not certify compliance; qualification and compliance assessments remain the responsibility of the engineering team.

## Repository scope

Included: manifests, install config, discovery docs, license, security/provenance notes, and the thin proxy source.

Not included: product source, standards logic, prompts, workflow skills, evaluation rules, pricing/payment routes, database schema, seed data, secrets, and environment files with values.

## Development

```sh
npm ci
npm test
npm run check:versions
```

No third-party runtime dependencies are required. Node.js 20 or newer is required for `fetch`.
