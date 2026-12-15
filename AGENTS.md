# AGENTS.md

本文件为 AI Coding Agent 在 `couple-space` 仓库中协作开发的工作规范。

## 1. 技术栈与项目定位

- **前端 / 全栈框架**：Next.js 16（App Router、TypeScript、Tailwind CSS v4、`output: "standalone"`、`cacheComponents: true`）
- **包管理器**：`pnpm`（`packageManager: pnpm@12.3.4`）
- **后端 / 数据库**：PocketBase（`v0.40.6`，JS SDK `pocketbase`）
- **容器化**：Docker + Docker Compose（`Dockerfile`、`docker/pocketbase/Dockerfile`、`docker-compose.yml`）
- **CI/CD**：GitHub Actions（`.github/workflows/ci.yml`、`.github/workflows/cd.yml`）

## 2. 目录结构约定

```text
couple-space/
├── .couple-space/              # 运行时用户目录（仅保留结构与示例配置，运行产物不入库）
│   ├── config/                 # 应用配置（示例：app.example.json）
│   ├── data/                   # 持久化数据（含 data/pocketbase/）
│   ├── state/                  # 运行时状态、锁文件等
│   ├── log/                    # 运行日志（next/ 与 pocketbase/）
│   └── cache/                  # 本地缓存目录
├── .github/workflows/          # CI（质量检查+镜像构建校验）与 CD（GHCR 发布）
├── docker/
│   └── pocketbase/Dockerfile   # PocketBase 容器构建文件
├── pocketbase/
│   ├── pb_migrations/          # 受版本控制的 PocketBase 迁移脚本
│   └── pb_hooks/               # 受版本控制的 PocketBase 服务端钩子
├── scripts/
│   └── init-couple-space-dir.mjs # 初始化 .couple-space 子目录脚本
├── src/
│   ├── app/                    # Next.js App Router 页面与 API Route Handlers
│   └── lib/                    # 工具库（PocketBase 客户端、.couple-space 路径解析）
├── Dockerfile                  # Next.js 生产多阶段构建（standalone）
├── docker-compose.yml          # 本地/自托管全栈编排
├── AGENTS.md                   # 本文件
└── README.md                   # 项目说明文档
```

## 3. `.couple-space` 用户目录规范

- **位置**：固定位于项目根目录 `.couple-space/`，也可通过环境变量 `COUPLE_SPACE_HOME` 覆写（Docker 中默认挂载至 `/app/.couple-space`）。
- **路径解析**：在服务端代码中统一通过 `src/lib/couple-space-dir.ts` 提供的 `getCoupleSpaceHome()` / `getCoupleSpacePath()` / `ensureCoupleSpaceDirs()` 访问，禁止硬编码绝对路径。
- **Git 忽略策略**：`.couple-space/` 下的运行数据、状态、日志、缓存与真实配置均已被 `.gitignore` 忽略，仅保留 `.gitkeep` 与 `*.example.*`。**切勿**将 `.couple-space/data/` 或敏感配置提交到 Git。

## 4. 开发与修改规范

1. **Next.js 16 特性约束**：
   - `next.config.ts` 启用了 `cacheComponents: true` 与 `partialPrefetching: true`，不支持在 Route Segment 中导出 `runtime`（如 `export const runtime = 'nodejs'` 或 `'edge'`）。
   - 服务端调用 PocketBase 时，使用 `createPocketBaseClient()`（定义于 `src/lib/pocketbase.ts`）为每次请求创建独立实例，避免跨请求污染 `authStore`。
2. **PocketBase 变更规范**：
   - Schema 变更须导出至 `pocketbase/pb_migrations/` 并提交到 Git；服务端钩子置于 `pocketbase/pb_hooks/`。
   - 不要提交 `.couple-space/data/pocketbase/` 中的 SQLite 数据库文件。
3. **代码质量与验证**：
   - 提交或结束任务前，务必运行以下命令确认无报错：
     - `pnpm lint`
     - `pnpm typecheck`
     - `pnpm build`
   - 若修改了 `Dockerfile`、`docker/pocketbase/Dockerfile` 或 `docker-compose.yml`，须运行 `docker compose config -q` 验证配置语法。
4. **Git 规范**：
   - 默认主分支为 `main`，远程仓库为 `https://github.com/Yuqi-666/couple-space.git`。
   - 保持提交聚焦，勿提交 `.env`（仅维护 `.env.example`）或 `.couple-space` 运行时文件。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
