# Security Policy

## Supported versions

- `1.0.7`: supported
- `1.0.6`: previous release

## Reporting

Report security issues through https://wcgw.world/contact/.

Do not include bearer tokens, refresh tokens, passwords, private keys, customer data, or project data in public issues or pull requests.

## Scope

This repository contains public MCP metadata and a stateless protocol adapter. The hosted MCP endpoint at `https://wcgw-safety-suite.vercel.app/wcgwmcp` owns authentication and product behavior.

The proxy forwards HTTP headers that MCP clients require, including `Authorization`, directly to the configured upstream URL. Run it only on a trusted loopback interface unless you have reviewed the deployment and transport security yourself.

## HOL attestation scope

A HOL release attestation records that the published artifacts were scanned by HOL Guard and checked by the HOL Plugin Kit under recorded versions with GitHub-signed provenance. It does not mean the package is vulnerability-free. Packaged runtimes mean a package can be built for those runtimes, not that each runtime was load-tested.
