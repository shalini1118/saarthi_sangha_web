

'use client'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { format } from "date-fns";
import {
  CreditCard,
//   Calendar,
//   Clock,
//   User,
//   Mail,
//   Phone,
  AlertCircle,
  FileText,
  CheckCircle,
  XCircle,
  IndianRupee,
  ChevronDown,
  ChevronRight,
  User2,
} from "lucide-react";
import { useState } from "react";
import { Session } from "./page";

interface BookingDetailsDialogProps {
  booking: Session;
  children: React.ReactNode;
}

export const BookingDetailsDialog = ({ booking, children }: BookingDetailsDialogProps) => {
  const [open, setOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const paymentDetails = booking.PaymentResponse ? JSON.parse(booking.PaymentResponse) : null;

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const sections = [
    // {
    //   id: 'patient',
    //   title: 'Patient Information',
    //   icon: <User className="h-5 w-5 text-blue-600" />,
    //   content: (
    //     <div className="grid grid-cols-1 gap-3 pt-2">
    //       <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
    //         <span className="text-sm text-gray-500 min-w-[80px]">Name:</span>
    //         <span className="font-medium">{booking.PatientName}</span>
    //       </div>
    //       <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
    //         <Mail className="h-4 w-4 text-gray-500 sm:order-first" />
    //         <span className="text-sm text-gray-500 min-w-[80px] sm:order-2">Email:</span>
    //         <span className="font-medium sm:order-3">{booking.Email}</span>
    //       </div>
    //       <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
    //         <Phone className="h-4 w-4 text-gray-500 sm:order-first" />
    //         <span className="text-sm text-gray-500 min-w-[80px] sm:order-2">Phone:</span>
    //         <span className="font-medium sm:order-3">{booking.ContactNo}</span>
    //       </div>
    //     </div>
    //   )
    // },
    // {
    //   id: 'session',
    //   title: 'Session Details',
    //   icon: <Calendar className="h-5 w-5 text-blue-600" />,
    //   content: (
    //     <div className="grid grid-cols-1 gap-3 pt-2">
    //       <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
    //         <span className="text-sm text-gray-500 min-w-[80px]">Date:</span>
    //         <span className="font-medium">
    //           {format(new Date(booking.SessionDate), "dd MMM yyyy")}
    //         </span>
    //       </div>
    //       <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
    //         <Clock className="h-4 w-4 text-gray-500 sm:order-first" />
    //         <span className="text-sm text-gray-500 min-w-[80px] sm:order-2">Time:</span>
    //         <span className="font-medium sm:order-3">{booking.SessionTimes}</span>
    //       </div>
    //       <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
    //         <span className="text-sm text-gray-500 min-w-[80px]">Booking ID:</span>
    //         <span className="font-medium">{booking.BookingNo}</span>
    //       </div>
    //     </div>
    //   )
    // },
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
    {
      id: 'reason',
      title: 'Reason for Booking',
      icon: <AlertCircle className="h-5 w-5 text-blue-600" />,
      content: (
        <div className="space-y-2 pt-2">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Primary Concern:</span>
            <p className="font-medium">{booking.Symptoms}</p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-500">Details:</span>
            <p className="font-medium">
              {booking.SymptomsDetails || "No additional details provided"}
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'payment',
      title: 'Payment Details',
      icon: <CreditCard className="h-5 w-5 text-blue-600" />,
      content: paymentDetails ? (
        <div className="grid grid-cols-1 gap-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">Status:</span>
            <span className="flex items-center gap-1">
              {paymentDetails?.state === "COMPLETED" ? (
                <>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="font-medium text-green-600">Paid</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-red-500" />
                  <span className="font-medium text-red-600">Pending</span>
                </>
              )}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">Amount:</span>
            <span className="flex items-center gap-1 font-medium">
              <IndianRupee className="h-4 w-4" />
              {(paymentDetails?.amount / 100).toFixed(2)}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">Method:</span>
            <span className="font-medium">
              {paymentDetails?.paymentDetails[0]?.paymentMode?.replace("_", " ")}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">Transaction ID:</span>
            <span className="font-medium break-all">
              {paymentDetails?.paymentDetails[0]?.transactionId}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">Date:</span>
            <span className="font-medium">
              {format(new Date(paymentDetails?.paymentDetails[0]?.timestamp), "dd MMM yyyy, hh:mm a")}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-sm text-gray-500 min-w-[80px]">UTR:</span>
            <span className="font-medium">
              {paymentDetails?.paymentDetails[0]?.rail.utr}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 text-yellow-600 pt-2">
          <XCircle className="h-5 w-5" />
          <span>Payment not completed</span>
        </div>
      )
    }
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
            Booking Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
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
        </div>
      </DialogContent>
    </Dialog>
  );
};