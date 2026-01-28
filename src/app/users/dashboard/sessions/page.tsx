
"use client";
import { Card, CardHeader, CardTitle,  CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Calendar, Clock, User, Package, CheckCircle2, Clock4, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/store/userAuthStore";

interface Booking {
  BookingID: number;
  BookingNo: string;
  PatientName: string;
  Email: string;
  ContactNo: string;
  Symptoms: string;
  SymptomsDetails: string;
  SessionDate: string;
  SessionTimes: string;
  ConsultationFee: string;
  PaymentStatus: string;
  ConsultationLink: string | null;
  CreatedDate: string;
  wellness_provider_id: number | null;
  provider: {
    provider_type: string;
    fname: string;
    lname: string;
    year_of_experience: number;
    degree: string;
    qualification: string;
  } | null;
}

interface ApiResponse {
  success: boolean;
  data: Booking[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
}

const statusVariants = {
  Pending: { text: "Pending", color: "bg-yellow-100 text-yellow-800" },
  Completed: { text: "Paid", color: "bg-green-100 text-green-800" },
  Cancelled: { text: "Cancelled", color: "bg-red-100 text-red-800" },
  Confirmed: { text: "Confirmed", color: "bg-blue-100 text-blue-800" },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

const staggerContainer = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function SessionsPage() {
  // const { data: session } = useSession();
  const {token}= useAuthStore();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/sessionBooking/getUserBooking`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            date: "",
            page: "1",
            pageSize: "20"
          })
        });

        if (!response.ok) {
          throw new Error('Failed to fetch bookings');
        }

        const data: ApiResponse = await response.json();
        if (data.success) {
          setBookings(data.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch bookings');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchBookings();
    }
  }, [token]);

  // Categorize bookings
  const upcomingBookings = bookings.filter(booking => 
    new Date(booking.SessionDate) > new Date() && 
    booking.PaymentStatus !== "Cancelled"
  ).sort((a, b) => new Date(a.SessionDate).getTime() - new Date(b.SessionDate).getTime());

  const pastBookings = bookings.filter(booking => 
    new Date(booking.SessionDate) <= new Date() || 
    booking.PaymentStatus === "Cancelled"
  ).sort((a, b) => new Date(b.SessionDate).getTime() - new Date(a.SessionDate).getTime());

  // Calculate stats
  const totalBookings = bookings.length;
  const completedBookings = bookings.filter(b => b.PaymentStatus === "Paid").length;
  // const cancelledBookings = bookings.filter(b => b.PaymentStatus === "Cancelled").length;
  const completionRate = totalBookings > 0 ? Math.round((completedBookings / totalBookings) * 100) : 0;
  
  const nextSession = upcomingBookings.length > 0 
    ? upcomingBookings[0] 
    : null;

  const favoriteSpecialist = (() => {
    const specialists = bookings
      .filter(b => b.provider)
      .map(b => `${b.provider?.fname} ${b.provider?.lname}`);
    
    if (specialists.length === 0) return "No specialist yet";

    const counts = specialists.reduce((acc, name) => {
      acc[name] = (acc[name] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || "No specialist yet";
  })();

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center space-y-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <h2 className="text-2xl font-bold">Error Loading Sessions</h2>
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="space-y-8"
      >
        {/* Header */}
        <motion.div variants={fadeIn}>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Therapy Sessions</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your upcoming and completed therapy sessions
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalBookings}</div>
              <p className="text-xs text-muted-foreground">All your bookings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completionRate}%</div>
              <Progress value={completionRate} className="h-2 mt-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {completedBookings} of {totalBookings} completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Session</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {nextSession ? (
                <>
                  <div className="text-2xl font-bold">
                    {new Date(nextSession.SessionDate).toLocaleDateString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {nextSession.SessionTimes} with {nextSession.provider ? 
                    `${nextSession.provider.fname} ${nextSession.provider.lname}` : 'a specialist'}
                  </p>
                </>
              ) : (
                <div className="text-2xl font-bold text-muted-foreground">None scheduled</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Favorite Specialist</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold truncate">{favoriteSpecialist}</div>
              <p className="text-xs text-muted-foreground">
                {favoriteSpecialist !== "No specialist yet" ? "Most sessions with" : "No sessions yet"}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Sessions */}
        <motion.div variants={fadeIn}>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Sessions ({upcomingBookings.length})
          </h2>
          {upcomingBookings.length > 0 ? (
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Session Type</TableHead>
                    <TableHead>Specialist</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingBookings.map((booking) => (
                    <BookingRow key={booking.BookingID} booking={booking} />
                  ))}
                </TableBody>
              </Table>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No upcoming sessions scheduled
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Past Sessions */}
        <motion.div variants={fadeIn}>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Past Sessions ({pastBookings.length})
          </h2>
          {pastBookings.length > 0 ? (
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Session Type</TableHead>
                    <TableHead>Specialist</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pastBookings.map((booking) => (
                    <BookingRow key={booking.BookingID} booking={booking} />
                  ))}
                </TableBody>
              </Table>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No past sessions yet
              </CardContent>
            </Card>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}

function BookingRow({ booking }: { booking: Booking }) {
  const status = statusVariants[booking.PaymentStatus as keyof typeof statusVariants];
  const sessionDate = new Date(booking.SessionDate);
  const isPast = sessionDate <= new Date();

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{sessionDate.toLocaleDateString()}</span>
          <Clock4 className="h-4 w-4 text-muted-foreground ml-2" />
          <span>{booking.SessionTimes}</span>
        </div>
      </TableCell>
      <TableCell>{booking.Symptoms}</TableCell>
      <TableCell>
        {booking.provider ? 
          `${booking.provider.fname} ${booking.provider.lname}` : 
          'Not assigned'}
      </TableCell>
      <TableCell>
        <Badge className={status?.color}>{status?.text}</Badge>
      </TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end gap-2">
          {!isPast && booking.PaymentStatus === "Pending" && (
            <Button variant="outline" size="sm">
              Confirm
            </Button>
          )}
          {!isPast && booking.PaymentStatus !== "Cancelled" && (
            <>
              {/* <Button variant="outline" size="sm">
                Reschedule
              </Button> */}
              <Button 
                variant="outline" 
                size="sm" 
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                Cancel
              </Button>
            </>
          )}
          {isPast && booking.PaymentStatus === "Completed" && (
            <Button variant="outline" size="sm">
              View Notes
            </Button>
          )}
          <Button size="sm">Details</Button>
        </div>
      </TableCell>
    </TableRow>
  );
}