import { createServer } from "node:http";
import { mcpProxyHandler } from "./proxy.mjs";

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "127.0.0.1";

const server = createServer((req, res) => {
  const path = req.url?.split("?")[0];

  if (req.method === "GET" && path === "/health") {
    res.statusCode = 200;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (path === "/mcp") {
    mcpProxyHandler(req, res);
    return;
  }

  res.statusCode = 404;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ error: "not_found" }));
});

server.listen(port, host, () => {
  console.log(`WCGW MCP loopback proxy listening on http://${host}:${port}/mcp`);
});
