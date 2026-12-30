import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import SummaryCards from "@/components/Dashboard/SummaryCards";
import RecentOrders from "@/components/Dashboard/RecentOrders";
import WeeklySales from "@/components/Dashboard/WeeklySales";
import InventoryOverview from "@/components/Dashboard/InventoryOverview";

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10 sm:px-8">
      <DashboardHeader />
      <SummaryCards />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <RecentOrders />
        <WeeklySales />
      </div>
      <InventoryOverview />
    </main>
  );
}
