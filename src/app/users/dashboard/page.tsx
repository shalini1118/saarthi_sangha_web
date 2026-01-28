
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion } from "framer-motion";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Calendar,
  Clock,
  User,
  Package,
  CheckCircle2,
  Clock4,
  AlertCircle,

} from "lucide-react";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/userAuthStore";
import { OfferCard } from "../components/dashboard-offer-card";

interface Session {
  id: number;
  bookingNo: string;
  type: string;
  date: string;
  time: string;
  specialist: string;
  status: string;
  fee: number;
  link?: string;
}

interface Bundle {
  id: number;
  bookingNo: string;
  name: string;
  status: string;
  fee: number;
  confirmed: boolean;
  createdDate: string;
}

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

const newOffers = [
  {
    id: "/bundles/checkout?plan=youth-mental",
    title: "Youth Mental Health Pack",
    discount: 55,
    originalPrice: 8000,
    discountedPrice: 3600,
  },
  {
    id: "/bundles/checkout?plan=elderly-care",
    title: "Elderly Care Health & Nutrition Pack",
    discount:55,
    originalPrice: 8000,
    discountedPrice: 3600,
  },
];

export default function Dashboard() {
  const { user, token } = useAuthStore();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalBundles: 0,
    completedCount: 0,
    upcomingCount: 0,
    moneySaved: 0,
    favoriteProvider: "",
  });
  const [upcomingSessions, setUpcomingSessions] = useState<Session[]>([]);
  const [completedSessions, setCompletedSessions] = useState<Session[]>([]);
  const [bundles, setBundles] = useState<Bundle[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/user-dashbaord`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.data.success) {
          const data = response.data.data;
          setStats(data.stats);
          setUpcomingSessions(data.upcomingSessions);
          setCompletedSessions(data.completedSessions);
          setBundles(data.bundles);
        }
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.response?.status === 401) {
            toast.error("Session expired. Please login again.");
            router.push("/");
          } else {
            setError(err.response?.data?.message || "Failed to load dashboard");
          }
        } else {
          setError("An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [router, token]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center space-y-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <h2 className="text-2xl font-bold">Error Loading Dashboard</h2>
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
        <motion.div variants={fadeIn}>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.email}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Here&apos;s your wellness journey at a glance
          </p>
        </motion.div>
        {/* Stats Overview */}
        <motion.div
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <StatCard
            icon={<Package className="h-6 w-6" />}
            title="Total Sessions"
            value={stats.totalSessions}
            description="All your bookings"
          />
          <StatCard
            icon={<CheckCircle2 className="h-6 w-6" />}
            title="Completed"
            value={stats.completedCount}
            description="Sessions attended"
          />
          <StatCard
            icon={<Clock className="h-6 w-6" />}
            title="Upcoming"
            value={stats.upcomingCount}
            description="Sessions scheduled"
          />
          {/* <StatCard
            icon={<DollarSign className="h-6 w-6" />}
            title="Total Savings"
            value={`₹${stats.moneySaved.toFixed(2)}`}
            description="From bundles"
          /> */}
          <StatCard
            icon={<User className="h-6 w-6" />}
            title="Favorite Provider"
            value={stats.favoriteProvider}
            description="Most visited"
          />
        </motion.div>

        {/* Upcoming Sessions */}
        <motion.div variants={fadeIn}>
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Sessions</CardTitle>
              <CardDescription>
                Your scheduled wellness sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {upcomingSessions.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Specialist</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {upcomingSessions.map((session) => (
                      <SessionRow key={session.id} session={session} />
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No upcoming sessions scheduled
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Completed Sessions */}
        <motion.div variants={fadeIn}>
          <Card>
            <CardHeader>
              <CardTitle>Recent Sessions</CardTitle>
              <CardDescription>
                Your completed wellness sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {completedSessions.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Specialist</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {completedSessions.map((session) => (
                      <SessionRow key={session.id} session={session} />
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No sessions completed yet
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Wellness Bundles */}
        <motion.div variants={fadeIn}>
          <Card>
            <CardHeader>
              <CardTitle>Your Wellness Programs</CardTitle>
              <CardDescription>
                Bundles and packages you&apos;ve enrolled in
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bundles.length > 0 ? (
                  bundles.map((bundle) => (
                    <BundleCard key={bundle.id} bundle={bundle} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No wellness programs enrolled yet
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
        {/* New Offers */}
        <motion.div variants={fadeIn}>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            New Offers For You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {newOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  description: string;
}) {
  return (
    <motion.div variants={fadeIn}>
      <Card className="hover:shadow-md transition-shadow h-full">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className="text-primary">{icon}</div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SessionRow({ session }: { session: Session }) {
  const statusVariants = {
    Paid: "bg-green-100 text-green-800",
    Pending: "bg-yellow-100 text-yellow-800",
    Completed: "bg-blue-100 text-blue-800",
    Cancelled: "bg-red-100 text-red-800",
  };

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{new Date(session.date).toLocaleDateString()}</span>
          <Clock4 className="h-4 w-4 text-muted-foreground ml-2" />
          <span>{session.time}</span>
        </div>
      </TableCell>
      <TableCell>{session.type}</TableCell>
      <TableCell>{session.specialist}</TableCell>
      <TableCell>
        <Badge
          className={
            statusVariants[session.status as keyof typeof statusVariants]
          }
        >
          {session.status}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <Button variant="outline" size="sm">
          Details
        </Button>
      </TableCell>
    </TableRow>
  );
}

function BundleCard({ bundle }: { bundle: Bundle }) {
  return (
    <motion.div whileHover={{ y: -5 }}>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>{bundle.name}</CardTitle>
          <CardDescription>
            Enrolled on {new Date(bundle.createdDate).toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <Badge
                variant={bundle.status === "Paid" ? "default" : "secondary"}
              >
                {bundle.status}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fee:</span>
              <span>₹{bundle.fee}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" size="sm">
            View Details
          </Button>
          {!bundle.confirmed && <Button size="sm">Confirm Program</Button>}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
