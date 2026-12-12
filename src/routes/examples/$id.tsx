import { createFileRoute, Link } from "@tanstack/react-router";
import { findBean } from "../../lib/beans";

export const Route = createFileRoute("/examples/$id")({
  component: BeanDetail,
});

function BeanDetail() {
  const { id } = Route.useParams();
  const bean = findBean(id);

  if (!bean) {
    return (
      <div>
        <p className="text-muted">
          豆单里没有 id 为 <span className="font-mono text-ink">{id}</span> 的豆子。
        </p>
        <BackLink />
      </div>
    );
  }

  return (
    <article>
      <h2 className="text-xl font-medium">{bean.name}</h2>
      <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-[4rem_1fr]">
        <dt className="text-sm text-muted">产地</dt>
        <dd>{bean.origin}</dd>
        <dt className="text-sm text-muted">烘焙度</dt>
        <dd>{bean.roast}</dd>
        <dt className="text-sm text-muted">风味</dt>
        <dd>{bean.notes}</dd>
        <dt className="text-sm text-muted">价格</dt>
        <dd>¥{bean.price}</dd>
      </dl>
      <BackLink />
    </article>
  );
}

function BackLink() {
  return (
    <Link
      className="mt-8 inline-block py-2 text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      search={{ roast: undefined }}
      to="/examples"
    >
      回到豆单
    </Link>
  );
}
