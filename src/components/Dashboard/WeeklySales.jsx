const sales = [
  { day: "Mon", height: "45%" },
  { day: "Tue", height: "68%" },
  { day: "Wed", height: "52%" },
  { day: "Thu", height: "82%" },
  { day: "Fri", height: "62%" },
  { day: "Sat", height: "100%" },
  { day: "Sun", height: "76%" },
];

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function WeeklySales() {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#171223]/90 p-5 shadow-xl shadow-black/10 sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Weekly sales</h2>
          <p className="mt-1 text-sm text-violet-100/55">Revenue this week</p>
        </div>
        <p className="text-lg font-bold text-white">{formatINR(532860)}</p>
      </div>
      <div
        aria-label="Weekly sales chart"
        className="mt-8 flex h-40 items-end justify-between gap-3"
        role="img"
      >
        {sales.map((item, index) => (
          <div className="flex h-full flex-1 flex-col items-center justify-end gap-2" key={item.day}>
            <div
              className={`w-full rounded-t-md ${index === 5 ? "bg-fuchsia-400" : "bg-violet-500/60"}`}
              style={{ height: item.height }}
            />
            <span className="text-[11px] text-violet-100/50">{item.day}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
