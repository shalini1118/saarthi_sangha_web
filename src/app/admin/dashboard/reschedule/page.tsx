"use client";
import { useState, useEffect,useCallback } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { format } from "date-fns";
import {  motion } from "framer-motion";
import { Loader2, User, Clock, } from "lucide-react";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Calendar } from "@/components/ui/calendar";

interface WellnessProvider {
  wellness_provider_id: number;
  user_id: number;
  provider_type: string;
  fname: string;
  lname: string;
  email: string;
  mobile_no: string;
  profile_image: string | null;
}

interface BookingSlot {
  id: number;
  start_time: string;
  end_time: string;
  is_available: boolean;
}

interface ReschedulePageProps {
  userId: number;
  userName: string;
  userEmail?: string;
  userPhone?: string;
  currentPsychologistId: number;
  currentPsychologistName: string;
  currentBookingId: number;
  currentBookingDate?: string;
  currentBookingTime?: string;
}

export default function RescheduleSessionPage({
  // userId,
  userName,
  userEmail = "",
  userPhone = "",
  currentPsychologistId,
  currentPsychologistName,
  currentBookingId,
  currentBookingDate,
  currentBookingTime,
}: ReschedulePageProps) {
  const router = useRouter();
  const [psychologists, setPsychologists] = useState<WellnessProvider[]>([]);
  const [selectedPsychologist, setSelectedPsychologist] = useState<number | null>(
    currentPsychologistId
  );
  const [selectedDate, setSelectedDate] = useState<Date>(
    currentBookingDate ? new Date(currentBookingDate) : new Date()
  );
  const [availableSlots, setAvailableSlots] = useState<BookingSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFetchingSlots, setIsFetchingSlots] = useState(false);



// ...

// ✅ Memoize fetchAvailableSlots
const fetchAvailableSlots = useCallback(async () => {
  if (!selectedPsychologist || !selectedDate) return;

  setIsFetchingSlots(true);
  try {
    const formattedDate = format(selectedDate, "yyyy-MM-dd");
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/booking/getProviderAvailability`,
      {
        params: {
          provider_id: selectedPsychologist,
          date: formattedDate,
        },
      }
    );

    if (res.status === 200) {
      setAvailableSlots(res.data.data.slots || []);
    } else {
      setAvailableSlots([]);
      toast.error("No available slots found for this date");
    }
  } catch (error) {
    console.error("Error fetching available slots:", error);
    setAvailableSlots([]);
    toast.error("Failed to fetch available slots");
  } finally {
    setIsFetchingSlots(false);
  }
}, [selectedPsychologist, selectedDate]); // ✅ only re-created if these change

// ✅ Safe effect
useEffect(() => {
  if (selectedPsychologist && selectedDate) {
    fetchAvailableSlots();
  }
}, [selectedPsychologist, selectedDate, fetchAvailableSlots]);
  // Fetch psychologists on component mount
  useEffect(() => {
    const fetchPsychologists = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/wellnessProvider/getWellnessProviderList`
        );
        if (res.status === 200) {
          setPsychologists(res.data.data.wplist);
        }
      } catch (error) {
        console.error("Error fetching psychologists:", error);
        toast.error("Failed to load psychologists");
      } finally {
        setIsLoading(false);
      }
    };
    fetchPsychologists();
  }, []);


  const handleReschedule = async () => {
    if (!selectedPsychologist || !selectedSlot || !selectedDate) {
      toast.error("Please select a psychologist, date, and time slot");
      return;
    }

    setIsSubmitting(true);
    try {
      const slot = availableSlots.find((s) => s.id.toString() === selectedSlot);
      if (!slot) {
        toast.error("Selected slot not found");
        return;
      }

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/booking/rescheduleBooking`,
        {
          booking_id: currentBookingId,
          new_provider_id: selectedPsychologist,
          new_date: format(selectedDate, "yyyy-MM-dd"),
          new_start_time: slot.start_time,
          new_end_time: slot.end_time,
        }
      );

      if (res.status === 200) {
        toast.success("Session rescheduled successfully!");
        router.push("/admin/dashboard/bookings");
      } else {
        toast.error(res.data.message || "Failed to reschedule session");
      }
    } catch (error) {
      console.error("Error rescheduling session:", error);
     
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimeSlot = (start: string, end: string) => {
    return `${start} - ${end}`;
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Reschedule Session
            </h1>
            <p className="text-muted-foreground mt-2">
              Select a new psychologist, date, and time for this session
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="shrink-0"
          >
            Back to Bookings
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Booking Details */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Current Booking</CardTitle>
              <CardDescription>Details of the original booking</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <User className="h-4 w-4" />
                  User Details
                </Label>
                <div className="space-y-1 pl-6">
                  <p className="font-medium">{userName}</p>
                  {userEmail && (
                    <p className="text-sm text-muted-foreground">{userEmail}</p>
                  )}
                  {userPhone && (
                    <p className="text-sm text-muted-foreground">{userPhone}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <User className="h-4 w-4" />
                  Current Psychologist
                </Label>
                <p className="pl-6 font-medium">{currentPsychologistName}</p>
              </div>

              {currentBookingDate && currentBookingTime && (
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    Scheduled Time
                  </Label>
                  <p className="pl-6 font-medium">
                    {format(new Date(currentBookingDate), "PPP")} at{" "}
                    {currentBookingTime}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Rescheduling Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Reschedule Details</CardTitle>
                <CardDescription>
                  Select a new psychologist, date, and time slot
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Psychologist Selection */}
                <div className="space-y-2">
                  <Label>Select Psychologist</Label>
                  <Select
                    value={selectedPsychologist?.toString() || ""}
                    onValueChange={(value) =>
                      setSelectedPsychologist(Number(value))
                    }
                    disabled={isLoading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a psychologist" />
                    </SelectTrigger>
                    <SelectContent>
                      {psychologists.map((psych) => (
                        <SelectItem
                          key={psych.wellness_provider_id}
                          value={psych.wellness_provider_id.toString()}
                        >
                          {psych.fname} {psych.lname} ({psych.provider_type})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Selection */}
                <div className="space-y-2">
                  <Label>Select Date</Label>
                  <Calendar
                    mode="single"
                    required={true}
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                    disabled={(date) =>
                      date < new Date(new Date().setHours(0, 0, 0, 0))
                    }
                  />
                </div>

                {/* Time Slot Selection */}
                {selectedPsychologist && selectedDate && (
                  <div className="space-y-2">
                    <Label>
                      Available Time Slots for {format(selectedDate, "PPP")}
                    </Label>
                    {isFetchingSlots ? (
                      <div className="flex items-center justify-center h-20">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span className="ml-2">Loading available slots...</span>
                      </div>
                    ) : availableSlots.length > 0 ? (
                      <ToggleGroup
                        type="single"
                        value={selectedSlot || ""}
                        onValueChange={(value) => setSelectedSlot(value)}
                        className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                      >
                        {availableSlots.map((slot) => (
                          <ToggleGroupItem
                            key={slot.id}
                            value={slot.id.toString()}
                            className="h-12"
                          >
                            {formatTimeSlot(slot.start_time, slot.end_time)}
                          </ToggleGroupItem>
                        ))}
                      </ToggleGroup>
                    ) : (
                      <div className="flex items-center justify-center h-20 bg-muted/50 rounded-md">
                        <p className="text-muted-foreground">
                          No available slots for this date
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Card>
              <CardFooter className="flex justify-end">
                <Button
                  onClick={handleReschedule}
                  disabled={!selectedSlot || isSubmitting}
                  size="lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Rescheduling...
                    </>
                  ) : (
                    "Confirm Reschedule"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}