
'use client';

// import { useState, useEffect } from 'react';
// import { useParams } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';
// import { format } from 'date-fns';

// // Mock Data
// // import { getBookingDetails, BookingDetails } from '@/lib/mockSessionData';

// // UI Components
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { 
//   User, Calendar, Clock, Video, FileText, History, Edit, Save, 
//   ChevronDown, ChevronUp, StickyNote, ClipboardList, HeartPulse, ClipboardCheck
// } from 'lucide-react';

// export default function SessionNotesPage() {
//   const params = useParams();
//   const bookingId = params.bookingId as string;
  
//   const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
//   const [notes, setNotes] = useState({ 
//     symptoms: '', 
//     diagnosis: '', 
//     recommendations: '',
//     mentorNotes: ''
//   });
//   const [activeTab, setActiveTab] = useState('current-session');
//   const [expandedSection, setExpandedSection] = useState<string | null>("symptoms");

//   useEffect(() => {
//     // Simulate API fetch
//     const data = getBookingDetails(bookingId);
//     setBookingDetails(data);
//     setNotes(prev => ({ 
//       ...prev, 
//       symptoms: data.symptoms,
//       mentorNotes: data.mentorNotes || '' 
//     }));
//   }, [bookingId]);

//   const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const { id, value } = e.target;
//     setNotes(prev => ({ ...prev, [id]: value }));
//   };

//   const handleSaveNotes = () => {
//     // In a real app, this would be an API call
//     console.log("Saving notes:", notes);
//     // Show save confirmation
//     setSaveStatus('success');
//     setTimeout(() => setSaveStatus(null), 3000);
//   };

//   const toggleSection = (section: string) => {
//     setExpandedSection(expandedSection === section ? null : section);
//   };

//   const [saveStatus, setSaveStatus] = useState<'success' | 'error' | null>(null);

//   if (!bookingDetails) {
//     return (
//       <div className="flex h-screen items-center justify-center">
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="flex flex-col items-center gap-4"
//         >
//           <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
//           <p className="text-muted-foreground">Loading session details...</p>
//         </motion.div>
//       </div>
//     );
//   }

//   const { patient, sessionDate, sessionTime, zoomLink, description, sessionHistory, symptoms } = bookingDetails;

//   return (
//     <div className="container mx-auto max-w-7xl py-4 sm:py-8 px-4 sm:px-6">
//       {/* ====== Patient Profile Header ====== */}
//       <motion.div 
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3 }}
//         className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4"
//       >
//         <div className="flex items-center gap-4">
//           <Avatar className="h-14 w-14 sm:h-16 sm:w-16 border-2 border-primary">
//             <AvatarImage src={patient.avatarUrl} alt={patient.name} />
//             <AvatarFallback className="bg-primary text-primary-foreground font-medium">
//             {patient.name.split(' ').map(n => n[0]).join('')}
//             </AvatarFallback>
//           </Avatar>
//           <div>
//             <h1 className="text-2xl sm:text-3xl font-bold">Dr. Sandeep Verma </h1>
//             <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 text-sm">
//               <p className="text-muted-foreground flex items-center gap-1">
//                 <User className="h-4 w-4" /> sandeep@gmail.com
//               </p>
//               <p className="text-muted-foreground flex items-center gap-1">
//                 <ClipboardList className="h-4 w-4" /> ID: {bookingId.slice(0, 8)}
//               </p>
//             </div>
//           </div>
//         </div>
        
//         <Card className="w-full sm:w-auto">
//           <CardContent className="p-3 sm:p-4">
//             <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-sm">
//               <div className="flex items-center gap-2 text-primary">
//                 <Calendar size={16} className="text-primary" /> 
//                 <strong>Date:</strong> {format(sessionDate, 'PPP')}
//               </div>
//               <div className="flex items-center gap-2 text-primary">
//                 <Clock size={16} className="text-primary" /> 
//                 <strong>Time:</strong> {sessionTime}
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </motion.div>
//       <hr className='mb-3'/>

//       {/* Save Status Indicator */}
//       <AnimatePresence>
//         {saveStatus && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             className={`mb-4 p-3 rounded-md ${
//               saveStatus === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//             }`}
//           >
//             {saveStatus === 'success' ? 'Notes saved successfully!' : 'Failed to save notes'}
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Mobile Tabs */}
//       <div className="lg:hidden mb-6">
//         <Tabs 
//           value={activeTab} 
//           onValueChange={setActiveTab}
//           className="w-full"
//         >
//           <TabsList className="grid w-full grid-cols-2">
//             <TabsTrigger value="current-session">
//               <Edit className="mr-2 h-4 w-4"/> Notes
//             </TabsTrigger>
//             <TabsTrigger value="history">
//               <History className="mr-2 h-4 w-4"/> History
//             </TabsTrigger>
//           </TabsList>
//         </Tabs>
//       </div>

//       {/* Main Layout */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* ====== Left Column (Always visible on desktop, conditionally on mobile) ====== */}
//         {/* {(activeTab === 'current-session' || !activeTab) && ( */}
//           <div className="lg:col-span-1 space-y-6">
//             {/* Join Session Card */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.1 }}
//             >
//               <Card className="hover:shadow-md transition-shadow">
//                 <CardHeader className="pb-3">
//                   <CardTitle className="flex items-center gap-2">
//                     <Video className="text-primary" /> Session Link
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <Button asChild className="w-full h-12 text-lg bg-primary hover:bg-primary/90">
//                     <a href={zoomLink} target="_blank" rel="noopener noreferrer">
//                       <Video className="mr-2 h-5 w-5"/> Join Now
//                     </a>
//                   </Button>
//                   <div className="mt-3 text-sm text-muted-foreground">
//                     Meeting ID: {zoomLink.split('/').pop()}
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>

//             {/* Patient Info Card */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.2 }}
//             >
//               <Card className="hover:shadow-md transition-shadow">
//                 <CardHeader className="pb-3">
//                   <CardTitle className="flex items-center gap-2">
//                     <User className="text-primary" /> Patient Information
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <div>
//                     <Label className="font-medium flex items-center gap-2">
//                       <HeartPulse className="h-4 w-4" /> Symptoms
//                     </Label>
//                     <div className="flex flex-wrap gap-2 mt-2">
//                       {symptoms.split(',').map((s, i) => (
//                         <Badge key={i} variant="outline" className="text-sm">
//                           {s.trim()}
//                         </Badge>
//                       ))}
//                     </div>
//                   </div>
//                   <div>
//                     <Label className="font-medium flex items-center gap-2">
//                       <StickyNote className="h-4 w-4" /> Initial Description
//                     </Label>
//                     <p className="text-muted-foreground text-sm mt-2 p-2 bg-muted/50 rounded">
//                       {description}
//                     </p>
//                   </div>
//                   <div>
//                     <Label className="font-medium flex items-center gap-2">
//                       <ClipboardCheck className="h-4 w-4" /> Contact
//                     </Label>
//                     <div className="mt-2 space-y-1 text-sm">
//                       <p className="flex items-center gap-2">
//                         <span className="text-muted-foreground">Email:</span> 
//                         <a href={`mailto:${patient.email}`} className="text-primary hover:underline">
//                           {patient.email}
//                         </a>
//                       </p>
//                       <p className="flex items-center gap-2">
//                         <span className="text-muted-foreground">Phone:</span> 
//                         <a href={`tel:${patient.phone}`} className="text-primary hover:underline">
//                           {patient.phone}
//                         </a>
//                       </p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </div>
//         {/* // )} */}

//         {/* ====== Center & Right Column ====== */}
//         <div className="lg:col-span-2">
//           {/* Desktop Tabs (hidden on mobile) */}
//           <div className="hidden lg:block mb-6">
//             <Tabs 
//               value={activeTab} 
//               onValueChange={setActiveTab}
//               className="w-full"
//             >
//               <TabsList className="grid w-full grid-cols-2">
//                 <TabsTrigger value="current-session">
//                   <Edit className="mr-2 h-4 w-4"/> Session Notes
//                 </TabsTrigger>
//                 <TabsTrigger value="history">
//                   <History className="mr-2 h-4 w-4"/> Session History
//                 </TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </div>

//           {/* Current Session Tab */}
//           {(activeTab === 'current-session' || !activeTab) && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3 }}
//               className="space-y-6"
//             >
//               {/* Clinical Notes Card */}
//               <Card className="hover:shadow-md transition-shadow">
//                 <CardHeader className="pb-3">
//                   <div className="flex items-center justify-between">
//                     <CardTitle className="flex items-center gap-2">
//                       <FileText className="text-primary" /> Clinical Notes
//                     </CardTitle>
//                     <Button onClick={handleSaveNotes} size="sm">
//                       <Save className="mr-2 h-4 w-4"/> Save
//                     </Button>
//                   </div>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   {/* Expandable Symptoms Section */}
//                   <div className="space-y-2">
//                     <div 
//                       className="flex items-center justify-between cursor-pointer p-2 -mx-2 rounded hover:bg-muted/50"
//                       onClick={() => toggleSection('symptoms')}
//                     >
//                       <Label htmlFor="symptoms" className="text-base font-semibold flex items-center gap-2">
//                         <HeartPulse className="h-5 w-5 text-primary" /> Symptoms
//                       </Label>
//                       {expandedSection === 'symptoms' ? (
//                         <ChevronUp className="h-5 w-5 text-muted-foreground" />
//                       ) : (
//                         <ChevronDown className="h-5 w-5 text-muted-foreground" />
//                       )}
//                     </div>
//                     <AnimatePresence>
//                       {expandedSection === 'symptoms' && (
//                         <motion.div
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: 'auto', opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: 0.2 }}
//                           className="overflow-hidden"
//                         >
//                           <Textarea 
//                             id="symptoms" 
//                             value={notes.symptoms} 
//                             onChange={handleNoteChange} 
//                             placeholder="Observed symptoms during the session..." 
//                             className="min-h-[120px]" 
//                           />
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Expandable Diagnosis Section */}
//                   <div className="space-y-2">
//                     <div 
//                       className="flex items-center justify-between cursor-pointer p-2 -mx-2 rounded hover:bg-muted/50"
//                       onClick={() => toggleSection('diagnosis')}
//                     >
//                       <Label htmlFor="diagnosis" className="text-base font-semibold flex items-center gap-2">
//                         <ClipboardCheck className="h-5 w-5 text-primary" /> Diagnosis
//                       </Label>
//                       {expandedSection === 'diagnosis' ? (
//                         <ChevronUp className="h-5 w-5 text-muted-foreground" />
//                       ) : (
//                         <ChevronDown className="h-5 w-5 text-muted-foreground" />
//                       )}
//                     </div>
//                     <AnimatePresence>
//                       {expandedSection === 'diagnosis' && (
//                         <motion.div
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: 'auto', opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: 0.2 }}
//                           className="overflow-hidden"
//                         >
//                           <Textarea 
//                             id="diagnosis" 
//                             value={notes.diagnosis} 
//                             onChange={handleNoteChange} 
//                             placeholder="Provisional or confirmed diagnosis..." 
//                             className="min-h-[120px]" 
//                           />
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Expandable Recommendations Section */}
//                   <div className="space-y-2">
//                     <div 
//                       className="flex items-center justify-between cursor-pointer p-2 -mx-2 rounded hover:bg-muted/50"
//                       onClick={() => toggleSection('recommendations')}
//                     >
//                       <Label htmlFor="recommendations" className="text-base font-semibold flex items-center gap-2">
//                         <StickyNote className="h-5 w-5 text-primary" /> Recommendations
//                       </Label>
//                       {expandedSection === 'recommendations' ? (
//                         <ChevronUp className="h-5 w-5 text-muted-foreground" />
//                       ) : (
//                         <ChevronDown className="h-5 w-5 text-muted-foreground" />
//                       )}
//                     </div>
//                     <AnimatePresence>
//                       {expandedSection === 'recommendations' && (
//                         <motion.div
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: 'auto', opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: 0.2 }}
//                           className="overflow-hidden"
//                         >
//                           <Textarea 
//                             id="recommendations" 
//                             value={notes.recommendations} 
//                             onChange={handleNoteChange} 
//                             placeholder="Action plan, medication, next steps..." 
//                             className="min-h-[120px]" 
//                           />
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Mentor Notes Section */}
//                   <div className="space-y-2 pt-4 border-t">
//                     <Label htmlFor="mentorNotes" className="text-base font-semibold flex items-center gap-2">
//                       <StickyNote className="h-5 w-5 text-primary" /> Mentor Private Notes
//                     </Label>
//                     <p className="text-sm text-muted-foreground mb-2">
//                       These notes are only visible to you and won&apos;t be shared with the patient.
//                     </p>
//                     <Textarea 
//                       id="mentorNotes" 
//                       value={notes.mentorNotes} 
//                       onChange={handleNoteChange} 
//                       placeholder="Your private observations, follow-up items, etc..." 
//                       className="min-h-[150px]" 
//                     />
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           )}

//           {/* Session History Tab */}
//           {activeTab === 'history' && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <Card className="hover:shadow-md transition-shadow ">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <History className="text-primary" /> Session History
//                   </CardTitle>
//                   <CardDescription>
//                     Previous session notes for this patient
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   {sessionHistory.length > 0 ? (
//                     sessionHistory.map((note, index) => (
//                       <motion.div 
//                         key={note.id}
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: index * 0.1 }}
//                         className="border-b pb-4 last:border-b-0"
//                       >
//                         <div className="flex items-center justify-between mb-3">
//                           <p className="font-bold text-primary">
//                             {format(note.sessionDate, 'PPP')}
//                           </p>
//                           <Badge variant="outline">
//                             {format(note.sessionDate, 'p')}
//                           </Badge>
//                         </div>
//                         <div className="space-y-3 text-sm">
//                           <div>
//                             <Label className="font-medium flex items-center gap-2 text-muted-foreground">
//                               <HeartPulse className="h-4 w-4" /> Symptoms
//                             </Label>
//                             <p className="mt-1 pl-6">{note.symptoms}</p>
//                           </div>
//                           <div>
//                             <Label className="font-medium flex items-center gap-2 text-muted-foreground">
//                               <ClipboardCheck className="h-4 w-4" /> Diagnosis
//                             </Label>
//                             <p className="mt-1 pl-6">{note.diagnosis}</p>
//                           </div>
//                           <div>
//                             <Label className="font-medium flex items-center gap-2 text-muted-foreground">
//                               <StickyNote className="h-4 w-4" /> Recommendations
//                             </Label>
//                             <p className="mt-1 pl-6">{note.recommendations}</p>
//                           </div>
//                         </div>
//                       </motion.div>
//                     ))
//                   ) : (
//                     <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
//                       <FileText className="h-10 w-10 mb-2" />
//                       <p>No past session notes found</p>
//                     </div>
//                   )}
//                 </CardContent>
//               </Card>
//             </motion.div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
import React from 'react'

const Page = () => {
  return (
    <div>Page Commented</div>
  )
}

export default Page