"use client";
import { useState, useEffect, useMemo, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  //  Check,
  Info,
  // Tag, X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProcessingModal } from "@/components/ui/LoaderSpinner";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { useBookingStore } from "@/store/booking-store";
import { generateMemberSlots } from "@/lib/memberAvailability";
// import { Badge } from "@/components/ui/badge";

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
interface WellnessProvider {
  wellness_provider_id: number;
  user_id: number;
  provider_type: string;
  fname: string;
  lname: string;
  gender: string;
  date_of_birth: string | null;
  profile_image: string | null;
  specialties: string;
  year_of_experience: number;
  degree: string;
  qualification: string;
  profile_tagline: string;
  fee_amount: string;
  discount_fee_amount: string;
  brief_introduction: string;
  session_completed: number | null;
  display_rating: number | null;
  is_active: boolean;
  created_date: string;
  created_by: number;
  modified_date: string | null;
  modified_by: number | null;
  role_id: number;
  registration_no: string;
  user_type: string;
  mobile_no: string;
  email: string;
  password: string;
  registration_device: string | null;
  device_id: string | null;
  auth_token: string | null;
}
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

// We need a separate component because useSearchParams must be used inside a <Suspense> boundary
function BookingPageComponent() {
  const searchParams = useSearchParams();
  const params = useParams();
  const bookingType = searchParams.get("type") || "external";
  const mentorId = params.mentorId;
  const { setBookingData } = useBookingStore();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
    problem: "",
  });
  const [processing, setProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState({
    title: "",
    description: "",
  });
  const [user, setUser] = useState<WellnessProvider | undefined>(undefined);
  const [member, setMembers] = useState<WellnessProvider[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [slots, setSlots] = useState<string[]>([]);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setProcessingMessage({
        title: "Fetching Details ",
        description: "Please wait while we fetch the slot details.",
      });
      setProcessing(true);

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/wellnessProvider/getWellnessProviderList`
      );
      if (res.status === 200) {
        setMembers(res.data.data.wplist);
        // console.log(res.data.data.wplist);
      }
    } catch (error) {
      console.error("Failed to fetch members:", error);
      // Consider adding error state here
    } finally {
      setProcessing(false);
    }
  };

  useEffect(() => {
    if (mentorId && Array.isArray(member) && member.length) {
      const found = member.find(
        (m) => String(m.wellness_provider_id) === String(mentorId)
      );
      setUser(found);
      // console.log(found);
    }
  }, [member, mentorId]);

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    const slots = generateMemberSlots(
      parseInt(String(mentorId || "0"), 10),
      date
    );
    setSlots(slots);
    setSelectedTime("");
  };

  useEffect(() => {
    const slots = generateMemberSlots(
      parseInt(String(mentorId || "0"), 10),
      selectedDate
    );
    setSlots(slots);
    setSelectedTime("");
  }, [selectedDate, mentorId]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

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
          ConsultationFee: user?.discount_fee_amount || 1500,
          WellnessProvider: mentorId,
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
        console.log(BookingNo);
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
    if (!isDetailsComplete || !selectedDate || !selectedTime) {
      toast.error("Please complete all steps before proceeding.");
      return;
    }
    setShowDisclaimer(true);
  };

  // const [couponCode, setCouponCode] = useState("");
  // const [isApplying, setIsApplying] = useState(false);
  // const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  // const [couponError, setCouponError] = useState("");

  // // Ensure these are numbers by providing default values
  // const originalPrice = Number(user?.fee_amount) || 2500;
  // const discountedPrice = Number(user?.discount_fee_amount) || 1500;
  // const [finalPrice, setFinalPrice] = useState<number>(discountedPrice);

  // const applyCoupon = async () => {
  //   if (!couponCode.trim()) {
  //     setCouponError("Please enter a coupon code");
  //     return;
  //   }
  //   setIsApplying(true);
  //   setCouponError("");
  //   try {
  //     // Simulate API call - replace with your actual API endpoint
  //     const response = await fetch("/api/validate-coupon", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         couponCode,
  //         serviceType: user?.role_id,
  //         originalPrice: originalPrice
  //       }),
  //     });

  //     const data = await response.json();

  //     if (data.valid) {
  //       setAppliedCoupon(data);

  //       // Calculate final price based on coupon type
  //       if (data.discountType === "percentage") {
  //         const discountAmount: number = (originalPrice * Number(data.discountValue)) / 100;
  //         setFinalPrice(Math.max(0, originalPrice - discountAmount));
  //       } else if (data.discountType === "fixed") {
  //         setFinalPrice(Math.max(0, originalPrice - Number(data.discountValue)));
  //       }
  //     } else {
  //       setCouponError(data.message || "Invalid coupon code");
  //     }
  //   } catch (error) {
  //     setCouponError("Failed to apply coupon. Please try again.");
  //     console.error("Coupon validation error:", error);
  //   } finally {
  //     setIsApplying(false);
  //   }
  // };

  // const removeCoupon = () => {
  //   setAppliedCoupon(null);
  //   setCouponCode("");
  //   setFinalPrice(discountedPrice);
  //   setCouponError("");
  // };

  return (
    <>
      <Header />
      <div className="container mx-auto max-w-6xl py-6 sm:py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            {bookingType === "onboard" && user
              ? `Book Session with ${user.fname}`
              : "Book a Session"}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {bookingType === "onboard"
              ? "Secure your dedicated time with a trusted professional."
              : "Take the next step. We will assign the best psychologist for you."}
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-3 space-y-8">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>1. Select Date & Time</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    required={true}
                    selected={selectedDate}
                    // onSelect={setSelectedDate}
                    onSelect={handleDateChange}
                    disabled={(date) =>
                      date <
                      new Date(new Date().setDate(new Date().getDate() - 1))
                    }
                    className="p-0 rounded-md border"
                  />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDate?.toString()}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col"
                  >
                    <Label className="font-semibold mb-2">
                      Available Slots for{" "}
                      {selectedDate ? format(selectedDate, "do MMMM") : ""}
                    </Label>
                    {slots.length > 0 ? (
                      <ToggleGroup
                        type="single"
                        value={selectedTime}
                        onValueChange={(v) => v && setSelectedTime(v)}
                        className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                      >
                        {slots.map((time) => (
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

            <AnimatePresence>
              {selectedTime && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="shadow-sm">
                    <CardHeader>
                      <CardTitle>2. Your Details</CardTitle>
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
                          What would you like to discuss? (Optional)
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

          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {user && (
                    <div className="flex items-center gap-3 border-b pb-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.profile_image ?? undefined} />
                        <AvatarFallback>{user.fname.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">
                          {user.fname} {user?.lname}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {user.role_id == 2
                            ? "Psychologist"
                            : user.role_id == 3
                            ? "Dietician"
                            : user.role_id == 4
                            ? "Mentor"
                            : "Councelor"}
                        </p>
                      </div>
                    </div>
                  )}
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">
                      Date
                    </dt>
                    <dd className="font-semibold">
                      {selectedDate
                        ? format(selectedDate, "EEEE, MMM do")
                        : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">
                      Time
                    </dt>
                    <dd className="font-semibold">{selectedTime || "—"}</dd>
                  </div>
                  <hr className="border-dashed" />
                  <div className="flex justify-between items-baseline">
                    <dt className="font-semibold">Total Fee</dt>
                    <dd className="text-2xl font-bold text-primary">
                      ₹{user?.discount_fee_amount || 1500}{" "}
                      <span className="text-sm text-muted-foreground line-through ml-2">
                        ₹ {user?.fee_amount || 2500}
                      </span>
                    </dd>
                  </div>
                </CardContent>
                {/* <CardFooter>
                  <Button
                    size="lg"
                    className="w-full h-12"
                    disabled={!selectedTime || !isDetailsComplete}
                    onClick={handleProceedToPayment}
                  >
                    Confirm & Pay
                  </Button>
                </CardFooter> */}
                <CardFooter>
                  <div className="relative group">
                    <Button
                      size="lg"
                      className="w-full h-12"
                      disabled={!selectedTime || !isDetailsComplete}
                      onClick={handleProceedToPayment}
                    >
                      Confirm & Pay
                    </Button>

                    {(!selectedTime || !isDetailsComplete) && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center ">
                          <div className="bg-red-500 text-white text-xs rounded py-1 px-2 whitespace-warp">
                            {!selectedTime && !isDetailsComplete
                              ? "Please select date & time and fill all details"
                              : !selectedTime
                              ? "Please select a time slot"
                              : "Please complete all form details"}
                          </div>
                          <div className="w-3 h-3 bg-red-500 rotate-45 transform -mt-2"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardFooter>
              </Card>
            </div>
          </div>

          {/* <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {user && (
                    <div className="flex items-center gap-3 border-b pb-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.profile_image ?? undefined} />
                        <AvatarFallback>{user.fname.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">
                          {user.fname} {user?.lname}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {user.role_id == 2
                            ? "Psychologist"
                            : user.role_id == 3
                            ? "Dietician"
                            : user.role_id == 4
                            ? "Mentor"
                            : "Counselor"}
                        </p>
                      </div>
                    </div>
                  )}
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">
                      Date
                    </dt>
                    <dd className="font-semibold">
                      {selectedDate
                        ? format(selectedDate, "EEEE, MMM do")
                        : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">
                      Time
                    </dt>
                    <dd className="font-semibold">{selectedTime || "—"}</dd>
                  </div>

                  <div className="pt-2">
                    {appliedCoupon ? (
                      <div className="bg-green-50 p-3 rounded-md border border-green-200">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-600" />
                            <span className="text-sm font-medium text-green-800">
                              Coupon Applied: {appliedCoupon.code}
                            </span>
                            {appliedCoupon.discountType === "percentage" ? (
                              <Badge
                                // variant="outline"
                                className="bg-green-100 text-green-800"
                              >
                                {appliedCoupon.discountValue}% OFF
                              </Badge>
                            ) : (
                              <Badge
                                // variant="outline"
                                className="bg-green-100 text-green-800"
                              >
                                ₹{appliedCoupon.discountValue} OFF
                              </Badge>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={removeCoupon}
                            className="h-6 px-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-green-600 mt-1">
                          {appliedCoupon.description}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <div className="flex-1 relative">
                            <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              placeholder="Enter coupon code"
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value)}
                              className="pl-10"
                              disabled={isApplying}
                            />
                          </div>
                          <Button
                            onClick={applyCoupon}
                            disabled={isApplying || !couponCode.trim()}
                            className="whitespace-nowrap"
                          >
                            {isApplying ? "Applying..." : "Apply"}
                          </Button>
                        </div>
                        {couponError && (
                          <p className="text-sm text-red-500">{couponError}</p>
                        )}
                      </div>
                    )}
                  </div>

                  <hr className="border-dashed" />

                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Original Price:
                      </span>
                      <span>₹{originalPrice}</span>
                    </div>

                    {user?.discount_fee_amount && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Standard Discount:
                        </span>
                        <span className="text-green-600">
                          -₹{originalPrice - discountedPrice}
                        </span>
                      </div>
                    )}

                    {appliedCoupon && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Coupon Discount:
                        </span>
                        <span className="text-green-600">
                          -₹
                          {appliedCoupon.discountType === "percentage"
                            ? Math.round(
                                (originalPrice * appliedCoupon.discountValue) /
                                  100
                              )
                            : appliedCoupon.discountValue}
                        </span>
                      </div>
                    )}

                    <hr className="border-dashed" />

                    <div className="flex justify-between items-baseline">
                      <dt className="font-semibold">Total Fee</dt>
                      <dd className="text-2xl font-bold text-primary">
                       
                         ₹ {user?.discount_fee_amount || 1500}
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          ₹{originalPrice}
                        </span>
                      </dd>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    size="lg"
                    className="w-full h-12"
                    disabled={!selectedTime || !isDetailsComplete}
                    onClick={handleProceedToPayment}
                  >
                    Confirm & Pay ₹{user?.discount_fee_amount }
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div> */}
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
                className="bg-background rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col"
              >
                <div className="p-6 overflow-y-auto flex-1">
                  <h2 className="text-xl font-semibold text-center text-primary mb-4">
                    ⚠️ Please Read Before Proceeding
                  </h2>
                  <ul className="list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>
                      Don&apos;t withhold important information – honesty helps your
                      therapist help you.
                    </li>
                    <li>
                      Don&apos;t expect instant results – therapy is a process.
                    </li>
                    <li>Don&apos;t skip appointments – consistency matters.</li>
                    <li>
                      Don&apos;t be passive – active participation leads to progress.
                    </li>
                    <li>Don&apos;t hesitate to share feedback – it&apos;s welcomed.</li>
                    <li>
                      Don&apos;t use inappropriate language or engage in sexual talk.
                    </li>
                    <li>
                      Don&apos;t discuss romantic interests with the therapist.
                    </li>
                    <li>
                      Don&apos;t attend from distracting/public places – maintain
                      privacy.
                    </li>
                    <li>
                      Don&apos;t dress inappropriately – respectful clothing supports
                      the space.
                    </li>
                    <li>
                      Don&apos;t keep your phone on – silence it to avoid
                      disruptions.
                    </li>
                    <li>
                      Maintain good posture – helps stay alert and engaged.
                    </li>
                  </ul>
                </div>
                <div className="flex justify-end gap-4 p-4 bg-muted/50 rounded-b-lg flex-shrink-0">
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
      </div>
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

// Export a wrapper component that includes Suspense
export default function BookSessionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center">
          Loading...
        </div>
      }
    >
      <BookingPageComponent />
    </Suspense>
  );
}
