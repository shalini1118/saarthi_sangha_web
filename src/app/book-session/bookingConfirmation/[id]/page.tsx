// "use client";
// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
//   CardFooter,
// } from "@/components/ui/card";
// import { Calendar, Copy, Home, CheckCircle, Zap, Clock } from "lucide-react";
// import { toast, Toaster } from "react-hot-toast";
// import { motion } from "framer-motion";
// import { format, parse } from "date-fns";
// import axios from "axios";
// interface BookingData {
//   success: boolean;
//   message: string;
//   response: {
//     BookingNo: string;
//     JoinUrl: string;
//     StartTime: string;
//     MeetingId: number;
//     SessionTime: string;
//     SessionDate: string;
//   };
// }

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0 },
// };

// export default function BookingConfirmation() {
//   const router = useRouter();
//   const [booking, setBooking] = useState<BookingData | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const params = useParams();
//   const id = params.id
//   useEffect(() => {
//     const fetchBooking = async () => {
//       try {

//         const res = await axios.post(
//           `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/confirmPayment`,
//           { BookingNo: id },
//           { headers: { "Content-Type": "application/json" } }
//         );
//         const data = res.data;
//         if (data.success) {
//           setBooking(data);
//           console.log(data);
//         } else {
//           toast.error(data.message || "Your payment is pending. Please try again.");
//         }
//       } catch (error) {
//         toast.error("Something went wrong. Please try again.");
//         console.log(error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchBooking();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleCopyMeetingId = () => {
//     if (!booking) return;
//     navigator.clipboard.writeText(booking.response.MeetingId.toString());
//     toast.success("Meeting ID copied to clipboard!");
//   };

//   const handleAddToCalendar = () => {
//     if (!booking) return;

//     // Combine SessionDate and SessionTime into a single datetime string
//     const dateTimeString = `${booking.response.SessionDate}T${convertTo24Hour(
//       booking.response.SessionTime
//     )}:00`;

//     // Create Date objects
//     const startTime = new Date(dateTimeString);
//     const endTime = new Date(startTime.getTime() + 30 * 60 * 1000); // 30 minute duration

//     // Format for Google Calendar
//     const formatDate = (date: Date) =>
//       date.toISOString().replace(/-|:|\.\d{3}/g, "");

//     // Create calendar URL
//     const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Consultation+with+Saarthi+Sangha&dates=${formatDate(
//       startTime
//     )}/${formatDate(endTime)}&details=Join+Zoom+Meeting:+${encodeURIComponent(
//       booking.response.JoinUrl
//     )}&location=${encodeURIComponent(booking.response.JoinUrl)}`;

//     window.open(calendarUrl, "_blank");
//   };

//   // Helper function to convert "07:00 PM" to "19:00" format
//  function convertTo24Hour(time12h: string) {
//     const [time, modifier] = time12h.split(" ");
//     let hours = time.split(":")[0];
//     const minutes = time.split(":")[1];

//     if (hours === "12") {
//       hours = "00";
//     }

//     if (modifier === "PM") {
//       hours = String(parseInt(hours, 10) + 12);
//     }

//     return `${hours}:${minutes}`;
// }

// const parseIndianDateTime = (dateStr: string, timeStr: string) => {
//   // Convert "07:00 PM" to 24-hour format "19:00"
//   const [time, period] = timeStr.split(" ");
//   const [hoursStr, minutes] = time.split(":");
//   let hours = hoursStr;

//   if (period === "PM" && hours !== "12") {
//     hours = String(parseInt(hours, 10) + 12);
//   } else if (period === "AM" && hours === "12") {
//     hours = "00";
//   }

//   // Combine with date and parse
//   return parse(
//     `${dateStr} ${hours}:${minutes}`,
//     "yyyy-MM-dd HH:mm",
//     new Date()
//   );
// };
//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//           className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
//         />
//       </div>
//     );
//   }

//   if (!booking) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 text-center">
//         <motion.div
//           initial={{ scale: 0 }}
//           animate={{ scale: 1 }}
//           className="mb-6"
//         >
//           <Zap className="w-16 h-16 text-red-500" />
//         </motion.div>
//         <h2 className="text-2xl font-bold mb-4">No Booking Found</h2>
//         <p className="text-gray-600 mb-6">
//           We couldn&apos;t find your booking details. Please start over.
//         </p>
//         <Button onClick={() => router.push("/")} className="gap-2">
//           <Home className="w-4 h-4" />
//           Return Home
//         </Button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.5 }}
//         className="w-full max-w-lg"
//       >
//         <motion.div
//           initial={{ scale: 0.9 }}
//           animate={{ scale: 1 }}
//           transition={{ type: "spring", stiffness: 300, damping: 20 }}
//         >
//           <Card className="relative overflow-hidden border-0 shadow-xl">
//             {/* Decorative elements */}
//             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600" />

//             <div className="absolute top-4 right-4">
//               <motion.div
//                 animate={{ rotate: [0, 360] }}
//                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
//               >
//                 <div className="w-16 h-16 rounded-full bg-blue-100 opacity-20" />
//               </motion.div>
//             </div>

//             <CardHeader className="relative z-10">
//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.1 }}
//                 className="flex flex-col items-center"
//               >
//                 <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
//                 <CardTitle className="text-center text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                   Booking Confirmed!
//                 </CardTitle>
//                 <p className="text-sm text-gray-500 mt-2">
//                   Your consultation is scheduled successfully
//                 </p>
//               </motion.div>
//             </CardHeader>

//             <CardContent className="relative z-10 space-y-6">
//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.2 }}
//                 className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg"
//               >
//                 <div className="p-3 bg-blue-100 rounded-full">
//                   <Clock className="w-5 h-5 text-blue-600" />
//                 </div>
//                 <div>
//                   <p className="font-medium text-gray-700">Meeting Time</p>
//                   <p className="text-lg font-semibold">
//                     {format(
//                       parseIndianDateTime(
//                         booking.response.SessionDate,
//                         booking.response.SessionTime
//                       ),
//                       "dd/MM/yyyy hh:mm a"
//                     )}
//                   </p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.3 }}
//                 className="grid grid-cols-2 gap-4"
//               >
//                 <div className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
//                   <p className="text-sm font-medium text-gray-500">
//                     Booking No.
//                   </p>
//                   <p className="text-lg font-bold">
//                     {booking.response.BookingNo}
//                   </p>
//                 </div>

//                 <div className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-500">
//                         Meeting ID
//                       </p>
//                       <p className="text-lg font-bold">
//                         {booking.response.MeetingId}
//                       </p>
//                     </div>
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       onClick={handleCopyMeetingId}
//                       className="hover:bg-blue-50"
//                     >
//                       <Copy className="w-4 h-4 text-blue-600" />
//                     </Button>
//                   </div>
//                 </div>
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.4 }}
//                 className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm"
//               >
//                 <p className="text-sm font-medium text-gray-500 mb-2">
//                   Join Link
//                 </p>
//                 <div className="flex items-center gap-2">
//                   <div className="flex-1 truncate">
//                     <a
//                       href={booking.response.JoinUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-blue-600 hover:underline text-sm"
//                     >
//                       {booking.response.JoinUrl}
//                     </a>
//                   </div>
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     onClick={() =>
//                       window.open(booking.response.JoinUrl, "_blank")
//                     }
//                   >
//                     Join Now
//                   </Button>
//                 </div>
//               </motion.div>
//             </CardContent>

//             <CardFooter className="relative z-10 flex flex-col gap-3 pt-0">
//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.5 }}
//               >
//                 <Button
//                   className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
//                   onClick={handleAddToCalendar}
//                 >
//                   <Calendar className="mr-2 h-4 w-4" />
//                   Add to Google Calendar
//                 </Button>
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.6 }}
//               >
//                 <Button
//                   variant="outline"
//                   className="w-full h-12 gap-2"
//                   onClick={() => router.push("/")}
//                 >
//                   <Home className="w-4 h-4" />
//                   Return to Homepage
//                 </Button>
//               </motion.div>
//             </CardFooter>
//           </Card>
//         </motion.div>
//       </motion.div>

//       <Toaster position="bottom-center" />
//     </div>
//   );
// }

// "use client";
// import { useEffect, useState, useRef } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
//   CardFooter,
// } from "@/components/ui/card";
// import {
//   Calendar,
//   Copy,
//   Home,
//   CheckCircle,
//   Zap,
//   Clock,
//   Download,
//   Mail,
//   Phone,
//   User,
// } from "lucide-react";
// import { toast, Toaster } from "react-hot-toast";
// import { motion } from "framer-motion";
// import {
//   format,
//   //  parse
// } from "date-fns";
// import axios from "axios";
// import { useReactToPrint } from "react-to-print";

// interface BookingData {
//   success: boolean;
//   message: string;
//   response: {
//     BookingNo: string;
//     JoinUrl: string;
//     StartTime: string;
//     MeetingId: number;
//     SessionTime: string;
//     SessionDate: string; // Assuming format is "YYYY-MM-DD"
//   };
// }

// interface UserDetails {
//   name: string;
//   email: string;
//   phone: string;
//   // gstin: string;
//   address: string;
//   // state: string;
// }

// interface InvoiceData {
//   companyName: string;
//   companyAddress: string;
//   companyCity: string;
//   companyState: string;
//   companyPhone: string;
//   companyGST: string;
//   billTo: UserDetails;
//   invoiceNumber: string;
//   invoiceDate: string;
//   items: {
//     id: number;
//     name: string;
//     hsn: string;
//     quantity: number;
//     price: number;
//     gstRate: number;
//     gstAmount: number;
//     amount: number;
//   }[];
//   totalAmount: number;
//   totalGST: number;
//   totalQuantity: number;
//   amountInWords: string;
//   sessionDate: string;
//   sessionTime: string;
// }

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0 },
// };

// export default function InvoicePage() {
//   const router = useRouter();
//   const [booking, setBooking] = useState<BookingData | null>(null);
//   const [invoice, setInvoice] = useState<InvoiceData | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const contentRef = useRef<HTMLDivElement>(null);
//   const params = useParams();
//   const id = params.id;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const bookingRes = await axios.post(
//           `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/confirmPayment`,
//           { BookingNo: id },
//           { headers: { "Content-Type": "application/json" } }
//         );
//         const bookingData = bookingRes.data;

//         if (bookingData.success) {
//           setBooking(bookingData);
//           // Set invoice data based on booking data
//           const totalAmount = 600;
//           const gstRate = 18;
//           const basePrice = totalAmount / (1 + gstRate / 100);
//           const gstAmount = totalAmount - basePrice;

//           const sampleInvoice: InvoiceData = {
//             companyName:
//               "TECRAKI TECHNOLOGY SOLUTIONS PVT LTD ( SAARTHI SANGHA )",
//             companyAddress:
//               "4th Floor,Sector 1, Vaishali, Uttar Pradesh 201010",
//             companyCity: "Vaishali, Ghaziabad",
//             companyState: "Uttar Pradesh",
//             companyPhone: "8448990696",
//             companyGST: "06BTCPD9859HJZG",
//             billTo: {
//               name: "Ravindra Kumar", // Placeholder
//               email: "ravindra@gmail.com", // Placeholder
//               phone: "9876543210", // Placeholder
//               // gstin: "09DMOPMF84LIZ7",
//               address: "GHAZIABAD",
//               // state: "09-Uttar Pradesh",
//             },
//             invoiceNumber: `SSBID${new Date().getFullYear()}${
//               new Date().getMonth() + 1
//             }${new Date().getDate()}${bookingData.response.MeetingId}`,
//             invoiceDate: format(new Date(), "dd-MM-yyyy"),
//             items: [
//               {
//                 id: 1,
//                 name: "Psychological Session",
//                 hsn: "998349",
//                 quantity: 1,
//                 price: basePrice,
//                 gstRate: gstRate,
//                 gstAmount: gstAmount,
//                 amount: totalAmount,
//               },
//             ],
//             totalAmount: totalAmount,
//             totalGST: gstAmount,
//             totalQuantity: 1,
//             amountInWords: "Six Hundred Rupees Only",
//             sessionDate: bookingData.response.SessionDate,
//             sessionTime: bookingData.response.SessionTime,
//           };
//           setInvoice(sampleInvoice);
//         } else {
//           toast.error(
//             bookingData.message || "Your payment is pending. Please try again."
//           );
//         }
//       } catch (error) {
//         toast.error("Something went wrong. Please try again.");
//         console.error(error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     if (id) {
//       fetchData();
//     }
//   }, [id]);

//   const handleCopyMeetingId = () => {
//     if (!booking) return;
//     navigator.clipboard.writeText(booking.response.MeetingId.toString());
//     toast.success("Meeting ID copied to clipboard!");
//   };

//   // const handleAddToCalendar = () => {
//   //   if (!booking) return;

//   //   const convertTo24Hour = (time12h: string) => {
//   //       const [time, modifier] = time12h.split(' ');
//   //       let [hours, minutes] = time.split(':');
//   //       if (hours === '12') {
//   //           hours = '00';
//   //       }
//   //       if (modifier.toUpperCase() === 'PM') {
//   //           hours = (parseInt(hours, 10) + 12).toString();
//   //       }
//   //       return `${hours.padStart(2, '0')}:${minutes}`;
//   //   };

//   //   const startTime = new Date(`${booking.response.SessionDate}T${convertTo24Hour(booking.response.SessionTime)}:00`);
//   //   const endTime = new Date(startTime.getTime() + 45 * 60 * 1000); // Assuming a 45-minute session

//   //   const formatDate = (date: Date) => date.toISOString().replace(/-|:|\.\d{3}/g, "");

//   //   const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Consultation+with+Saarthi+Sangha&dates=${formatDate(startTime)}/${formatDate(endTime)}&details=Join+Zoom+Meeting:+${encodeURIComponent(booking.response.JoinUrl)}&location=${encodeURIComponent(booking.response.JoinUrl)}`;

//   //   window.open(calendarUrl, "_blank");
//   // };

//   const handleAddToCalendar = () => {
//     if (!booking) return;

//     // Combine SessionDate and SessionTime into a single datetime string
//     const dateTimeString = `${booking.response.SessionDate}T${convertTo24Hour(
//       booking.response.SessionTime
//     )}:00`;

//     // Create Date objects
//     const startTime = new Date(dateTimeString);
//     const endTime = new Date(startTime.getTime() + 45 * 60 * 1000); // 30 minute duration

//     // Format for Google Calendar
//     const formatDate = (date: Date) =>
//       date.toISOString().replace(/-|:|\.\d{3}/g, "");

//     // Create calendar URL
//     const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Consultation+with+Saarthi+Sangha&dates=${formatDate(
//       startTime
//     )}/${formatDate(endTime)}&details=Join+Zoom+Meeting:+${encodeURIComponent(
//       booking.response.JoinUrl
//     )}&location=${encodeURIComponent(booking.response.JoinUrl)}`;

//     window.open(calendarUrl, "_blank");
//   };

//   // Helper function to convert "07:00 PM" to "19:00" format
//   function convertTo24Hour(time12h: string) {
//     const [time, modifier] = time12h.split(" ");
//     let hours = time.split(":")[0];
//     const minutes = time.split(":")[1];

//     if (hours === "12") {
//       hours = "00";
//     }

//     if (modifier === "PM") {
//       hours = String(parseInt(hours, 10) + 12);
//     }

//     return `${hours}:${minutes}`;
//   }

//   const handlePrint = useReactToPrint({
//     contentRef,
//     documentTitle: `Invoice-${invoice?.invoiceNumber || "Saarthi-Sangha"}`,
//     onAfterPrint: () => toast.success("Invoice downloaded successfully!"),
//   });

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//           className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
//         />
//       </div>
//     );
//   }

//   if (!booking || !invoice) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 text-center">
//         <motion.div
//           initial={{ scale: 0 }}
//           animate={{ scale: 1 }}
//           className="mb-6"
//         >
//           <Zap className="w-16 h-16 text-red-500" />
//         </motion.div>
//         <h2 className="text-2xl font-bold mb-4">No Data Found</h2>
//         <p className="text-gray-600 mb-6">
//           We couldn&apos;t find your details. Please start over.
//         </p>
//         <Button onClick={() => router.push("/")} className="gap-2">
//           <Home className="w-4 h-4" />
//           Return Home
//         </Button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 flex flex-col items-center">
//       <div className="w-full max-w-4xl mb-6 no-print">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="flex flex-col sm:flex-row justify-between items-center"
//         >
//           <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
//             Invoice & Booking Details
//           </h1>
//           <Button onClick={handlePrint} className="gap-2 w-full sm:w-auto">
//             <Download className="w-4 h-4" />
//             Download Invoice as PDF
//           </Button>
//         </motion.div>
//       </div>

//       <div className="w-full max-w-4xl">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5 }}
//         >
//           <div
//             ref={contentRef}
//             className="bg-white rounded-lg shadow-lg overflow-hidden"
//           >
//             <div className="p-6 md:p-8 border-b-2 border-gray-100">
//               <div className="flex flex-col md:flex-row justify-between">
//                 <div className="mb-6 md:mb-0">
//                   <h2 className="text-2xl font-bold text-gray-900">
//                     {invoice.companyName}
//                   </h2>
//                   <p className="text-gray-500 mt-2">{invoice.companyAddress}</p>
//                   <p className="text-gray-500">{invoice.companyCity}</p>
//                   <p className="text-gray-500">Phone: {invoice.companyPhone}</p>
//                   <p className="text-gray-500">GSTIN: {invoice.companyGST}</p>
//                 </div>
//                 <div className="text-left md:text-right">
//                   <h3 className="text-2xl font-semibold text-gray-800">
//                     Tax Invoice
//                   </h3>
//                   <p className="text-gray-600 mt-2">
//                     <strong>Invoice No:</strong> {invoice.invoiceNumber}
//                   </p>
//                   <p className="text-gray-600">
//                     <strong>Date:</strong> {invoice.invoiceDate}
//                   </p>
//                   <p className="text-gray-600">
//                     <strong>Session Date:</strong>{" "}
//                     {format(new Date(invoice.sessionDate), "dd MMM, yyyy")}
//                   </p>
//                   <p className="text-gray-600">
//                     <strong>Session Time:</strong> {invoice.sessionTime}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="p-6 md:p-8 border-b-2 border-gray-100">
//               <h4 className="font-semibold text-gray-700 mb-4 text-lg">
//                 Bill To:
//               </h4>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div className="flex items-center gap-3">
//                   <User className="w-5 h-5 text-gray-400" />
//                   <span className="text-gray-800 font-medium">
//                     {invoice.billTo.name}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Mail className="w-5 h-5 text-gray-400" />
//                   <span className="text-gray-800">{invoice.billTo.email}</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Phone className="w-5 h-5 text-gray-400" />
//                   <span className="text-gray-800">{invoice.billTo.phone}</span>
//                 </div>
//                 {/* <div className="flex items-center gap-3">
//                         <span className="font-bold w-16">Address: </span>
//                         <span className="text-gray-800"> {invoice.billTo.address}</span>
//                     </div> */}
//                 {/* <div className="flex items-center gap-3">
//                          <span className="font-bold w-12">GSTIN:</span>
//                         <span className="text-gray-800">{invoice.billTo.gstin}</span>
//                     </div> */}
//                 {/* <div className="flex items-center gap-3">
//                          <span className="font-bold w-12">State:</span>
//                         <span className="text-gray-800">{invoice.billTo.state}</span>
//                     </div> */}
//               </div>
//             </div>

//             <div className="p-6 md:p-8">
//               <div className="overflow-x-auto">
//                 <table className="min-w-full">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         #
//                       </th>
//                       <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Item
//                       </th>
//                       <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         HSN/SAC
//                       </th>
//                       <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Qty
//                       </th>
//                       <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Price
//                       </th>
//                       <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         GST ({invoice.items[0].gstRate}%)
//                       </th>
//                       <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Amount
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {invoice.items.map((item) => (
//                       <tr key={item.id}>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
//                           {item.id}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {item.name}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
//                           {item.hsn || "-"}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
//                           {item.quantity}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
//                           ₹{item.price.toFixed(2)}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
//                           ₹{item.gstAmount.toFixed(2)}
//                         </td>
//                         <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold text-right">
//                           ₹{item.amount.toFixed(2)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot>
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="px-4 py-4 text-right text-sm font-medium text-gray-800"
//                       >
//                         Total Amount
//                       </td>
//                       <td className="px-4 py-4 text-right text-sm font-bold text-gray-900">
//                         ₹{invoice.totalAmount.toFixed(2)}
//                       </td>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>

//               <div className="mt-8 p-4 bg-gray-50 rounded-lg">
//                 <p className="font-semibold text-gray-700">Amount in Words:</p>
//                 <p className="text-gray-800 capitalize">
//                   {invoice.amountInWords}
//                 </p>
//               </div>

//               <div className="mt-8">
//                 <p className="font-semibold text-gray-700">
//                   Terms and Conditions
//                 </p>
//                 <p className="text-sm text-gray-600 mt-1">
//                   Thank you for your business. Please contact us for any queries
//                   regarding this invoice.
//                 </p>
//               </div>
//             </div>

//             <div className="p-6 md:p-8 bg-gray-50 border-t-2 border-gray-100 mt-8">
//               <div className="flex justify-between items-center">
//                 <p className="text-sm text-gray-600">
//                   For: <strong>{invoice.companyName}</strong>
//                 </p>
//                 <p className="text-sm text-gray-600">Authorized Signatory</p>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {booking && (
//         <div className="w-full max-w-4xl mt-8 no-print">
//           <Card className="relative overflow-hidden border-0 shadow-xl">
//             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600" />
//             <CardHeader>
//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.1 }}
//                 className="flex flex-col items-center"
//               >
//                 <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
//                 <CardTitle className="text-center text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                   Booking Confirmed!
//                 </CardTitle>
//                 <p className="text-sm text-gray-500 mt-2">
//                   Your consultation is scheduled successfully.
//                 </p>
//               </motion.div>
//             </CardHeader>

//             <CardContent className="space-y-6">
//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.2 }}
//                 className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg"
//               >
//                 <div className="p-3 bg-blue-100 rounded-full">
//                   <Clock className="w-5 h-5 text-blue-600" />
//                 </div>
//                 <div>
//                   <p className="font-medium text-gray-700">Meeting Time</p>
//                   <p className="text-lg font-semibold">
//                     {format(
//                       new Date(
//                         `${booking.response.SessionDate} ${booking.response.SessionTime}`
//                       ),
//                       "dd MMMM, yyyy 'at' hh:mm a"
//                     )}
//                   </p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.3 }}
//                 className="grid grid-cols-1 md:grid-cols-2 gap-4"
//               >
//                 <div className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
//                   <p className="text-sm font-medium text-gray-500">
//                     Booking No.
//                   </p>
//                   <p className="text-lg font-bold">
//                     {booking.response.BookingNo}
//                   </p>
//                 </div>

//                 <div className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-500">
//                         Meeting ID
//                       </p>
//                       <p className="text-lg font-bold">
//                         {booking.response.MeetingId}
//                       </p>
//                     </div>
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       onClick={handleCopyMeetingId}
//                       className="hover:bg-blue-50"
//                     >
//                       <Copy className="w-4 h-4 text-blue-600" />
//                     </Button>
//                   </div>
//                 </div>
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.4 }}
//                 className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm"
//               >
//                 <p className="text-sm font-medium text-gray-500 mb-2">
//                   Join Link
//                 </p>
//                 <div className="flex items-center gap-2">
//                   <div className="flex-1 truncate">
//                     <a
//                       href={booking.response.JoinUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-blue-600 hover:underline text-sm"
//                     >
//                       {booking.response.JoinUrl}
//                     </a>
//                   </div>
//                   <Button
//                     size="sm"
//                     onClick={() =>
//                       window.open(booking.response.JoinUrl, "_blank")
//                     }
//                   >
//                     Join Now
//                   </Button>
//                 </div>
//               </motion.div>
//             </CardContent>

//             <CardFooter className="flex flex-col sm:flex-row gap-3 pt-4">
//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.5 }}
//                 className="w-full"
//               >
//                 <Button
//                   className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
//                   onClick={handleAddToCalendar}
//                 >
//                   <Calendar className="mr-2 h-4 w-4" />
//                   Add to Google Calendar
//                 </Button>
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ delay: 0.6 }}
//                 className="w-full"
//               >
//                 <Button
//                   variant="outline"
//                   className="w-full h-12 gap-2"
//                   onClick={() => router.push("/")}
//                 >
//                   <Home className="w-4 h-4" />
//                   Return to Homepage
//                 </Button>
//               </motion.div>
//             </CardFooter>
//           </Card>
//         </div>
//       )}
//       <Toaster position="bottom-center" />
//     </div>
//   );
// }


"use client";
import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Calendar,
  Copy,
  Home,
  CheckCircle,
  Zap,
  Clock,
  Download,
  Mail,
  Phone,
  User,
  CreditCard,
  BadgeCheck,
} from "lucide-react";
import { toast, Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { format } from "date-fns";
import axios from "axios";
import { useReactToPrint } from "react-to-print";

interface PaymentResponse {
  success: boolean;
  message: string;
  response: {
    BookingNo: string;
    JoinUrl: string;
    SessionDate: string;
    SessionTime: string;
    MeetingId: string | null;
    PaymentResponse: string;
    PaymentStatus: string;
    PaymentDateTime: string;
    PatientName: string;
    PatientEmail: string;
    PatientMobile: string;
  };
}

interface PaymentDetails {
  orderId: string;
  state: string;
  amount: number;
  payableAmount: number;
  feeAmount: number;
  expireAt: number;
  paymentDetails: {
    transactionId: string;
    paymentMode: string;
    timestamp: number;
    amount: number;
    payableAmount: number;
    feeAmount: number;
    state: string;
    instrument: {
      type: string;
      maskedAccountNumber: string;
      ifsc: string;
      accountType: string;
    };
    rail: {
      type: string;
      utr: string;
      upiTransactionId: string;
    };
    // splitInstruments: any[];
  }[];
}

interface InvoiceData {
  companyName: string;
  companyAddress: string;
  companyCity: string;
  companyState: string;
  companyPhone: string;
  companyGST: string;
  billTo: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  invoiceNumber: string;
  invoiceDate: string;
  items: {
    id: number;
    name: string;
    hsn: string;
    quantity: number;
    price: number;
    gstRate: number;
    gstAmount: number;
    amount: number;
  }[];
  totalAmount: number;
  totalGST: number;
  totalQuantity: number;
  amountInWords: string;
  sessionDate: string;
  sessionTime: string;
  paymentDetails: PaymentDetails;
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function PaymentConfirmationPage() {
  const router = useRouter();
  const [payment, setPayment] = useState<PaymentResponse | null>(null);
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const id = params.id;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const paymentRes = await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/SessionBooking/confirmPayment`,
          { BookingNo: id },
          { headers: { "Content-Type": "application/json" } }
        );
        const paymentData = paymentRes.data;

        if (paymentData.success) {
          setPayment(paymentData);
          
          // Parse payment response
          const paymentResponse: PaymentDetails = JSON.parse(paymentData?.response?.PaymentResponse);
          
          // Calculate invoice values
          const totalAmount = paymentResponse.amount / 100; // Convert from paise to rupees
          const gstRate = 18;
          // const basePrice = totalAmount / (1 + gstRate / 100);
          // const gstAmount = totalAmount - basePrice;
          const gstAmount = Number(((gstRate * totalAmount) / 100).toFixed(2));
          const basePrice = Number((totalAmount - gstAmount).toFixed(2));

          const invoiceData: InvoiceData = {
            companyName: "TECRAKI TECHNOLOGY SOLUTIONS PVT LTD (SAARTHI SANGHA)",
            companyAddress: "4th Floor, Rishab Cloud 9 Tower, Sector 1, Vaishali",
            companyCity: "Vaishali, Ghaziabad",
            companyState: "Uttar Pradesh",
            companyPhone: "8448990696",
            companyGST: "09AAKCT6304P1ZP",
            billTo: {
              name: paymentData.response.PatientName,
              email: paymentData.response.PatientEmail,
              phone: paymentData.response.PatientMobile,
              address: "N/A",
            },
            invoiceNumber: paymentData.response.BookingNo,
            invoiceDate: format(new Date(paymentData.response.PaymentDateTime), "dd-MM-yyyy"),
            items: [
              {
                id: 1,
                name: "Psychological Session",
                hsn: "999352",
                quantity: 1,
                price: basePrice,
                gstRate: gstRate,
                gstAmount: gstAmount,
                amount: totalAmount,
              },
            ],
            totalAmount: totalAmount,
            totalGST: gstAmount,
            totalQuantity: 1,
            amountInWords: `${totalAmount.toFixed(2)} Rupees Only`,
            sessionDate: paymentData.response.SessionDate,
            sessionTime: paymentData.response.SessionTime,
            paymentDetails: paymentResponse,
          };
          setInvoice(invoiceData);
        } else {
          toast.error(
            paymentData.message || "Your payment is pending. Please try again."
          );
        }
      } catch (error) {
        toast.error("Something went wrong. Please try again.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  const handleCopyMeetingId = () => {
    if (!payment) return;
    navigator.clipboard.writeText(payment.response.BookingNo);
    toast.success("Booking ID copied to clipboard!");
  };

  const handleAddToCalendar = () => {
    if (!payment) return;

    const convertTo24Hour = (time12h: string) => {
      const [time, modifier] = time12h.split(" ");
      // let [hours, minutes] = time.split(":");
      const timeParts = time.split(":");
      let hours = timeParts[0];       // 'hours' must be 'let' as it can be reassigned.
      const minutes = timeParts[1];   // 'minutes' can be 'const' as it is never reassigned.
      if (hours === "12") {
        hours = "00";
      }
      if (modifier.toUpperCase() === "PM") {
        hours = (parseInt(hours, 10) + 12).toString();
      }
      return `${hours.padStart(2, '0')}:${minutes}`;
    };

    const startTime = new Date(`${payment.response.SessionDate}T${convertTo24Hour(payment.response.SessionTime)}:00`);
    const endTime = new Date(startTime.getTime() + 45 * 60 * 1000); // 45 minute session

    const formatDate = (date: Date) => date.toISOString().replace(/-|:|\.\d{3}/g, "");

    const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Consultation+with+Saarthi+Sangha&dates=${formatDate(startTime)}/${formatDate(endTime)}&details=Join+Zoom+Meeting:+${encodeURIComponent(payment.response.JoinUrl)}&location=${encodeURIComponent(payment.response.JoinUrl)}`;

    window.open(calendarUrl, "_blank");
  };

  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle: `Invoice-${invoice?.invoiceNumber || "Saarthi-Sangha"}`,
    onAfterPrint: () => toast.success("Invoice downloaded successfully!"),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!payment || !invoice) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mb-6"
        >
          <Zap className="w-16 h-16 text-red-500" />
        </motion.div>
        <h2 className="text-2xl font-bold mb-4">No Data Found</h2>
        <p className="text-gray-600 mb-6">
          We couldn&apos;t find your payment details. Please start over.
        </p>
        <Button onClick={() => router.push("/")} className="gap-2">
          <Home className="w-4 h-4" />
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 flex flex-col items-center">
      <div className="w-full max-w-4xl mb-6 no-print">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-center"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
            Payment Confirmation
          </h1>
          <Button onClick={handlePrint} className="gap-2 w-full sm:w-auto">
            <Download className="w-4 h-4" />
            Download Invoice as PDF
          </Button>
        </motion.div>
      </div>

      <div className="w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div
            ref={contentRef}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >
            {/* Invoice Header */}
            <div className="p-6 md:p-8 border-b-2 border-gray-100">
              <div className="flex flex-col md:flex-row justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {invoice.companyName}
                  </h2>
                  <p className="text-gray-500 mt-2">{invoice.companyAddress}</p>
                  <p className="text-gray-500">{invoice.companyCity}</p>
                  <p className="text-gray-500">Phone: {invoice.companyPhone}</p>
                  <p className="text-gray-500">GSTIN: {invoice.companyGST}</p>
                </div>
                <div className="text-left md:text-right">
                  <h3 className="text-2xl font-semibold text-gray-800">
                    Tax Invoice
                  </h3>
                  <p className="text-gray-600 mt-2">
                    <strong>Invoice No:</strong> {invoice.invoiceNumber}
                  </p>
                  <p className="text-gray-600">
                    <strong>Date:</strong> {invoice.invoiceDate}
                  </p>
                  <p className="text-gray-600">
                    <strong>Session Date:</strong>{" "}
                    {invoice.sessionDate}
                  </p>
                  <p className="text-gray-600">
                    <strong>Session Time:</strong> {invoice.sessionTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Bill To Section */}
            <div className="p-6 md:p-8 border-b-2 border-gray-100">
              <h4 className="font-semibold text-gray-700 mb-4 text-lg">
                Bill To:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-800 font-medium">
                    {invoice.billTo.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-800">{invoice.billTo.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-800">{invoice.billTo.phone}</span>
                </div>
              </div>
            </div>

            {/* Payment Details Section */}
            <div className="p-6 md:p-8 border-b-2 border-gray-100">
              <h4 className="font-semibold text-gray-700 mb-4 text-lg">
                Payment Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-medium">{invoice.paymentDetails.orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Payment Status</p>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-green-500" />
                    <p className="font-medium text-green-600">{invoice.paymentDetails.state}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Payment Method</p>
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-blue-500" />
                    <p className="font-medium">{invoice.paymentDetails.paymentDetails[0].paymentMode}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Transaction ID</p>
                  <p className="font-medium">{invoice.paymentDetails.paymentDetails[0].transactionId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Payment Date</p>
                  <p className="font-medium">
                    {format(new Date(invoice.paymentDetails.paymentDetails[0].timestamp), "dd MMM yyyy, hh:mm a")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">UTR Number</p>
                  <p className="font-medium">{invoice.paymentDetails.paymentDetails[0].rail.utr}</p>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="p-6 md:p-8">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        #
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Item
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        HSN/SAC
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Qty
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        GST ({invoice.items[0].gstRate}%)
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {invoice.items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                          {item.id}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {item.name}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                          {item.hsn || "-"}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                          {item.quantity}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                          ₹{item.price.toFixed(2)}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                          ₹{item.gstAmount.toFixed(2)}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold text-right">
                          ₹{item.amount.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-4 text-right text-sm font-medium text-gray-800"
                      >
                        Total Amount
                      </td>
                      <td className="px-4 py-4 text-right text-sm font-bold text-gray-900">
                        ₹{invoice.totalAmount.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-700">Amount in Words:</p>
                <p className="text-gray-800 capitalize">
                  {invoice.amountInWords}
                </p>
              </div>

              <div className="mt-8">
                <p className="font-semibold text-gray-700">
                  Terms and Conditions
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Thank you for your business. Please contact us for any queries
                  regarding this invoice.
                </p>
              </div>
            </div>

            <div className="p-6 md:p-8 bg-gray-50 border-t-2 border-gray-100 mt-8">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  For: <strong>{invoice.companyName}</strong>
                </p>
                <p className="text-sm text-gray-600">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking Confirmation Card */}
      <div className="w-full max-w-4xl mt-8 no-print">
        <Card className="relative overflow-hidden border-0 shadow-xl">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600" />
          <CardHeader>
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <CardTitle className="text-center text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Booking Confirmed!
              </CardTitle>
              <p className="text-sm text-gray-500 mt-2">
                Your consultation is scheduled successfully.
              </p>
            </motion.div>
          </CardHeader>

          <CardContent className="space-y-6">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg"
            >
              <div className="p-3 bg-blue-100 rounded-full">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-gray-700">Meeting Time</p>
                <p className="text-lg font-semibold">
                  {
                  // format(
                    // new Date(
                      `${payment.response.SessionDate} ${payment.response.SessionTime}`
                  //   ),
                  //   "dd MMMM, yyyy 'at' hh:mm a"
                  // )
                  }
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                  Booking No.
                </p>
                <p className="text-lg font-bold">
                  {payment.response.BookingNo}
                </p>
              </div>

              <div className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Meeting ID
                    </p>
                    <p className="text-lg font-bold">
                      {payment.response.MeetingId || "N/A"}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCopyMeetingId}
                    className="hover:bg-blue-50"
                  >
                    <Copy className="w-4 h-4 text-blue-600" />
                  </Button>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="p-4 bg-white rounded-lg border border-gray-100 shadow-sm"
            >
              <p className="text-sm font-medium text-gray-500 mb-2">
                Join Link
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 truncate">
                  <a
                    href={payment.response.JoinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    {payment.response.JoinUrl}
                  </a>
                </div>
                <Button
                  size="sm"
                  onClick={() =>
                    window.open(payment.response.JoinUrl, "_blank")
                  }
                >
                  Join Now
                </Button>
              </div>
            </motion.div>
          </CardContent>

          <CardFooter className="flex flex-col sm:flex-row gap-3 pt-4">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5 }}
              className="w-full"
            >
              <Button
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                onClick={handleAddToCalendar}
              >
                <Calendar className="mr-2 h-4 w-4" />
                Add to Google Calendar
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.6 }}
              className="w-full"
            >
              <Button
                variant="outline"
                className="w-full h-12 gap-2"
                onClick={() => router.push("/")}
              >
                <Home className="w-4 h-4" />
                Return to Homepage
              </Button>
            </motion.div>
          </CardFooter>
        </Card>
      </div>
      <Toaster position="bottom-center" />
    </div>
  );
}