# Provenance and Scope

Published by WCGW Software.

This repository was separated from the private WCGW Safety Suite product repository to provide the minimum public surface needed for MCP and HOL-style registry discovery.

## Public identifiers

- Server: `io.github.vwnb/wcgw.world`
- Version: `1.0.7`
- Hosted MCP URL: `https://wcgw-safety-suite.vercel.app/wcgwmcp`
- GitHub repository: `vwnb/wcgw-safety-suite-mcp`
- Website: https://wcgw.world/

## Included

- MCP registry manifest
- Server card
- Glama maintainer metadata
- MCP client config
- Plugin manifest
- Readme, license, security, and provenance notes
- Thin stateless protocol adapter and loopback server

## Not included

- Product domain logic
- Standards and evaluation rules
- Prompts and workflow skills
- Pricing, payment, and billing logic
- Database schema, seeds, and dumps
- Secrets and value-bearing environment files

## Release evidence

Release evidence is produced by the pinned GitHub Actions workflows in `.github/workflows/`. Only the trusted HOL reusable workflows are used for attestations because HOL checks GitHub OIDC `job_workflow_ref` and `job_workflow_sha`.

A HOL release attestation covers the recorded commit, manifest digest, release workflow, and Plugin Kit result. It is not a claim that the package is vulnerability-free. Packaged runtimes mean the Plugin Kit can build a package for those runtimes, not that each runtime was load-tested.

The HOL listing is the authority for verified owner and release evidence. Domain proof is a separate challenge for `wcgw.world`; publishing the repository plugin card does not complete it.

The hosted service remains the authoritative source for tool descriptions, authentication challenges, and MCP responses.
