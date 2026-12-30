import Link from "next/link";

export default function DashboardHeader() {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
          Sole Studio · Store admin
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-violet-100/65">
          A quick look at your store&apos;s sales, orders, and inventory.
        </p>
      </div>
      <Link
        className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        href="/"
      >
        View storefront <span aria-hidden="true" className="ml-1">↗</span>
      </Link>
    </div>
  );
}
