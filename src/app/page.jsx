import Link from "next/link";
import Image from "next/image";

const products = [
  {
    name: "Aero Runner",
    category: "Everyday running",
    price: "RS:1239",
    badge: "BEST SELLER",
    color: "from-violet-500/30 via-fuchsia-500/15 to-slate-950",
    shoe: "👟",
  },
  {
    name: "Court Classic",
    category: "Low-top sneakers",
    price: "RS:960",
    badge: "NEW",
    color: "from-amber-400/25 via-orange-500/10 to-slate-950",
    shoe: "👟",
  },
  {
    name: "Cloud Pace",
    category: "Lightweight comfort",
    price: "RS:1420",
    badge: "POPULAR",
    color: "from-cyan-400/25 via-blue-500/10 to-slate-950",
    shoe: "👟",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="mx-auto grid min-h-[620px] w-full max-w-7xl items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/10 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-violet-200">
            <span className="size-2 rounded-full bg-violet-300" />
            MADE FOR YOUR NEXT MOVE
          </p>
          <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Find your
            <span className="block bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
              next favorite pair.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-violet-100/70">
            Fresh looks. All-day comfort. Step into sneakers designed to keep up with wherever
            you&apos;re headed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:scale-[1.03] hover:from-violet-500 hover:to-fuchsia-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              href="#collection"
            >
              Shop the collection <span aria-hidden="true" className="ml-2">→</span>
            </Link>
            <Link
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              href="/dashboard"
            >
              Store dashboard
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-violet-100/60">
            <span><span className="mr-2 text-violet-300">✓</span>Free shipping over RS:10000</span>
            <span><span className="mr-2 text-violet-300">✓</span>Easy 30-day returns</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-8 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#171223]/90 p-5 shadow-2xl shadow-black/40 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">The daily essential</p>
                <p className="mt-1 text-xs text-violet-100/55">Aero Runner · Midnight Violet</p>
              </div>
              <span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-200">
                JUST DROPPED
              </span>
            </div>
            <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500/30 via-fuchsia-500/15 to-slate-950">
              <Image
                src="/images/sneaker.png"
                alt="Aero Runner sneaker in midnight violet"
                width={560}
                height={400}
                priority
                className="h-full w-full object-contain p-7 drop-shadow-2xl transition duration-500 hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-1 pt-5">
              <div>
                <p className="text-lg font-semibold text-white">Aero Runner</p>
                <p className="mt-1 text-sm text-violet-100/55">Light on your feet. Ready for anything.</p>
              </div>
              <p className="text-lg font-bold text-white">RS:2000</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-black/10" id="collection">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-violet-300">THE ROTATION</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">Popular right now</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-violet-100/55">
              Everyday favorites, picked for comfort, built to stand out.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#171223]/80 p-3 transition hover:-translate-y-1 hover:border-violet-300/30"
                key={product.name}
              >
                <div className={`relative flex h-60 items-center justify-center rounded-2xl bg-gradient-to-br ${product.color}`}>
                  <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[10px] font-bold tracking-wider text-white">
                    {product.badge}
                  </span>
                  <span aria-hidden="true" className="select-none text-8xl drop-shadow-xl transition group-hover:scale-110">
                    {product.shoe}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pb-2 pt-4">
                  <div>
                    <h3 className="font-semibold text-white">{product.name}</h3>
                    <p className="mt-1 text-sm text-violet-100/55">{product.category}</p>
                  </div>
                  <p className="font-semibold text-white">{product.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
