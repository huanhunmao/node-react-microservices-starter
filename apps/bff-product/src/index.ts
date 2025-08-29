import Fastify from "fastify";
import { z } from "zod";

const app = Fastify({ logger: true });

const Product = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number()
});

const ListResp = z.object({
  code: z.number(),
  data: z.array(Product)
});

app.get("/api/product/list", async (_req, reply) => {
  // 模拟聚合/裁剪后的数据（真实场景从后端服务聚合）
  const data = [
    { id: "1001", name: "机械键盘", price: 399 },
    { id: "1002", name: "电竞鼠标", price: 259 }
  ];

  const payload = { code: 0, data };
  const parsed = ListResp.parse(payload);
  return reply.send(parsed);
});

const port = Number(process.env.PORT ?? 7001);
app.listen({ port, host: "0.0.0.0" }).then(() => {
  app.log.info(`BFF-Product running at http://localhost:${port}`);
});
