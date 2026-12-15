# Couple Space

基于 **Next.js 16** + **PocketBase** + **Docker** 构建的二人专属空间项目脚手架，内置 `.couple-space/` 用户目录规范与 GitHub Actions CI/CD 流水线。

## 技术栈

- **前端 / BFF**：Next.js 16（App Router、TypeScript、Tailwind CSS v4、`pnpm`）
- **后端 / 存储**：PocketBase（`v0.40.6`、SQLite、Auth、Realtime、Files）
- **容器编排**：Docker & Docker Compose
- **CI / CD**：GitHub Actions（ESLint、TypeScript、Next.js Build、Docker Build Check、GHCR 自动发布）

## 目录结构

```text
.
├── .couple-space/              # 项目根目录用户目录（运行时数据不入库）
│   ├── config/                 # 用户配置（含 app.example.json 示例）
│   ├── data/                   # 持久化数据（含 data/pocketbase）
│   ├── state/                  # 运行时状态
│   ├── log/                    # 运行日志（next/、pocketbase/）
│   └── cache/                  # 本地缓存
├── .github/workflows/
│   ├── ci.yml                  # PR / main 分支质量与 Docker 构建检查
│   └── cd.yml                  # 推送 main 或 v*.*.* 标签时发布镜像到 GHCR
├── docker/
│   └── pocketbase/Dockerfile   # PocketBase 多架构镜像构建
├── pocketbase/
│   ├── pb_migrations/          # 数据库迁移文件
│   └── pb_hooks/               # PocketBase JS Hooks
├── scripts/
│   └── init-couple-space-dir.mjs
├── src/
│   ├── app/
│   │   ├── api/health/route.ts # 健康检查接口
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
│       ├── couple-space-dir.ts # .couple-space 路径解析与初始化
│       └── pocketbase.ts       # PocketBase 客户端工厂
├── Dockerfile                  # Next.js standalone 多阶段镜像
├── docker-compose.yml          # 一键启动 Next.js + PocketBase
├── .env.example                # 环境变量模板
├── AGENT.md                    # AI Agent 协作指南
└── README.md
```

## 快速开始

### 1. 环境变量与用户目录初始化

```bash
cp .env.example .env
pnpm install
pnpm dirs:init
```

### 2. 使用 Docker Compose 一键启动（推荐）

```bash
docker compose up -d --build
```

启动后服务地址：
- Web 应用：`http://localhost:3000`
- 健康检查：`http://localhost:3000/api/health`
- PocketBase API / Admin UI：`http://localhost:8090/_/`

所有持久化数据与日志均挂载在根目录 `.couple-space/` 下：
- PocketBase 数据：`.couple-space/data/pocketbase`
- PocketBase 日志：`.couple-space/log/pocketbase`
- Next.js 配置/数据/状态/日志/缓存：`.couple-space/{config,data,state,log/next,cache}`

### 3. 本地开发（Next.js）

```bash
# 先单独启动 PocketBase 容器（或本地 PocketBase 二进制）
docker compose up -d pocketbase

# 启动 Next.js 开发服务器
pnpm dev
```

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动 Next.js 开发服务器 |
| `pnpm build` | 构建 Next.js 生产包（standalone） |
| `pnpm start` | 运行生产模式 Next.js 服务 |
| `pnpm lint` | 运行 ESLint 检查 |
| `pnpm typecheck` | 运行 TypeScript 类型检查 |
| `pnpm dirs:init` | 初始化 `.couple-space/` 目录树 |
| `docker compose config -q` | 校验 `docker-compose.yml` 配置 |

## CI / CD 流程

- **CI (`.github/workflows/ci.yml`)**：在推送或 PR 到 `main` 时自动运行：
  1. `pnpm lint`、`pnpm typecheck`、`pnpm build`
  2. `docker compose config -q` 以及 `web` / `pocketbase` 镜像构建验证
- **CD (`.github/workflows/cd.yml`)**：在推送到 `main` 或打 `v*.*.*` 标签时自动构建 `linux/amd64` 与 `linux/arm64` 镜像并推送至 GitHub Container Registry（GHCR）：
  - `ghcr.io/yuqi-666/couple-space-web`
  - `ghcr.io/yuqi-666/couple-space-pocketbase`
