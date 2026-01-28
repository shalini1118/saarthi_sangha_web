"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Copy,
  Home,
  CheckCircle,
  Zap,
  Clock,
  Package,
  Hash,
  BookOpen,
  User,
  Mail,
} from "lucide-react";
import { toast, Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import axios from "axios";
import { Bundle, bundles } from "@/lib/bundlePack";
import { ProcessingModal } from "@/components/ui/LoaderSpinner";

interface BundleData {
  success: boolean;
  message: string;
  response: {
    emailTemplate: string;
    bundleName: string;
    bookingNo: string;
    email: string;
    patientName: string;
  };
}

// --- REUSABLE COMPONENTS FOR CLEANER UI ---
const DetailItem = ({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1 rounded-lg bg-background p-4">
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      {icon}
      <span>{label}</span>
    </div>
    <div className="text-lg font-semibold text-foreground">{children}</div>
  </div>
);

// --- MAIN PAGE COMPONENT ---
export default function BundleConfirmationPage() {
  const router = useRouter();
  const [bundle, setBundle] = useState<BundleData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetched, setIsFetched] = useState(false);
  const [bundelDetails, setBundelsDetails] = useState<Bundle | null>(null);
  const params = useParams();
  const id = params.id;
  const [processingMessage, setProcessingMessage] = useState({
    title: "",
    description: "",
  });

useEffect(() => {
  const confirmPayment = async () => {
    setIsLoading(true);
    setProcessingMessage({
      title: "Fetching Payment Details",
      description: "Please wait while we fetch the payment details.",
    });
    try {
      const res = await axios.post<BundleData>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/confirmBundlePayment`,
        { bookingNo: id }
      );
      if (res.data.success && res.status === 200) {
        setBundle(res.data);
        setIsLoading(false);
        setIsFetched(true);
        toast.success("Payment confirmed successfully!");
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      toast.error("Something went wrong. Please try again.");
    }
  };

  confirmPayment();
}, [id]);

  useEffect(() => {
    if (bundle?.response?.emailTemplate) {
      const purchase = bundles.find(
        (b) => b.templateId == parseInt(bundle.response.emailTemplate, 10)
      );
      console.log(purchase);
      if (!purchase) return;
      setBundelsDetails(purchase);
    }
  }, [isFetched, bundle]);

  const handleCopyOrderNo = () => {
    if (!bundle) return;
    navigator.clipboard.writeText(bundle.response.bookingNo);
    toast.success("Order number copied to clipboard!");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/40">
        <ProcessingModal
          processing={isLoading}
          title={processingMessage.title}
          description={processingMessage.description}
        />
      </div>
    );
  }

  if (!bundle) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4 text-center">
        <Card className="max-w-md p-8">
          <Zap className="mx-auto h-12 w-12 text-destructive" />
          <h2 className="mt-4 text-2xl font-bold">Bundle Not Found</h2>
          <p className="mt-2 text-muted-foreground">
            We couldn&apos;t find your purchase details. Please check your
            dashboard or contact support.
          </p>
          <Button onClick={() => router.push("/")} className="mt-6 w-full">
            <Home className="mr-2 h-4 w-4" />
            Return to Homepage
          </Button>
        </Card>
      </div>
    );
  }

  // const { response } = bundle;

  return (
    <div className="min-h-screen bg-muted/40 p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="mx-auto max-w-6xl"
      >
        {/* --- HEADER --- */}
        <div className="mb-8 text-center">
          <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground">
            Purchase Confirmed!
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Welcome! Your wellness journey starts now.
          </p>
        </div>

        {/* --- TWO-COLUMN LAYOUT --- */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* --- LEFT COLUMN (MAIN DETAILS) --- */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl">
                  {bundelDetails?.title}
                </CardTitle>
                <CardDescription>
                  Here are the details of your activated bundle.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Separator className="mb-6" />
                <div></div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <DetailItem icon={<User className="h-4 w-4" />} label="Name">
                    {bundle.response.patientName}
                  </DetailItem>
                  <DetailItem icon={<Mail className="h-4 w-4" />} label="Email">
                    {bundle.response.email}
                  </DetailItem>
                  <DetailItem
                    icon={<Hash className="h-4 w-4" />}
                    label="Order Number"
                  >
                    <div className="flex items-center justify-between">
                      <span>{bundle.response.bookingNo}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={handleCopyOrderNo}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </DetailItem>

                  <DetailItem
                    icon={<Package className="h-4 w-4" />}
                    label="Total Sessions"
                  >
                    {bundelDetails?.includes
                      ?.map((s) => s.sessions)
                      ?.reduce((a, b) => a + b, 0)
                      ?.toLocaleString()}{" "}
                    Sessions
                  </DetailItem>
                  <DetailItem
                    icon={<Clock className="h-4 w-4" />}
                    label="Validity Period"
                  >
                    {bundelDetails ? "3 Months" : ""}
                  </DetailItem>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => router.push("/")}
                >
                  Go to Home Page
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* --- RIGHT COLUMN (SUMMARY & NEXT STEPS) --- */}
          <div className="space-y-8">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Original Price</span>
                  <span className="line-through">
                    ₹{bundelDetails?.originalPrice}
                  </span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span className="font-medium">Discount</span>
                  <span className="font-medium">
                    - ₹{bundelDetails?.discountedPrice}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between text-base font-bold">
                  <span>Amount Paid</span>
                  <span>₹{bundelDetails?.discountedPrice}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>What&apos;s Next?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">
                      We Will Contact You For Your First Session
                    </h4>
                    {/* <p className="text-sm text-muted-foreground">
                      Visit your dashboard to schedule a session with one of our
                      experts.
                    </p> */}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Home className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Explore Other Services</h4>
                    {/* <p className="text-sm text-mut          ed-foreground">
                      Feel free to browse our homepage for more wellness plans.
                    </p> */}
                    <Button
                      variant="link"
                      className="h-auto p-0"
                      onClick={() => router.push("/")}
                    >
                      Return to Homepage
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>

      <Toaster position="bottom-center" />
    </div>
  );
}
