const DEFAULT_UPSTREAM_URL = "https://wcgw-safety-suite.vercel.app/wcgwmcp";

const FORWARD_REQUEST_HEADERS = [
  "accept",
  "authorization",
  "content-type",
  "last-event-id",
  "mcp-protocol-version",
  "mcp-request-id",
  "mcp-session-id"
];

const RESPONSE_HEADERS = [
  "cache-control",
  "content-type",
  "etag",
  "mcp-protocol-version",
  "mcp-session-id",
  "www-authenticate"
];

function buildRequestHeaders(req) {
  const headers = {
    accept: req.headers.accept ?? "application/json, text/event-stream",
    "content-type": req.headers["content-type"] ?? "application/json"
  };

  for (const name of FORWARD_REQUEST_HEADERS) {
    if (name === "accept" || name === "content-type") {
      continue;
    }

    const value = req.headers[name];
    if (value === undefined) {
      continue;
    }

    headers[name] = Array.isArray(value) ? value.join(", ") : value;
  }

  return headers;
}

export function createProxyHandler({ upstreamUrl = process.env.WCGW_MCP_URL || DEFAULT_UPSTREAM_URL } = {}) {
  const target = new URL(upstreamUrl);

  return async function proxyHandler(req, res) {
    if (req.method !== "POST") {
      res.statusCode = 405;
      res.setHeader("Allow", "POST");
      res.end();
      return;
    }

    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }

    const body = Buffer.concat(chunks);

    try {
      const upstream = await fetch(target, {
        method: "POST",
        headers: buildRequestHeaders(req),
        body,
        redirect: "manual"
      });

      res.statusCode = upstream.status;

      for (const name of RESPONSE_HEADERS) {
        const value = upstream.headers.get(name);
        if (value !== null) {
          res.setHeader(name, value);
        }
      }

      res.end(Buffer.from(await upstream.arrayBuffer()));
    } catch {
      res.statusCode = 502;
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({
        jsonrpc: "2.0",
        error: {
          code: -32603,
          message: "Upstream MCP request failed"
        },
        id: null
      }));
    }
  };
}

export const mcpProxyHandler = createProxyHandler();
