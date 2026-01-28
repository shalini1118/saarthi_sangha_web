// src/app/admin/components/recent-bookings.tsx
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export interface RecentBooking {
  id: string;
  patientName: string;
  mentorName: string;
  sessionTime: Date;
  amount: number;
}


interface RecentBookingsProps {
  bookings: RecentBooking[];
}

export function RecentBookings({ bookings }: RecentBookingsProps) {
  // Helper to format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Bookings</CardTitle>
        <CardDescription>The latest therapy sessions that have been confirmed.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="flex items-center">
              <Avatar className="h-9 w-9">
                {/* In real app, patient would have an avatar */}
                <AvatarFallback>{booking.patientName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{booking.patientName}</p>
                <p className="text-sm text-muted-foreground">with {booking.mentorName}</p>
              </div>
              <div className="ml-auto font-medium">{formatCurrency(booking.amount)}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}