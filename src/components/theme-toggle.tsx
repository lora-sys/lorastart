import IconMoon from "~icons/lucide/moon";
import IconSun from "~icons/lucide/sun";
import { useTheme } from "../lib/theme";

export function ThemeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <button
      type="button"
      className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:size-9"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {dark ? (
        <IconSun className="size-5" aria-hidden="true" />
      ) : (
        <IconMoon className="size-5" aria-hidden="true" />
      )}
    </button>
  );
}
