const stats = [
  { label: "Total sales", value: 2048440, currency: true, note: "+14.8% from last month", icon: "₹" },
  { label: "Orders", value: "186", note: "24 orders need attention", icon: "↗" },
  { label: "Products", value: "42", note: "5 items are low in stock", icon: "◈" },
];

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function SummaryCards() {
  return (
    <section aria-label="Store summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <article
          className="rounded-2xl border border-white/10 bg-[#171223]/90 p-5 shadow-xl shadow-black/10"
          key={stat.label}
        >
          <div className="flex items-start justify-between">
            <p className="text-sm font-medium text-violet-100/65">{stat.label}</p>
            <span className="flex size-9 items-center justify-center rounded-xl bg-violet-400/10 text-sm font-bold text-violet-200">
              {stat.icon}
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tracking-tight text-white">
            {stat.currency ? formatINR(stat.value) : stat.value}
          </p>
          <p className="mt-2 text-xs text-emerald-300">{stat.note}</p>
        </article>
      ))}
    </section>
  );
}
