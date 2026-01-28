
"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Package,
  HeartPulse,
  BadgePercent,
  CheckCircle2,
  Star,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/store/userAuthStore";
interface BundleBooking {
  booking_id: number;
  booking_no: string;
  patient_name: string;
  email: string;
  contact_no: string;
  discussion_agenda: string;
  consultation_fee: string;
  payment_status: string;
  bundle_name: string;
  created_date: string;
}

interface ApiResponse {
  success: boolean;
  data: BundleBooking[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
}

interface Offer {
  id: string;
  title: string;
  tagline: string;
  discount: number;
  originalPrice: number;
  discountedPrice: number;
  image: string;
  features: string[];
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

export default function BundlesPage() {
  const {token} = useAuthStore(); 
  const [bundleBookings, setBundleBookings] = useState<BundleBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchBundleBookings = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/sessionBooking/getUserBundleBooking`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              date: "",
              page: "1",
              pageSize: "20",
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch bundle bookings");
        }

        const data: ApiResponse = await response.json();
        if (data.success) {
          setBundleBookings(data.data);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch bundle bookings"
        );
        console.log(err)
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchBundleBookings();
    }
  }, [token]);

  // Calculate stats based on API data
  const totalBundles = bundleBookings.length;
  const activeBundles = bundleBookings.filter(
    (b) => b.payment_status === "Paid"
  ).length;
  const moneySaved = bundleBookings.reduce((sum, bundle) => {
    return sum + parseFloat(bundle.consultation_fee) * 0.4;
  }, 0); // Assuming 30% discount

  // Mock data for offers and testimonials (preserved from original)
  const recommendedOffers = [
    {
      id: "youth-mental",
      title: "Youth Mental Health Pack",
      tagline: "Support for teens and young adults",
      discount: 45,
      originalPrice: 8000,
      discountedPrice: 4400,
      image: "/bundles/youth-mental.jpg",
      features: [
        "Anxiety & stress management",
        "Nutrition for brain health",
        "Confidence building",
      ],
    },
    {
      id: "workplace-stress",
      title: "Workplace Stress Relief Pack",
      tagline: "Thrive in your professional life",
      discount: 30,
      originalPrice: 9000,
      discountedPrice: 6300,
      image: "/bundles/workplace-stress.jpg",
      features: [
        "Burnout prevention",
        "Work-life balance",
        "Productivity nutrition",
      ],
    },
  ];

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-96" />
          ))}
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center space-y-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <h2 className="text-2xl font-bold">Error Loading Bundles</h2>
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Your Wellness Programs
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your purchased bundles and discover new offerings
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <StatCard
            icon={<Package className="h-6 w-6" />}
            title="Total Programs"
            value={totalBundles}
            description="Purchased bundles"
          />
          <StatCard
            icon={<HeartPulse className="h-6 w-6" />}
            title="Active Programs"
            value={activeBundles}
            description="Currently enrolled"
          />
          <StatCard
            icon={<CheckCircle2 className="h-6 w-6" />}
            title="Completion Rate"
            value={`${Math.round((activeBundles / totalBundles) * 100)}%`}
            description="Of all programs"
          />
          <StatCard
            icon={<BadgePercent className="h-6 w-6" />}
            title="Total Savings"
            value={`₹${moneySaved.toFixed(0)}`}
            description="From discounted prices"
          />
        </motion.div>

        {/* Purchased Bundles */}
        <motion.div variants={fadeIn}>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Your Purchased Bundles ({bundleBookings.length})
          </h2>
          {bundleBookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bundleBookings.map((bundle) => (
                <BundleCard key={bundle.booking_id} bundle={bundle} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Package className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  No bundles purchased yet
                </h3>
                <p className="mt-2 text-gray-500">
                  Explore our recommended programs below to get started
                </p>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Recommended Offers */}
        <motion.div variants={fadeIn}>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recommended For You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendedOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div variants={fadeIn}>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="The Mental Wellness Pack helped me regain control of my stress and anxiety. The combination of therapy and nutritional guidance was life-changing."
              author="Priya M."
              rating={5}
            />
            <TestimonialCard
              quote="I completed the Menopause Care program and finally feel like myself again. The specialists were incredibly knowledgeable and supportive."
              author="Ananya R."
              rating={4}
            />
            <TestimonialCard
              quote="Excellent value for money. The Elderly Care program helped my father with his mobility issues and overall wellbeing."
              author="Rahul K."
              rating={5}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function BundleCard({ bundle }: { bundle: BundleBooking }) {
  // Mock progress - you might want to calculate this based on actual session completion
  const progress = Math.floor(Math.random() * 100);
  const isCompleted = progress >= 100;
  const createdDate = new Date(bundle.created_date);

  return (
    <motion.div variants={fadeIn} whileHover={{ y: -5 }} className="h-full">
      <Card className="h-full flex flex-col">
        <div className="relative h-40 overflow-hidden rounded-t-lg bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="absolute inset-0 flex items-center justify-center">
            <Package className="h-20 w-20 text-primary/20" />
          </div>
          {isCompleted && (
            <div className="absolute top-2 right-2">
              <Badge className="bg-green-100 text-green-800">Completed</Badge>
            </div>
          )}
        </div>
        <CardHeader>
          <CardTitle>{bundle.bundle_name}</CardTitle>
          <CardDescription>
            Purchased on {createdDate.toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status:</span>
              <Badge
                className={
                  bundle.payment_status === "Paid"
                    ? "bg-green-100 text-green-800"
                    : "bg-yellow-100 text-yellow-800"
                }
              >
                {bundle.payment_status}
              </Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Agenda:</span>
              <span className="text-right">
                {bundle.discussion_agenda || "General wellness"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Price paid:</span>
              <span className="font-medium">₹{bundle.consultation_fee}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">View Details</Button>
          {!isCompleted && <Button>Schedule Session</Button>}
        </CardFooter>
      </Card>
    </motion.div>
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
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </CardTitle>
          <div className="text-primary">{icon}</div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function OfferCard({ offer }: { offer: Offer }) {
  return (
    <motion.div
      variants={fadeIn}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card className="h-full border-primary border-2 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="relative h-48 overflow-hidden rounded-t-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center">
            <Package className="h-24 w-24 text-primary/20" />
          </div>
          <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
            <BadgePercent className="h-4 w-4 mr-1" />
            {offer.discount}% OFF
          </div>
        </div>
        <CardHeader>
          <CardTitle>{offer.title}</CardTitle>
          <CardDescription>{offer.tagline}</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 mb-4">
            {offer.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-end mt-4">
            <div className="mr-4">
              <span className="line-through text-gray-500">
                ₹{offer.originalPrice}
              </span>
              <div className="text-2xl font-bold text-primary">
                ₹{offer.discountedPrice}
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Save ₹{offer.originalPrice - offer.discountedPrice}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Get This Offer</Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

function TestimonialCard({
  quote,
  author,
  rating,
}: {
  quote: string;
  author: string;
  rating: number;
}) {
  return (
    <motion.div variants={fadeIn}>
      <Card className="h-full">
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < rating
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <blockquote className="text-lg italic text-gray-600 mb-4">
            &quot;{quote}&quot;
          </blockquote>
          <div className="font-medium text-gray-900">{author}</div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
