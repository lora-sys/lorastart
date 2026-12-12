import { createFileRoute, Link } from "@tanstack/react-router";
import { beans, roasts, type Roast } from "../../lib/beans";

export const Route = createFileRoute("/examples/")({
  validateSearch: (search: Record<string, unknown>) => ({
    roast: roasts.find((roast) => roast === search.roast),
  }),
  component: BeanList,
});

function BeanList() {
  const { roast } = Route.useSearch();
  const visible = roast ? beans.filter((bean) => bean.roast === roast) : beans;

  return (
    <div>
      <nav className="flex flex-wrap gap-2" aria-label="按烘焙度筛选">
        <FilterLink roast={undefined} active={roast === undefined}>
          全部
        </FilterLink>
        {roasts.map((value) => (
          <FilterLink key={value} roast={value} active={roast === value}>
            {value}
          </FilterLink>
        ))}
      </nav>

      {visible.length === 0 ? (
        <div className="mt-8">
          <p className="text-muted">豆单里没有这个烘焙度的豆子。</p>
          <p className="mt-2">
            <Link
              className="inline-block py-2 text-sm text-accent underline underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              search={{ roast: undefined }}
              to="/examples"
            >
              回到全部
            </Link>
          </p>
        </div>
      ) : (
        <ul className="mt-8">
          {visible.map((bean) => (
            <li className="border-t border-line last:border-b" key={bean.id}>
              <Link
                className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                params={{ id: bean.id }}
                to="/examples/$id"
              >
                <span className="text-lg font-medium group-hover:text-accent">{bean.name}</span>
                <span className="text-sm text-muted">
                  {bean.roast} · ¥{bean.price}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterLink({
  roast,
  active,
  children,
}: {
  roast: Roast | undefined;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        active ? "bg-ink text-canvas" : "text-muted hover:bg-surface hover:text-ink"
      }`}
      search={{ roast }}
      to="/examples"
    >
      {children}
    </Link>
  );
}
