const orders = [
  { id: "#SH-2048", customer: "Taylor Morgan", item: "Aero Runner · US 9", total: 10624, status: "Processing" },
  { id: "#SH-2047", customer: "Jordan Lee", item: "Court Classic · US 8", total: 7968, status: "Shipped" },
  { id: "#SH-2046", customer: "Sam Rivera", item: "Cloud Pace · US 10", total: 11786, status: "Delivered" },
  { id: "#SH-2045", customer: "Alex Kim", item: "Aero Runner · US 7", total: 10624, status: "Processing" },
];

function statusStyle(status) {
  if (status === "Shipped") return "bg-sky-400/10 text-sky-300";
  if (status === "Delivered") return "bg-emerald-400/10 text-emerald-300";
  return "bg-amber-400/10 text-amber-200";
}

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function RecentOrders() {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#171223]/90 p-5 shadow-xl shadow-black/10 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Recent orders</h2>
          <p className="mt-1 text-sm text-violet-100/55">The latest from your store</p>
        </div>
        <span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">
          186 total
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-violet-100/45">
              <th className="pb-3 pr-4 font-medium">Order</th>
              <th className="pb-3 pr-4 font-medium">Customer</th>
              <th className="pb-3 pr-4 font-medium">Total</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr className="border-b border-white/5 last:border-0" key={order.id}>
                <td className="py-4 pr-4 align-top">
                  <p className="font-semibold text-white">{order.id}</p>
                  <p className="mt-1 text-xs text-violet-100/50">{order.item}</p>
                </td>
                <td className="py-4 pr-4 text-violet-100/75">{order.customer}</td>
                <td className="py-4 pr-4 font-medium text-white">{formatINR(order.total)}</td>
                <td className="py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
