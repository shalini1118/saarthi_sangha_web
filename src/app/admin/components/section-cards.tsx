
import { IndianRupee, CalendarClock, MailQuestion, Users, TrendingUp, TrendingDown } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils"; // Make sure you have this utility from shadcn/ui

// Define the shape of the stats data
export interface KpiStats {
  totalRevenue: { amount: number; trend: number };
  upcomingBookings: { count: number; trend: number };
  newInquiries: { count: number; trend: number };
  activeMentors: { count: number; trend: number };
}

interface SectionCardsProps {
  stats: KpiStats;
}

// A small helper component for the trend badge
function TrendBadge({ value }: { value: number }) {
  const isPositive = value >= 0;
  return (
    <Badge variant="outline" className={cn(
      "text-xs",
      isPositive ? "text-green-600 border-green-500/50" : "text-red-600 border-red-500/50"
    )}>
      {isPositive ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
      {isPositive ? '+' : ''}{value.toFixed(1)}%
    </Badge>
  );
}

export function SectionCards({ stats }: SectionCardsProps) {
  // Formatting helper for currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:px-6 xl:grid-cols-4">
      {/* Card 1: Total Revenue */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          <IndianRupee className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue.amount)}</div>
          <div className="flex items-center gap-2">
            <TrendBadge value={stats.totalRevenue.trend} />
            <p className="text-xs text-muted-foreground">vs. last month</p>
          </div>
        </CardContent>
      </Card>
      
      {/* Card 2: Upcoming Bookings */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Upcoming Bookings</CardTitle>
          <CalendarClock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.upcomingBookings.count}</div>
          <div className="flex items-center gap-2">
            <TrendBadge value={stats.upcomingBookings.trend} />
            <p className="text-xs text-muted-foreground">vs. last week</p>
          </div>
        </CardContent>
      </Card>

      {/* Card 3: New Inquiries */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">New Inquiries</CardTitle>
          <MailQuestion className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+{stats.newInquiries.count}</div>
          <div className="flex items-center gap-2">
            <TrendBadge value={stats.newInquiries.trend} />
            <p className="text-xs text-muted-foreground">from Contact & Join Us forms</p>
          </div>
        </CardContent>
      </Card>

      {/* Card 4: Active Mentors */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Mentors</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.activeMentors.count}</div>
          <div className="flex items-center gap-2">
            <TrendBadge value={stats.activeMentors.trend} />
            <p className="text-xs text-muted-foreground">this month</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}