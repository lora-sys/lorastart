import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/examples")({
  component: ExamplesLayout,
});

const linkClass =
  "py-2 text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function ExamplesLayout() {
  return (
    <div className="w-full max-w-3xl py-10" lang="zh-CN">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h1 className="text-2xl font-medium tracking-tight">豆单</h1>
        <div className="flex items-center gap-x-6">
          <Link className={linkClass} to="/routing">
            路由说明
          </Link>
          <Link className={linkClass} to="/">
            首页
          </Link>
        </div>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        标题和这段话来自布局文件 <span className="font-mono">examples/route.tsx</span>，下面的内容由{" "}
        <span className="font-mono">&lt;Outlet /&gt;</span> 渲染。
      </p>
      <div className="mt-8">
        <Outlet />
      </div>
    </div>
  );
}
