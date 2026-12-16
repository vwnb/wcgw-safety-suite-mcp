# Security Policy

## Supported versions

- `1.0.6`: supported

## Reporting

Report security issues through https://wcgw.world/contact/.

Do not include bearer tokens, refresh tokens, passwords, private keys, customer data, or project data in public issues or pull requests.

## Scope

This repository contains public MCP metadata and a stateless protocol adapter. The hosted MCP endpoint at `https://wcgw-safety-suite.vercel.app/wcgwmcp` owns authentication and product behavior.

The proxy forwards HTTP headers that MCP clients require, including `Authorization`, directly to the configured upstream URL. Run it only on a trusted loopback interface unless you have reviewed the deployment and transport security yourself.
