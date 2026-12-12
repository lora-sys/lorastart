import { createRootRoute, Outlet } from "@tanstack/react-router";
import IconGithub from "~icons/simple-icons/github";
import { ThemeToggle } from "../components/theme-toggle";
import { TEMPLATE_REPO_URL } from "../constants";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-end gap-1 p-4 sm:p-6">
        <a
          className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:size-9"
          href={TEMPLATE_REPO_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Template repository on GitHub"
        >
          <IconGithub className="size-5" aria-hidden="true" />
        </a>
        <ThemeToggle />
      </header>
      <main className="flex flex-1 flex-col items-center px-6 pb-24">
        <Outlet />
      </main>
    </div>
  );
}
