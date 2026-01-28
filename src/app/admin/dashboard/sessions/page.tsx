"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Search,
  CalendarDays,
  Loader2,
  User,
  CheckCircle,
  XCircle,
  MoreHorizontal,
} from "lucide-react";
import { format, formatDate, isToday, isYesterday, parseISO } from "date-fns";
import axios from "axios";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookingDetailsDialog } from "./BookingDetailsDialog";
import { RescheduleDialog } from "./RescheduleDialog";
interface Provider {
  provider_type: string;
  fname: string;
  lname: string;
  year_of_experience: number;
  degree: string;
  qualification: string;
}
export type Session = {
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
  ConsultationLink: string;
  CreatedDate: string;
  assignedTo: string;
  assignedStatus: boolean;
  PaymentResponse: string;
  provider?: Provider;
};

export default function BookingsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [dateFilter, setDateFilter] = useState(
    format(new Date(), "yyyy-MM-dd")
  );
  const [stats, setStats] = useState({
    todays: 0,
    totalBooking: 0,
    totalPaid: 0,
    totalUnpaid: 0,
  });
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        const params = {
          page: page,
          limit: "10",
          ...(activeTab === "date" && { date: dateFilter }),
        };

        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/getBookings`,
          params
        );

        if (res.status === 200) {
          setSessions(res?.data?.data);
          setTotalPages(res.data.totalPages);
          setStats({
            todays: 0,
            totalPaid: res.data.totalPaid,
            totalBooking: res.data.totalBooking,
            totalUnpaid: res.data.totalUnpaid,
          });
        }
      } catch (error: unknown) {
        console.log(error);
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("An unexpected error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, [dateFilter, page, activeTab]);

  const filteredData = sessions.filter(
    (booking) =>
      booking.PatientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.Email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.ContactNo.includes(searchTerm) ||
      booking.Symptoms.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.SessionTimes.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateFilter(e.target.value);
  };

  const getDateDisplay = (dateString: string) => {
    const date = parseISO(dateString);
    if (isToday(date)) return "Today";
    if (isYesterday(date)) return "Yesterday";
    return format(date, "MMMM d, yyyy");
  };

  const handlePreviousPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const handleCopyBookingId = (bookingNo: string) => {
    navigator.clipboard.writeText(bookingNo);
    toast.success("Booking ID copied to clipboard!");
  };

  // 🔹 Add helper function inside BookingsPage component
  const isPastBooking = (sessionDate: string, sessionTime: string) => {
    const bookingDateTime = new Date(
      `${sessionDate.split("T")[0]} ${sessionTime}`
    );
    return bookingDateTime < new Date();
  };

  return (
    <div className="container mx-auto py-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Booked Sessions</h1>
          <p className="text-muted-foreground">
            {activeTab === "date" ? getDateDisplay(dateFilter) : "All Sessions"}{" "}
            • {filteredData.length} sessions
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {activeTab === "date" && (
            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="date"
                className="pl-10 "
                value={dateFilter}
                onChange={handleDateChange}
              />
            </div>
          )}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search sessions..."
              className="pl-10 "
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Today's Bookings"
          value={stats.todays}
          icon="total"
          color="blue"
        />
        <StatCard
          title="Total Booking"
          value={stats.totalBooking}
          icon="assigned"
          color="purple"
        />
        <StatCard
          title="Paid"
          value={stats.totalPaid}
          icon="completed"
          color="green"
        />
        <StatCard
          title="Unpaid"
          value={stats.totalUnpaid}
          icon="unpaid"
          color="red"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="mb-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="all" onClick={() => setActiveTab("all")}>
            All Sessions
          </TabsTrigger>
          <TabsTrigger value="date" onClick={() => setActiveTab("date")}>
            Date Filter
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Data Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className=" rounded-xl shadow-sm border overflow-hidden"
      >
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length > 0 ? (
                  filteredData.map((booking) => (
                    <TableRow key={booking.BookingNo}>
                      <TableCell className="font-medium">
                        {booking.BookingNo}
                      </TableCell>
                      <TableCell>{booking.PatientName}</TableCell>
                      <TableCell>{booking.Email}</TableCell>
                      <TableCell>{booking.ContactNo}</TableCell>
                      <TableCell>
                        {formatDate(booking.SessionDate, "dd/MM/yyyy")}
                      </TableCell>
                      <TableCell>{booking.SessionTimes}</TableCell>
                      <TableCell>
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${
                            booking.PaymentStatus === "Paid"
                              ? "bg-green-500 text-white"
                              : "bg-yellow-500 text-white"
                          }`}
                        >
                          {booking.PaymentStatus}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${
                            booking.provider != null
                              ? "bg-green-500 text-white"
                              : "bg-red-500 text-white"
                          }`}
                        >
                          {booking.provider != null
                            ? booking.provider.fname
                            : "Unassigned"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>

                            <DropdownMenuItem
                              onClick={() =>
                                handleCopyBookingId(booking.BookingNo)
                              }
                            >
                              Copy Booking ID
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              onSelect={(e) => e.preventDefault()}
                            >
                              <BookingDetailsDialog booking={booking}>
                                <span>View Details</span>
                              </BookingDetailsDialog>
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              disabled={isPastBooking(
                                booking.SessionDate,
                                booking.SessionTimes
                              )}
                            >
                              Assign to Mentor
                            </DropdownMenuItem>

                            {/* Disable Reschedule if past */}
                            <DropdownMenuItem
                              onSelect={(e) => e.preventDefault()}
                              disabled={isPastBooking(
                                booking.SessionDate,
                                booking.SessionTimes
                              )}
                            >
                              <RescheduleDialog booking={booking}>
                                <span>Reschedule</span>
                              </RescheduleDialog>
                            </DropdownMenuItem>

                            {/* Disable Cancel if past */}
                            <DropdownMenuItem
                              disabled={isPastBooking(
                                booking.SessionDate,
                                booking.SessionTimes
                              )}
                            >
                              Cancel Booking
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No sessions found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {totalPages > 1 && (
              <div className="border-t px-4 py-3">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={handlePreviousPage}
                        aria-disabled={page === 1}
                        className={
                          page === 1 ? "opacity-50 cursor-not-allowed" : ""
                        }
                      />
                    </PaginationItem>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (page <= 3) {
                        pageNum = i + 1;
                      } else if (page >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = page - 2 + i;
                      }
                      return (
                        <PaginationItem key={pageNum}>
                          <PaginationLink
                            isActive={page === pageNum}
                            onClick={() => setPage(pageNum)}
                          >
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    })}
                    <PaginationItem>
                      <PaginationNext
                        onClick={handleNextPage}
                        aria-disabled={page === totalPages}
                        className={
                          page === totalPages
                            ? "opacity-50 cursor-not-allowed"
                            : ""
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}

type StatCardProps = {
  title: string;
  value: number;
  icon: "total" | "assigned" | "completed" | "unpaid";
  color: "blue" | "purple" | "green" | "red";
};

const StatCard = ({ title, value, icon, color }: StatCardProps) => {
  const colorMap = {
    blue: {
      bg: "",
      border: "border-blue-200",
      icon: "text-blue-600",
    },
    purple: {
      bg: "",
      border: "border-purple-200",
      icon: "text-purple-600",
    },
    green: {
      bg: "",
      border: "border-green-200",
      icon: "text-green-600",
    },
    red: {
      bg: "",
      border: "border-red-200",
      icon: "text-red-600",
    },
  };

  const iconMap = {
    total: <CalendarDays className={`h-5 w-5 ${colorMap[color].icon}`} />,
    assigned: <User className={`h-5 w-5 ${colorMap[color].icon}`} />,
    completed: <CheckCircle className={`h-5 w-5 ${colorMap[color].icon}`} />,
    unpaid: <XCircle className={`h-5 w-5 ${colorMap[color].icon}`} />,
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card
        className={`border ${colorMap[color].border} ${colorMap[color].bg}`}
      >
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium ">
            {title}
          </CardTitle>
          {iconMap[icon]}
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold ">{value}</div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
