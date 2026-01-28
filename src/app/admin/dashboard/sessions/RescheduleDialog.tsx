'use client'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { format } from "date-fns";
import {
  Calendar,
  Clock,
  AlertCircle,
  FileText,
  
  ChevronDown,
  ChevronRight,
  User2,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Session } from "./page";
import toast  from "react-hot-toast";
import { useAuthStore } from "@/store/authStore";
interface RescheduleDialogProps {
  booking: Session;
  children: React.ReactNode;
  onRescheduleSuccess?: () => void;
}

export const RescheduleDialog = ({ booking, children, onRescheduleSuccess }: RescheduleDialogProps) => {
    const {token } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [sessionDate, setSessionDate] = useState("");
  const [sessionTime, setSessionTime] = useState("");


  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleReschedule = async () => {
    if (!sessionDate || !sessionTime) {
      toast.error(
        
         "Please select both date and time for rescheduling",
        
      );
      return;
    }

    setLoading(true);
    try {
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/reScheduleBookedSession`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          bookingNo: booking.BookingNo,
          sessionDate: sessionDate,
          sessionTime: sessionTime,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(
          
       data.message,
        );
        setOpen(false);
        if (onRescheduleSuccess) {
          onRescheduleSuccess();
        }
      } else {
        toast.error(
         
         data.message || "Failed to reschedule session",
      );
      }
    } catch (error) {
      console.error("Reschedule error:", error);
      toast.error(
       
    "An error occurred while rescheduling",
      
      );
    } finally {
      setLoading(false);
    }
  };

  const sections = [
    {
      id: 'current',
      title: 'Current Session Details',
      icon: <Calendar className="h-5 w-5 text-blue-600" />,
      content: (
        <div className="grid grid-cols-1 gap-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">Date:</span>
            <span className="font-medium">
              {format(new Date(booking.SessionDate), "dd MMM yyyy")}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <Clock className="h-4 w-4 text-gray-500 sm:order-first" />
            <span className="text-sm text-gray-500 min-w-[80px] sm:order-2">Time:</span>
            <span className="font-medium sm:order-3">{booking.SessionTimes}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">Booking ID:</span>
            <span className="font-medium">{booking.BookingNo}</span>
          </div>
        </div>
      )
    },
    {
      id: 'assignee',
      title: 'Assignee of the Session',
      icon: <User2 className="h-5 w-5 text-blue-600" />,
      content: (
        <div className="space-y-2 pt-2">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Name :</span>
            <p className="font-medium">{booking.provider?.fname}  { booking.provider?.lname}</p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Details:</span>
            <p className="font-medium">
             Years Of Exp.  {booking.provider?.year_of_experience || "No additional details provided"}
            </p>
            <p className="font-medium">
             Qualification:  {booking.provider?.qualification || "No additional details provided"}
            </p>
          </div>
        </div>
      )
    },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-[95vw] sm:max-w-md md:max-w-lg lg:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            Reschedule Booking
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto px-1">
          {sections.map((section) => (
            <div key={section.id} className="border rounded-lg">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  {section.icon}
                  <h3 className="font-medium">{section.title}</h3>
                </div>
                {expandedSection === section.id ? (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-500" />
                )}
              </button>
              
              {expandedSection === section.id && (
                <div className="p-4 pt-0 border-t">
                  {section.content}
                </div>
              )}
            </div>
          ))}

          <div className="border rounded-lg p-4">
            <h3 className="font-medium text-lg mb-4">New Session Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sessionDate">New Date</Label>
                <Input
                  id="sessionDate"
                  type="date"
                  value={sessionDate}
                  onChange={(e) => setSessionDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="sessionTime">New Time</Label>
                <Input
                  id="sessionTime"
                  type="time"
                  value={sessionTime}
                  onChange={(e) => setSessionTime(e.target.value)}
                />
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-800">Important Note</p>
                  <p className="text-xs text-amber-700 mt-1">
                    Rescheduling is subject to availability. You will receive a confirmation 
                    email once your rescheduled session is confirmed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button 
            variant="outline" 
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleReschedule}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Rescheduling...
              </>
            ) : (
              "Confirm Reschedule"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};