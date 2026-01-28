"use client";

import { useState, useEffect, useMemo } from "react";
// import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

import { generateTimeSlots } from "@/lib/externalSlot";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Check, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
// import { useRouter } from "next/navigation";
import { useBookingStore } from "@/store/booking-store";
import { ProcessingModal } from "@/components/ui/LoaderSpinner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

interface BookingResponse {
  success: boolean;
  response: {
    BookingNo: string;
    PaymentLink: string;
    OrderId: string;
    // amount: number;
    // currency: string;
  };
}

const SESSION_FEE = 600;

const problemOptions = [
  {
    label: "Emotional & Mental Health Issues",
    options: [
      "Anxiety",
      "Depression",
      "Stress",
      "Anger issues",
      "Mood swings",
      "Overthinking",
      "Panic attacks",
      "Grief / Loss",
    ],
  },
  {
    label: "Work & Career Related",
    options: [
      "Workplace issues",
      "Burnout / Exhaustion",
      "Lack of motivation",
      "Career confusion",
      "Work-life balance",
    ],
  },
  {
    label: "Personal & Relationship Issues",
    options: [
      "Relationship issues",
      "Family issues",
      "Parenting concerns",
      "Breakup / Divorce",
    ],
  },
  {
    label: "Self & Growth",
    options: ["Low self-esteem", "Lack of confidence"],
  },
  {
    label: "Health & Lifestyle",
    options: [
      "Sleep issues / Insomnia",
      "Eating issues / Appetite changes",
      "Lifestyle management",
      "PTSD symptoms",
    ],
  },
  { label: "General", options: ["General wellbeing"] },
];

export default function BookASessionPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const { setBookingData } = useBookingStore();
  // const [showPaymentFrame, setShowPaymentFrame] = useState(false);
  // const [paymentUrl, setPaymentUrl] = useState("");

  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
    problem: "",
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState({
    title: "",
    description: "",
  });
  // const router = useRouter();

  useEffect(() => {
    if (selectedDate) {
      setAvailableTimes(generateTimeSlots(selectedDate));
      setSelectedTime("");
    }
  }, [selectedDate]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  // ✅ FIX: Dedicated handler for the shadcn/ui Select component
  const handleProblemChange = (value: string) => {
    setFormData((prev) => ({ ...prev, problem: value }));
  };

  const isDetailsComplete = useMemo(() => {
    return (
      formData.name && formData.email && formData.phone && formData.problem
    );
  }, [formData]);

  const handlePayment = async () => {
    setProcessingMessage({
      title: "Initializing Booking",
      description: "Please wait while we create your booking record.",
    });
    setProcessing(true);
    try {
      // 1. Create booking record
      const bookingResponse = await axios.post<BookingResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/bookSession`,
        {
          PatientName: formData.name,
          Email: formData.email,
          ContactNo: formData.phone,
          Symptoms: formData.problem,
          SymptomsDetails: formData.description,
          SessionDate: selectedDate,
          SessionTimes: selectedTime,
          ConsultationFee: SESSION_FEE,
        }
      );

      if (
        !bookingResponse.data.success ||
        !bookingResponse.data.response.OrderId
      ) {
        toast.error("Booking failed. Please try again later.");

        setProcessing(false); // Stop processing on booking failure
        return; // Exit the function
      }
      if (bookingResponse.status == 200) {
        const { OrderId, BookingNo, PaymentLink } =
          bookingResponse.data.response;
        // console.log(BookingNo);
        setBookingData({
          success: true,
          response: {
            BookingNo: BookingNo,
            PaymentLink: PaymentLink,
            OrderId: OrderId,
          },
        });
        setProcessingMessage({
          title: "Redirecting to Payment",
          description: "Please complete the payment in the new window.",
        });
        // setPaymentUrl(PaymentLink);
        // setShowPaymentFrame(true);
        // Option 1: Redirect in same tab
        window.location.href = PaymentLink;
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      console.error("Booking error:", error);
      // alert(errorMessage);
      toast.error(errorMessage);
      setProcessing(false);
    } finally {
      setProcessing(false);
    }
  };
  const handleProceedToPayment = () => {
    // This function now just opens the disclaimer pop-up.
    if (!isDetailsComplete || !selectedDate || !selectedTime) {
      toast.error("Please complete all steps before proceeding.");
      return;
    }
    setShowDisclaimer(true);
  };

  useEffect(() => {
    setCurrentStep(selectedDate && selectedTime ? 2 : 1);
  }, [selectedDate, selectedTime]);

  return (
    <>
      <Header />
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Book a Session
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Take the next step. A professional will be assigned to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-3 space-y-8">
            {/* Step 1: Date & Time */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
                      currentStep >= 1
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {currentStep > 1 ? <Check /> : 1}
                  </div>
                  Select Date & Time
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 sm:p-6">
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    required
                    disabled={(date) =>
                      date <
                      new Date(new Date().setDate(new Date().getDate() - 1))
                    }
                    className="p-0 rounded-md border"
                  />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDate ? selectedDate.toString() : "empty"}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col space-y-4"
                  >
                    <Label className="font-semibold">
                      Available on{" "}
                      {selectedDate ? format(selectedDate, "do MMM") : ""}
                    </Label>
                    {availableTimes.length > 0 ? (
                      <ToggleGroup
                        type="single"
                        value={selectedTime}
                        onValueChange={(v) => v && setSelectedTime(v)}
                        className="grid grid-cols-3 gap-2"
                      >
                        {availableTimes.map((time) => (
                          <ToggleGroupItem key={time} value={time}>
                            {time}
                          </ToggleGroupItem>
                        ))}
                      </ToggleGroup>
                    ) : (
                      <div className="flex items-center text-sm text-muted-foreground p-4 bg-muted rounded-md">
                        <Info size={16} className="mr-2" />
                        No slots available.
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </CardContent>
            </Card>

            {/* Step 2: Your Details */}
            <AnimatePresence>
              {currentStep >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <div
                          className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
                            isDetailsComplete
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          }`}
                        >
                          {isDetailsComplete ? <Check /> : 2}
                        </div>
                        Your Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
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
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="problem">
                          What brings you here today?
                        </Label>
                        <Select
                          value={formData.problem}
                          onValueChange={handleProblemChange}
                        >
                          <SelectTrigger className="w-full mt-1">
                            <SelectValue placeholder="Select an issue..." />
                          </SelectTrigger>
                          <SelectContent>
                            {problemOptions.map((group) => (
                              <SelectGroup key={group.label}>
                                <SelectLabel>{group.label}</SelectLabel>
                                {group.options.map((item) => (
                                  <SelectItem key={item} value={item}>
                                    {item}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="description">
                          Briefly describe what you&apos;d like to discuss
                          (Optional)
                        </Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={handleInputChange}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Sticky Payment Panel */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      Selected Date
                    </dt>
                    <dd className="font-semibold">
                      {selectedDate
                        ? format(selectedDate, "EEEE, MMM do, yyyy")
                        : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      Selected Time
                    </dt>
                    <dd className="font-semibold">{selectedTime || "—"}</dd>
                  </div>
                  <hr className="border-dashed" />
                  <div className="flex justify-between items-baseline">
                    <dt className="font-semibold">Total Fee</dt>
                    <dd className="text-2xl font-bold text-primary">
                      ₹{SESSION_FEE}{" "}
                      <span className="text-sm text-muted-foreground line-through ml-2">
                        ₹1500
                      </span>
                    </dd>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    size="lg"
                    className="w-full h-12 text-base"
                    disabled={!isDetailsComplete || !selectedTime}
                    onClick={handleProceedToPayment}
                  >
                    Confirm & Proceed
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer Pop-up (Modal) */}
      <AnimatePresence>
        {showDisclaimer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-background rounded-lg shadow-xl max-w-2xl w-full"
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold text-center text-primary">
                  ⚠️ Please Read Before Proceeding
                </h2>
                <ul className="list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <li>
                    Dont&apos;t withhold important information – honesty helps
                    your therapist help you.
                  </li>
                  <li>
                    Dont&apos;t expect instant results – therapy is a process.
                  </li>
                  <li>Dont&apos;t skip appointments – consistency matters.</li>
                  <li>
                    Dont&apos;t be passive – active participation leads to
                    progress.
                  </li>
                  <li>
                    Dont&apos;t hesitate to share feedback – it&apos;s welcomed.
                  </li>
                  <li>
                    Dont&apos;t use inappropriate language or engage in sexual
                    talk.
                  </li>
                  <li>
                    Dont&apos;t discuss romantic interests with the therapist.
                  </li>
                  <li>
                    Dont&apos;t attend from distracting/public places – maintain
                    privacy.
                  </li>
                  <li>
                    Dont&apos;t dress inappropriately – respectful clothing
                    supports the space.
                  </li>
                  <li>
                    Dont&apos;t keep your phone on – silence it to avoid
                    disruptions.
                  </li>
                  <li>Maintain good posture – helps stay alert and engaged.</li>
                </ul>
              </div>
              <div className="flex justify-end gap-4 p-4 bg-muted/50 rounded-b-lg">
                <Button
                  variant="outline"
                  onClick={() => setShowDisclaimer(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowDisclaimer(false);
                    handlePayment();
                  }}
                >
                  I Agree & Proceed to Pay
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
      <ProcessingModal
        processing={processing}
        title={processingMessage.title}
        description={processingMessage.description}
      />
      <Toaster />
    </>
  );
}
