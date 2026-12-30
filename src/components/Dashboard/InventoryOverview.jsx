const inventory = [
  { name: "Aero Runner", category: "Running · 12 sizes", stock: "18 in stock", amount: "18", color: "bg-violet-400" },
  { name: "Court Classic", category: "Lifestyle · 8 sizes", stock: "4 left", amount: "4", color: "bg-amber-300" },
  { name: "Cloud Pace", category: "Comfort · 10 sizes", stock: "2 left", amount: "2", color: "bg-cyan-300" },
];

export default function InventoryOverview() {
  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-[#171223]/90 p-5 shadow-xl shadow-black/10 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Inventory overview</h2>
          <p className="mt-1 text-sm text-violet-100/55">Keep your best sellers ready to go</p>
        </div>
        <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">
          2 low-stock items
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {inventory.map((product) => (
          <article className="rounded-xl border border-white/5 bg-white/[0.03] p-4" key={product.name}>
            <div className="flex items-center gap-3">
              <span
                className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/20 to-fuchsia-400/10 text-2xl"
                aria-hidden="true"
              >
                👟
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white">{product.name}</h3>
                <p className="mt-1 text-xs text-violet-100/50">{product.category}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className={Number(product.amount) <= 4 ? "text-amber-200" : "text-emerald-300"}>
                {product.stock}
              </span>
              <span className="text-violet-100/45">{product.amount} units</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full ${product.color}`}
                style={{ width: `${Math.min(Number(product.amount) * 5, 100)}%` }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
