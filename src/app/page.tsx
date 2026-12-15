import Link from "next/link";

const WORKSPACE_DIRS = [
  { name: "config/", desc: "应用配置与运行参数" },
  { name: "data/", desc: "PocketBase 数据与持久化存储" },
  { name: "state/", desc: "运行时状态与锁文件" },
  { name: "log/", desc: "Next.js 与 PocketBase 运行日志" },
  { name: "cache/", desc: "本地缓存与临时产物" },
] as const;

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
          Couple Space · Initialized
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          Couple Space
        </h1>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          基于 Next.js App Router + PocketBase + Docker 构建的二人专属空间脚手架已就绪。
        </p>

        <section className="mt-8">
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            用户目录 <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">.couple-space/</code>
          </h2>
          <ul className="mt-3 divide-y divide-zinc-100 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {WORKSPACE_DIRS.map((dir) => (
              <li
                key={dir.name}
                className="flex items-center justify-between px-4 py-2.5 text-sm"
              >
                <code className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  .couple-space/{dir.name}
                </code>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {dir.desc}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/api/health"
            className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            查看健康检查 (/api/health)
          </Link>
        </div>
      </main>
    </div>
  );
}
