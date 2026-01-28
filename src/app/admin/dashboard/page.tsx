import { SectionCards } from "../components/section-cards";
import type { KpiStats } from "../components/section-cards";
async function getDashboardStats(): Promise<KpiStats> {
  return {
    totalRevenue: {
      amount: 72600,
      trend: 15.2,
    },
    upcomingBookings: {
      count: 42,
      trend: -5.1,
    },
    newInquiries: {
      count: 18,
      trend: 25.0,
    },
    activeMentors: {
      count: 24,
      trend: 2.0,
    }
  };
}


export default async function Page() {
  const [stats, 
  ] = await Promise.all([
    getDashboardStats(),
    
  ]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-6 py-4 md:py-6">
          {/* Top Level KPI Cards */}
          <SectionCards stats={stats} />
        </div>
      </div>
    </div>
  );
}