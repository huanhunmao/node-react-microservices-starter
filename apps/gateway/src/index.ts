import Fastify from "fastify";
import cors from "@fastify/cors";
import proxy from "@fastify/http-proxy";

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });

app.get("/health", async () => ({ ok: true }));

// 代理到 BFF-Product
await app.register(proxy, {
  upstream: "http://localhost:7001",
  prefix: "/api/product",
  rewritePrefix: "/api/product"
});

const port = Number(process.env.PORT ?? 7000);
app.listen({ port, host: "0.0.0.0" }).then(() => {
  app.log.info(`Gateway running at http://localhost:${port}`);
});
