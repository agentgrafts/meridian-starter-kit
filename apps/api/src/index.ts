/**
 * Standalone process: `npm run dev:api`
 * Default port 8787. The live preview instead mounts the same `handleApi`
 * onto the web origin at /api/v1 (see src/routes/api/v1/$.ts).
 */
import { createServer, type IncomingMessage } from "node:http";
import { handleApi } from "./app";

const port = Number(process.env.PORT ?? 8787);

function readBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(chunk as Buffer));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

const server = createServer(async (req, res) => {
  try {
    const host = req.headers.host ?? `127.0.0.1:${port}`;
    const raw = req.method === "GET" || req.method === "HEAD" ? undefined : await readBody(req);
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === "string") headers.set(key, value);
      else if (Array.isArray(value)) value.forEach((item) => headers.append(key, item));
    }
    const request = new Request(`http://${host}${req.url ?? "/"}`, {
      method: req.method,
      headers,
      body: raw && raw.length > 0 ? new Uint8Array(raw) : undefined,
    });
    const response = await handleApi(request);
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (err) {
    console.error("[@meridian/api] standalone", err);
    res.statusCode = 500;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ error: "internal_error" }));
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`[@meridian/api] http://0.0.0.0:${port}/api/v1`);
});
