# Node + React 前端微服务最小可运行脚手架

结构：
- apps/shell: React Host（Vite + Module Federation）
- apps/product: React 微应用（Remote）
- apps/gateway: Fastify API Gateway（代理到 BFF）
- apps/bff-product: Fastify BFF（返回裁剪数据 / Mock）
- packages/ui: 共享 UI 组件（示例）

## 快速开始

```bash
# 1) 安装 pnpm（若未安装）
# macOS: brew install pnpm  或  npm i -g pnpm

# 2) 安装依赖（根目录执行）
pnpm i

# 3) 开发模式（并发启动 4 个应用）
pnpm dev

# 分别监听：
# Shell(React Host):      http://localhost:4300
# Product Micro-App:      http://localhost:4301
# Gateway(API 代理):      http://localhost:7000
# BFF-Product:            http://localhost:7001

# 4) 访问
# 打开 http://localhost:4300 ，点击“Product 微应用”查看远程组件加载效果
```

## 构建
```bash
pnpm build
```

## 生产启动（示例）
```bash
pnpm start
```
