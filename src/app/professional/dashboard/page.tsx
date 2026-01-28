import { SectionCards } from "../components/section-cards";
import type { KpiStats } from "../components/section-cards";
import FullCalendarComponent from "../components/full-calendar";

async function getDashboardStats(): Promise<KpiStats> {

  return {
    totalSessions: {
      amount: 72600,
      trend: 15.2,
    },
    upcomingBookings: {
      count: 42,
      trend: -5.1,
    },
    newSessions: {
      count: 18,
      trend: 25.0,
    },
    totalRevenue: {
      amount: 24,
      trend: 2.0,
    }
  };
}

export default async function Page() {
  // Fetch all data in parallel for efficiency
  const [stats, 
    // recentActivity
  ] = await Promise.all([
    getDashboardStats(),
    // getRecentActivity(),
  ]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-6 py-4 md:py-6">
         
          <SectionCards stats={stats} />

          {/* Calendar Section */}
          <FullCalendarComponent />

        </div>
      </div>
    </div>
  );
}