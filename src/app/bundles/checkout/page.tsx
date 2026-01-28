"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

import { bundles, Bundle } from "@/lib/bundlePack";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { IndianRupee, Lock, Check, ChevronRight, ChevronLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import axios from "axios";
import toast from "react-hot-toast";
import { ProcessingModal } from "@/components/ui/LoaderSpinner";
interface BookingResponse {
  success: boolean;
  response: {
    bookingNo: string;
    paymentLink: string;
    orderId: string;
    // amount: number;
    // currency: string;
  };
}

function CheckoutPageComponent() {
  const searchParams = useSearchParams();
  const planSlug = searchParams.get("plan");
 const router = useRouter();
  const [plan, setPlan] = useState<Bundle | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState({
    title: "",
    description: "",
  });
  useEffect(() => {
    if (planSlug) {
      const foundPlan = bundles.find((p) => p.id === planSlug);
      setPlan(foundPlan || null);
    }
  }, [planSlug]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const isDetailsComplete = useMemo(
    () => formData.name && formData.email && formData.phone,
    [formData]
  );
  const handlePayment = async () => {
    setProcessingMessage({
      title: "Initializing Booking",
      description: "Please wait while we create your booking record.",
    });
    setProcessing(true);
    try {
      // 1. Create booking record
      const bookingResponse = await axios.post<BookingResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/bookBundleSession`,
        {
          patientName: formData.name,
          email: formData.email,
          contactNo: formData.phone,
          discussionAgenda: formData.description,
          consultationFee: plan?.discountedPrice,
          emailTemplate : plan?.templateId,
          bundleName: plan?.title,
        }
      );

      if (
        !bookingResponse.data.success ||
        !bookingResponse.data.response.orderId
      ) {
        toast.error("Booking failed. Please try again later.");

        setProcessing(false); // Stop processing on booking failure
        return; // Exit the function
      }
      if (bookingResponse.status == 200) {
        const {  paymentLink } =
          bookingResponse.data.response;
        // console.log(BookingNo);
        // setBookingData({
        //   success: true,
        //   response: {
        //     BookingNo: BookingNo,
        //     PaymentLink: PaymentLink,
        //     OrderId: OrderId,
        //   },
        // });
        setProcessingMessage({
          title: "Redirecting to Payment",
          description: "Please complete the payment in the new window.",
        });

        window.location.href = paymentLink;
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      console.error("Booking error:", error);

      toast.error(errorMessage);
      setProcessing(false);
    } finally {
      setProcessing(false);
    }
  };
  const FADE_IN_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1 },
    },
  };

  if (!plan) {
    return (
      <div className="container mx-auto max-w-2xl py-20">
        <Skeleton className="h-10 w-3/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-12" />
        <Skeleton className="h-80 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div>
      <ProcessingModal
        processing={processing}
        title={processingMessage.title}
        description={processingMessage.description}
      />
      <Header />
       <div className="max-w-7xl mx-auto mt-1">
        <motion.div
          whileHover={{ x: -3 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Button
            variant="ghost"
            className="px-2 py-2 -ml-2 text-gray-600 hover:text-primary"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to Bundles
          </Button>
        </motion.div>
      </div>
      <main className="bg-muted/30 min-h-screen pb-10 px-4 lg:px-8">
        <div className="container max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold tracking-tight"
            >
              Complete Your Purchase
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground"
            >
              You&apos;re one step away from starting your wellness journey.
            </motion.p>
          </div>

          <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={FADE_IN_VARIANTS}
              className="space-y-6"
            >
              {/* Sticky Payment Summary (Top) */}
              <motion.div
                className="sticky top-4 z-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="bg-gradient-to-r from-primary to-purple-600 text-white border-none shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h2 className="text-xl font-bold">{plan.title}</h2>
                        <p className="text-white/80">{plan.tagline}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg">Total Amount:</p>
                        <p className="text-3xl flex items-center justify-end font-bold">
                          <IndianRupee size={20} className="mr-1" />
                          {plan.discountedPrice}
                        </p>
                        <p className="text-sm line-through text-white/70">
                          ₹{plan.originalPrice}
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <DialogTrigger asChild>
                        <Button
                          size="lg"
                          className="h-12 text-lg bg-white text-primary hover:bg-slate-100 font-medium"
                        >
                          <Lock className="mr-2 h-5 w-5" />
                          Pay Now
                        </Button>
                      </DialogTrigger>
                    </div>
                    <p className="text-xs text-white/70 text-center mt-2">
                      Secure payment powered by PhonePe
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Bundle Details */}
              <Card className="shadow-md overflow-hidden">
                <CardHeader className="bg-primary/5">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <plan.Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold">
                        {plan.title}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {plan.tagline}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-8 py-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-xl">About This Plan</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-xl">Benefits</h3>
                    <p className="text-muted-foreground mb-3">
                      {plan.whyHelpful.why}
                    </p>
                    <ul className="space-y-3">
                      {plan.whyHelpful.point.map((point, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-xl">
                      What&apos;s Included
                    </h3>
                    <div className="space-y-6">
                      {plan.includes.map((inc, i) => (
                        <div key={i} className="space-y-2">
                          <p className="font-medium text-lg flex items-center">
                            <ChevronRight className="h-5 w-5 text-primary mr-2" />
                            {inc.type} - {inc.sessions} Sessions ({inc.duration}
                            )
                          </p>
                          <ul className="space-y-2 ml-7">
                            {inc.details.map((d, idx) => (
                              <li
                                key={idx}
                                className="text-muted-foreground flex items-start"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 mr-2"></span>
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {plan.who && (
                    <div className="space-y-4">
                      <h3 className="font-semibold text-xl">
                        {plan.who.heading}
                      </h3>
                      <ul className="space-y-3">
                        {plan.who.points.map((point, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-4">
                    <h3 className="font-semibold text-xl">Getting Started</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {plan.takeStep}
                    </p>
                  </div>

                  <blockquote className="border-l-4 border-primary pl-4 py-2 bg-primary/5 italic text-primary">
                    &quot;{plan.quote}&quot;
                  </blockquote>
                </CardContent>

                {/* Bottom Payment CTA */}
                <CardFooter className="flex-col gap-4 bg-muted/30 py-6 border-t">
                  <div className="w-full space-y-3">
                    <div className="flex justify-between w-full">
                      <span>Plan Total:</span>
                      <span className="line-through">
                        ₹{plan.originalPrice}
                      </span>
                    </div>
                    <div className="flex justify-between w-full text-green-600">
                      <span>Discount:</span>
                      <span>
                        - ₹{plan.originalPrice - plan.discountedPrice}
                      </span>
                    </div>
                    <div className="flex justify-between w-full font-semibold text-lg pt-2 border-t">
                      <span>Amount to Pay:</span>
                      <span className="flex items-center text-2xl">
                        <IndianRupee size={18} className="mr-1" />
                        {plan.discountedPrice}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-end w-full">
                    <DialogTrigger asChild>
                      <Button size="lg" className="h-12 text-lg font-medium">
                        <Lock className="mr-2 h-5 w-5" />
                        Pay Now
                      </Button>
                    </DialogTrigger>
                  </div>
                  <p className="text-xs text-black/70 text-center mt-2">
                    Secure payment powered by PhonePe
                  </p>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Payment Dialog */}
            <DialogContent className="max-w-[95vw] sm:max-w-[500px] rounded-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader className=" bg-background pb-1 py-0">
                <DialogTitle className="text-xl sm:text-2xl font-bold">
                  Complete Your Purchase
                </DialogTitle>
              </DialogHeader>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <p className=" text-muted-foreground text-sm sm:text-base">
                  Your Information
                </p>
                <div className="space-y-1">
                  <div className="space-y-1">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-1 h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">
                        What would you like to discuss? (optional)
                      </Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        className="mt-1"
                        rows={2}
                        placeholder="Briefly describe your goals or concerns..."
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-0 pt-2 border-t">
                  <h3 className="font-medium text-base sm:text-lg">
                    Order Summary
                  </h3>
                  <Card className="bg-muted/50 py-2">
                    <CardContent className="p-2 py-0">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-sm sm:text-base">
                            {plan.title}
                          </p>
                          {/* <p className="text-xs sm:text-sm text-muted-foreground">
                            {plan.tagline}
                          </p> */}
                        </div>
                        <p className="font-bold text-base sm:text-lg">
                          ₹{plan.discountedPrice}
                        </p>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">
                        <span>Original Price</span>
                        <span className="line-through">
                          ₹{plan.originalPrice}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex flex-col gap-1 pt-2 sticky bottom-0 bg-background pb-2">
                  <Button
                    size="sm"
                    className=" h-10 sm:h-10 text-base sm:text-lg font-medium"
                    onClick={() => {
                      if (isDetailsComplete) {
                        // Handle payment processing here
                        handlePayment();
                        setOpenDialog(false);
                      }
                    }}
                    disabled={!isDetailsComplete}
                  >
                    <Lock className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Pay ₹{plan.discountedPrice} Now
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Secure payment powered by PhonePe
                  </p>
                </div>
              </motion.div>
            </DialogContent>
          </Dialog>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center">
          Loading Plan Details...
        </div>
      }
    >
      <CheckoutPageComponent />
    </Suspense>
  );
}

// "use client";

// import { useState, useEffect, useMemo, Suspense } from "react";
// import { useSearchParams } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";

// import { bundles, Bundle } from "@/lib/bundlePack";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { IndianRupee, Lock } from "lucide-react";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Header } from "@/components/layout/Header";
// import { Footer } from "@/components/layout/Footer";
// import { Textarea } from "@/components/ui/textarea";

// function CheckoutPageComponent() {
//   const searchParams = useSearchParams();
//   const planSlug = searchParams.get("plan");

//   const [plan, setPlan] = useState<Bundle | null>(null);
//   const [formData, setFormData] = useState({ name: "", email: "", phone: "" , description:""});
// //   const [step, setStep] = useState(1);

//   useEffect(() => {
//     if (planSlug) {
//       const foundPlan = bundles.find((p) => p.id === planSlug);
//       setPlan(foundPlan || null);
//     }
//   }, [planSlug]);

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
//   };

//   const isDetailsComplete = useMemo(
//     () => formData.name && formData.email && formData.phone,
//     [formData]
//   );

//   const FADE_IN_VARIANTS = {
//     hidden: { opacity: 0, y: 10 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { staggerChildren: 0.1 },
//     },
//   };

//   if (!plan) {
//     return (
//       <div className="container mx-auto max-w-2xl py-20">
//         <Skeleton className="h-10 w-3/4 mb-4" />
//         <Skeleton className="h-4 w-1/2 mb-12" />
//         <Skeleton className="h-80 w-full rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div>
//       <Header />

//       <main className="bg-muted/30 min-h-screen py-10 px-4 lg:px-8">
//         <div className="container max-w-full space-y-12">
//           <div className="text-center">
//             <h1 className="text-3xl font-bold">Complete Your Purchase</h1>
//             <p className="mt-2 text-muted-foreground">
//               You&apos;re one step away from starting your wellness journey.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             <motion.div
//               initial="hidden"
//               animate="visible"
//               variants={FADE_IN_VARIANTS}
//               className="space-y-8 md:col-span-2"
//             >
//               <Card className="shadow-md">
//                 <CardHeader>
//                   <div className="flex items-center gap-4">
//                     <div className="p-3 bg-primary/10 rounded-full">
//                       <plan.Icon className="h-8 w-8 text-primary" />
//                     </div>
//                     <div>
//                       <CardTitle className="text-xl">{plan.title}</CardTitle>
//                       <CardDescription>{plan.tagline}</CardDescription>
//                     </div>
//                   </div>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <p className="text-sm text-muted-foreground">{plan.description}</p>

//                   <div>
//                     <h3 className="font-semibold mb-2 text-base">Why this is helpful</h3>
//                     <p className="text-sm text-muted-foreground mb-2">{plan.whyHelpful.why}</p>
//                     <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
//                       {plan.whyHelpful.point.map((point, i) => (
//                         <li key={i}>{point}</li>
//                       ))}
//                     </ul>
//                   </div>

//                   <div>
//                     <h3 className="font-semibold mb-2 text-base">What’s Included</h3>
//                     {plan.includes.map((inc, i) => (
//                       <div key={i} className="mb-3">
//                         <p className="font-medium">{inc.type} - {inc.sessions} Sessions ({inc.duration})</p>
//                         <ul className="list-disc list-inside ml-4 text-sm text-muted-foreground">
//                           {inc.details.map((d, idx) => (
//                             <li key={idx}>{d}</li>
//                           ))}
//                         </ul>
//                       </div>
//                     ))}
//                   </div>

//                   {plan.who && (
//                     <div>
//                       <h3 className="font-semibold mb-2 text-base">{plan.who.heading}</h3>
//                       <ul className="list-disc list-inside text-sm text-muted-foreground">
//                         {plan.who.points.map((point, i) => (
//                           <li key={i}>{point}</li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}

//                   <div>
//                     <h3 className="font-semibold mb-2 text-base">Take the First Step</h3>
//                     <p className="text-sm text-muted-foreground">{plan.takeStep}</p>
//                   </div>

//                   <blockquote className="text-primary italic border-l-4 border-primary pl-4">
//                     “{plan.quote}”
//                   </blockquote>
//                 </CardContent>
//                 <CardFooter className="flex-col gap-2">
//                   <div className="flex justify-between w-full text-base">
//                     <span>Plan Total:</span>
//                     <span className="line-through">₹{plan.originalPrice}</span>
//                   </div>
//                   <div className="flex justify-between w-full text-green-600 text-base">
//                     <span>Discount:</span>
//                     <span>- ₹{plan.originalPrice - plan.discountedPrice}</span>
//                   </div>
//                   <div className="flex justify-between w-full font-semibold text-lg mt-2">
//                     <span>Amount to Pay:</span>
//                     <span className="flex items-center text-2xl">
//                       <IndianRupee size={18} className="mr-1" />
//                       {plan.discountedPrice}
//                     </span>
//                   </div>
//                 </CardFooter>
//               </Card>
//             </motion.div>

//             <motion.div
//               initial="hidden"
//               animate="visible"
//               variants={FADE_IN_VARIANTS}
//               transition={{ delay: 0.2 }}
//               className="space-y-6 "
//             >
//               <Card className="shadow-md">
//                 <CardHeader>
//                   <CardTitle>Enter Your Information</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <div>
//                     <Label htmlFor="name">Full Name</Label>
//                     <Input
//                       id="name"
//                       value={formData.name}
//                       onChange={handleInputChange}
//                       required
//                       className="mt-1"
//                     />
//                   </div>
//                   <div>
//                     <Label htmlFor="email">Email Address</Label>
//                     <Input
//                       id="email"
//                       type="email"
//                       value={formData.email}
//                       onChange={handleInputChange}
//                       required
//                       className="mt-1"
//                     />
//                   </div>
//                   <div>
//                     <Label htmlFor="phone">Phone Number</Label>
//                     <Input
//                       id="phone"
//                       type="tel"
//                       value={formData.phone}
//                       onChange={handleInputChange}
//                       required
//                       className="mt-1"
//                     />
//                   </div>
//                   <div>
//                     <Label htmlFor="phone">Describe what would you like to discuss (optional) </Label>
//                     <Textarea
//                       id="description"

//                       value={formData.description}
//                       onChange={handleInputChange}

//                       className="mt-1"
//                     />
//                   </div>
//                 </CardContent>
//               </Card>

//               <AnimatePresence>
//                 {/* {isDetailsComplete && ( */}
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     // className="sticky bottom-4"
//                   >
//                     <Card className="bg-gradient-to-r from-primary to-purple-600 text-white border-none shadow-lg">
//                       <CardContent className="pt-6">
//                         <div className="flex justify-between items-baseline mb-4">
//                           <span className="text-lg">Total Amount:</span>
//                           <span className="text-2xl flex items-center font-semibold">
//                             <IndianRupee size={18} className="mr-1" />
//                             {plan.discountedPrice}
//                           </span>
//                         </div>
//                         <Button
//                           size="lg"
//                           className="w-full h-14 text-lg bg-white text-primary hover:bg-slate-100"
//                         //   onClick={() => setStep(2)}
//                           disabled={!isDetailsComplete}
//                         >
//                           <Lock className="mr-2 h-5 w-5" />
//                           Proceed to Secure Payment
//                         </Button>
//                         <p className="text-xs text-white/70 text-center mt-2">
//                           You&apos;ll be redirected to PhonePe to complete the payment.
//                         </p>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 {/* )} */}
//               </AnimatePresence>
//             </motion.div>
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }

// export default function CheckoutPage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="flex h-screen w-full items-center justify-center">
//           Loading Plan Details...
//         </div>
//       }
//     >
//       <CheckoutPageComponent />
//     </Suspense>
//   );
// }
