import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { DEFAULT_NAME, MAX_NAME_LENGTH } from "../constants";
import { readItem, storageKeys, writeItem } from "../lib/storage";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const [name, setName] = useState(() =>
    readItem(storageKeys.name, DEFAULT_NAME).slice(0, MAX_NAME_LENGTH),
  );
  const hasName = name.trim().length > 0;

  function updateName(next: string) {
    setName(next);
    writeItem(storageKeys.name, next);
  }

  return (
    <div className="my-auto w-full max-w-2xl text-center">
      <h1 className="text-balance text-3xl font-medium tracking-tight sm:text-5xl">
        I am{" "}
        <span className={`wrap-anywhere font-mono ${hasName ? "text-accent" : "text-muted"}`}>
          {hasName ? name : "—"}
        </span>
        , who your name?
      </h1>
      <label className="sr-only" htmlFor="name">
        Your name
      </label>
      <input
        id="name"
        className="mt-8 w-full max-w-md border-b border-muted bg-transparent px-2 pb-2 text-center font-mono text-lg outline-none transition-colors focus:border-accent focus:shadow-[0_2px_0_0_var(--accent)]"
        value={name}
        maxLength={MAX_NAME_LENGTH}
        placeholder="your name"
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => updateName(event.target.value)}
      />
      <Link
        className="mx-auto mt-8 block w-fit py-2 text-sm text-accent underline underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        to="/routing"
      >
        文件路由怎么写 →
      </Link>
    </div>
  );
}
