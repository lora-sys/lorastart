import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/routing")({
  component: RoutingGuide,
});

const linkClass =
  "py-2 text-accent underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const tree = `src/routes/
├── __root.tsx
├── index.tsx
├── routing.tsx
└── examples/
    ├── route.tsx
    ├── index.tsx
    └── $id.tsx`;

const rows = [
  { file: "src/routes/index.tsx", url: "/", note: "首页" },
  { file: "src/routes/routing.tsx", url: "/routing", note: "本页" },
  {
    file: "src/routes/examples/route.tsx",
    url: "/examples/*",
    note: "布局，包住同文件夹里的子页面",
  },
  { file: "src/routes/examples/index.tsx", url: "/examples", note: "文件夹下的列表页" },
  {
    file: "src/routes/examples/$id.tsx",
    url: "/examples/:id",
    note: "文件名以 $ 开头，这一段由网址给出",
  },
];

function RoutingGuide() {
  return (
    <div className="w-full max-w-3xl py-10" lang="zh-CN">
      <Link
        className="py-2 text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        to="/"
      >
        ← 首页
      </Link>

      <h1 className="mt-6 text-3xl font-medium tracking-tight sm:text-4xl">文件路由</h1>
      <p className="mt-4 leading-relaxed text-muted">
        在 <span className="font-mono text-ink">src/routes/</span>{" "}
        里建一个文件，就多一个页面。文件名决定网址，文件夹决定层级，不需要另外登记路由表。
      </p>

      <pre className="mt-8 overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-sm leading-relaxed">
        <code>{tree}</code>
      </pre>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        <span className="font-mono text-ink">__root.tsx</span>{" "}
        是所有页面共用的外壳，右上角的图标和主题切换就写在里面。
      </p>

      <ul className="mt-8">
        {rows.map((row) => (
          <li className="border-t border-line py-4 last:border-b" key={row.file}>
            <p className="font-mono text-sm break-all">{row.file}</p>
            <p className="mt-1 text-sm text-muted">
              <span className="font-mono text-ink">{row.url}</span> · {row.note}
            </p>
          </li>
        ))}
      </ul>

      <section className="mt-12">
        <h2 className="text-lg font-medium">一个文件一个页面</h2>
        <p className="mt-2 leading-relaxed text-muted">
          文件名就是网址。这个模板没有建 <span className="font-mono text-ink">about.tsx</span>
          ，你可以自己加一个试试。
        </p>
        <FileName>src/routes/about.tsx</FileName>
        <Code>{`import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return <h1>关于</h1>;
}`}</Code>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-medium">布局：同文件夹的页面共用外壳</h2>
        <p className="mt-2 leading-relaxed text-muted">
          文件夹里的 <span className="font-mono text-ink">route.tsx</span> 是这个文件夹的布局，
          <span className="font-mono text-ink">&lt;Outlet /&gt;</span>{" "}
          写在哪里，子页面就出现在哪里。
        </p>
        <FileName>src/routes/examples/route.tsx</FileName>
        <Code>{`export const Route = createFileRoute("/examples")({
  component: ExamplesLayout,
});`}</Code>
        <p className="mt-3">
          <Link className={linkClass} search={{ roast: undefined }} to="/examples">
            打开 /examples 看效果
          </Link>
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-medium">动态参数：文件名以 $ 开头</h2>
        <p className="mt-2 leading-relaxed text-muted">
          <span className="font-mono text-ink">$id.tsx</span> 匹配{" "}
          <span className="font-mono text-ink">/examples/</span>
          后面的任意一段，用 <span className="font-mono text-ink">Route.useParams()</span>{" "}
          取出来；跳转时用 <span className="font-mono text-ink">params</span> 传值。
        </p>
        <FileName>src/routes/examples/$id.tsx</FileName>
        <Code>{`export const Route = createFileRoute("/examples/$id")({
  component: BeanDetail,
});

function BeanDetail() {
  const { id } = Route.useParams();
  // <Link to="/examples/$id" params={{ id: "geisha" }}>
}`}</Code>
        <p className="mt-3">
          <Link className={linkClass} params={{ id: "geisha" }} to="/examples/$id">
            打开 /examples/geisha
          </Link>
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-medium">搜索参数：网址里的 ?roast=浅烘</h2>
        <p className="mt-2 leading-relaxed text-muted">
          在 <span className="font-mono text-ink">validateSearch</span>{" "}
          里把参数校验成你要的类型，页面里用{" "}
          <span className="font-mono text-ink">Route.useSearch()</span>{" "}
          读。不合法的值会被丢掉，不会把页面搞坏。
        </p>
        <p className="mt-2 leading-relaxed text-muted">
          带 <span className="font-mono text-ink">validateSearch</span> 的页面，跳转时{" "}
          <span className="font-mono text-ink">&lt;Link&gt;</span> 必须写{" "}
          <span className="font-mono text-ink">search</span>；不带筛选就写{" "}
          <span className="font-mono text-ink">
            search=&#123;&#123; roast: undefined &#125;&#125;
          </span>
          ，不写会报类型错误。
        </p>
        <FileName>src/routes/examples/index.tsx</FileName>
        <Code>{`export const Route = createFileRoute("/examples/")({
  validateSearch: (search) => ({ roast: roasts.find((r) => r === search.roast) }),
  component: BeanList,
});

const { roast } = Route.useSearch();`}</Code>
        <p className="mt-3">
          <Link className={linkClass} search={{ roast: "浅烘" }} to="/examples">
            打开 /examples?roast=浅烘
          </Link>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          示例豆单里故意没有中烘的豆子，选中「中烘」能看到筛选为空的提示。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-medium">几条规矩</h2>
        <ul className="mt-2 space-y-2 leading-relaxed text-muted">
          <li>
            路由文件必须用 <span className="font-mono text-ink">createFileRoute</span> 创建并导出{" "}
            <span className="font-mono text-ink">Route</span>。
          </li>
          <li>
            <span className="font-mono text-ink">src/routeTree.gen.ts</span>{" "}
            是生成的，不要手改；增删路由后跑一次 <span className="font-mono text-ink">vp dev</span>{" "}
            或 <span className="font-mono text-ink">vp build</span>，它会自己更新。
          </li>
          <li>
            只在 <span className="font-mono text-ink">src/routes/</span> 里建路由，不要另起一个{" "}
            <span className="font-mono text-ink">pages/</span>。
          </li>
          <li>
            路由文件里只放路由和页面；能单独测的逻辑放{" "}
            <span className="font-mono text-ink">src/lib/</span>。
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-medium">这些示例可以删掉</h2>
        <p className="mt-2 leading-relaxed text-muted">
          开始写自己的项目时，删掉{" "}
          <span className="font-mono text-ink">src/routes/routing.tsx</span>、
          <span className="font-mono text-ink">src/routes/examples/</span>、
          <span className="font-mono text-ink">src/lib/beans.ts</span> 和首页底部那行链接，再跑一次{" "}
          <span className="font-mono text-ink">vp build</span> 让路由表跟上。
        </p>
      </section>
    </div>
  );
}

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-2 overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-sm leading-relaxed max-sm:break-words max-sm:whitespace-pre-wrap">
      <code>{children}</code>
    </pre>
  );
}

function FileName({ children }: { children: string }) {
  return <p className="mt-3 font-mono text-sm text-muted">{children}</p>;
}
