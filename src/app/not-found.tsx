import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <span className="font-mono text-xs text-zinc-400">404</span>
      <h1 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        Page not found
      </h1>
      <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
        The requested page does not exist.
      </p>
      <Link
        href="/"
        className="mt-5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950"
      >
        Return to directory
      </Link>
    </div>
  );
}
