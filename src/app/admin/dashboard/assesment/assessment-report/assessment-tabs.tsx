// // 'use client';

// // import { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import {
// //   BarChart3,
// //   Brain,
// //   ClipboardList,
// //   Activity,
// //   ChartArea
// // } from 'lucide-react';
// // import Gd7Tab from './gd7-tab';
// // import Phq9Tab from './phq9-tab';
// // import MsqTab from './msq-tab';
// // import PssTab from './pss-tab';
// // // import { Summary } from './Summary-tabs';

// // interface AssessmentTabsProps {
// //   companyId: string;
// // }

// // const tabs = [

// //   {
// //     id: 'gd7',
// //     label: 'GAD7',
// //     icon: BarChart3,
// //     component: Gd7Tab,
// //   },
// //   {
// //     id: 'phq9',
// //     label: 'PHQ9',
// //     icon: Brain,
// //     component: Phq9Tab,
// //   },
// //   {
// //     id: 'msq',
// //     label: 'MSQ',
// //     icon: ClipboardList,
// //     component: MsqTab,
// //   },
// //   {
// //     id: 'pss',
// //     label: 'PSS',
// //     icon: Activity,
// //     component: PssTab,
// //   },
// //   //   {
// //   //   id: 'summary',
// //   //   label: 'Summary',
// //   //   icon: ChartArea,
// //   //   component: Summary,
// //   // },
// // ];

// // export function AssessmentTabs({ companyId }: AssessmentTabsProps) {
// //   const [activeTab, setActiveTab] = useState('gd7');

// //   const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

// //   return (
// //     <div className="w-full max-w-7xl mx-auto">
// //       {/* Tab Navigation */}
// //       <div className="border-b">
// //         <nav className="flex space-x-8">
// //           {tabs.map((tab) => {
// //             const Icon = tab.icon;
// //             const isActive = activeTab === tab.id;

// //             return (
// //               <button
// //                 key={tab.id}
// //                 onClick={() => setActiveTab(tab.id)}
// //                 className={`
// //                   relative py-4 px-6 font-medium text-sm flex items-center space-x-2
// //                   transition-colors duration-200
// //                   ${isActive
// //                     ? 'text-blue-600'
// //                     : 'text-gray-500 hover:text-gray-700'
// //                   }
// //                 `}
// //               >
// //                 <Icon size={18} />
// //                 <span>{tab.label}</span>

// //                 {isActive && (
// //                   <motion.div
// //                     layoutId="activeTab"
// //                     className="absolute bottom-0 left-0 right-0 h-0.5 "
// //                     initial={false}
// //                     transition={{
// //                       type: "spring",
// //                       stiffness: 500,
// //                       damping: 35,
// //                     }}
// //                   />
// //                 )}
// //               </button>
// //             );
// //           })}
// //         </nav>
// //       </div>

// //       {/* Tab Content */}
// //       <motion.div
// //         key={activeTab}
// //         initial={{ opacity: 0, y: 10 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         exit={{ opacity: 0, y: 10 }}
// //         transition={{ duration: 0.2 }}
// //         className="mt-6"
// //       >
// //         {ActiveComponent && (
// //           <ActiveComponent
// //             companyId={companyId}

// //           />
// //         )}
// //       </motion.div>
// //     </div>
// //   );
// // }
// // "use client";

// // import { useState, useRef } from "react";
// // import { motion } from "framer-motion";
// // import {
// //   BarChart3,
// //   Brain,
// //   ClipboardList,
// //   Activity,
// //   Download,
// //   Loader2,
// // } from "lucide-react";
// // import { Button } from "@/components/ui/button";
// // import { Card, CardContent } from "@/components/ui/card";
// // import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // import Gd7Tab from "./gd7-tab";
// // import Phq9Tab from "./phq9-tab";
// // import MsqTab from "./msq-tab";
// // import PssTab from "./pss-tab";
// // import StatsCards from "../corporate-assesment/StatsCards";

// // interface AssessmentTabsProps {
// //   companyId: string;
// // }

// // const tabs = [
// //   {
// //     id: "gd7",
// //     label: "GAD-7",
// //     description: "Anxiety",
// //     icon: BarChart3,
// //     component: Gd7Tab,
// //     colorClass: "text-blue-600 dark:text-blue-400",
// //   },
// //   {
// //     id: "phq9",
// //     label: "PHQ-9",
// //     description: "Depression",
// //     icon: Brain,
// //     component: Phq9Tab,
// //     colorClass: "text-purple-600 dark:text-purple-400",
// //   },
// //   {
// //     id: "msq",
// //     label: "MSQ",
// //     description: "Satisfaction",
// //     icon: ClipboardList,
// //     component: MsqTab,
// //     colorClass: "text-green-600 dark:text-green-400",
// //   },
// //   {
// //     id: "pss",
// //     label: "PSS",
// //     description: "Stress",
// //     icon: Activity,
// //     component: PssTab,
// //     colorClass: "text-orange-600 dark:text-orange-400",
// //   },
// // ];

// // export function AssessmentTabs({ companyId }: AssessmentTabsProps) {
// //   const [activeTab, setActiveTab] = useState("gd7");
// //   const [downloading, setDownloading] = useState(false);
// //   const printableRef = useRef<HTMLDivElement>(null);

// //   const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;
// //   const activeTabData = tabs.find((tab) => tab.id === activeTab);

// //   const downloadPDF = async () => {
// //     if (!printableRef.current) return;

// //     setDownloading(true);

// //     try {
// //       const html2pdf = (await import("html2pdf.js")).default;

// //       const element = printableRef.current;
// //       const timestamp = new Date().toISOString().split("T")[0];
// //       const fileName = `${activeTabData?.label}_Assessment_Report_${companyId}_${timestamp}.pdf`;

// //       // Create a clean clone for PDF generation
// //       const clonedElement = element.cloneNode(true) as HTMLElement;

// //       // Remove non-printable elements
// //       const noPrintElements = clonedElement.querySelectorAll('.no-print');
// //       noPrintElements.forEach(el => el.remove());

// //       // Apply PDF-safe styles to override unsupported CSS
// //       const styleElement = document.createElement('style');
// //       styleElement.textContent = `
// //         /* Override unsupported oklch colors with hex equivalents */
// //         * {
// //           color: #000000 !important;
// //           background-color: #ffffff !important;
// //           border-color: #e5e7eb !important;
// //         }

// //         /* Preserve card backgrounds with safe colors */
// //         .bg-card, [class*="bg-"] {
// //           background-color: #f8fafc !important;
// //           -webkit-print-color-adjust: exact !important;
// //           print-color-adjust: exact !important;
// //         }

// //         /* Ensure text colors are PDF-safe */
// //         .text-primary { color: #000000 !important; }
// //         .text-muted-foreground { color: #6b7280 !important; }
// //         .text-foreground { color: #000000 !important; }

// //         /* Chart container fixes */
// //         .recharts-wrapper, .recharts-surface {
// //           background: white !important;
// //         }

// //         /* Force visible borders */
// //         .border, [class*="border-"] {
// //           border-color: #e5e7eb !important;
// //         }

// //         /* Remove shadows and effects that don't print well */
// //         .shadow-sm, .shadow, [class*="shadow-"] {
// //           box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05) !important;
// //         }
// //       `;

// //       clonedElement.prepend(styleElement);

// //       const options = {
// //         margin: 10,
// //         filename: fileName,
// //         image: { type: 'jpeg' as const, quality: 0.98 },
// //         html2canvas: {
// //           scale: 2,
// //           useCORS: true,
// //           logging: false,
// //           backgroundColor: "#ffffff",
// //           scrollX: 0,
// //           scrollY: 0,
// //           // Ignore unsupported CSS properties
// //           ignoreElements: (element: Element) => false,
// //           onclone: (clonedDoc: Document) => {
// //             // Additional safety: remove any problematic stylesheets
// //             const links = clonedDoc.querySelectorAll('link[rel="stylesheet"]');
// //             links.forEach(link => link.remove());
// //           }
// //         },
// //         jsPDF: {
// //           unit: 'mm',
// //           format: 'a4',
// //           orientation: 'portrait' as const
// //         },
// //         pagebreak: { mode: ['css', 'legacy'] as const },
// //       };

// //       await html2pdf().set(options).from(clonedElement).save();

// //     } catch (error) {
// //       console.error("PDF generation failed:", error);
// //       alert("Failed to generate PDF. Please try again.");
// //     } finally {
// //       setDownloading(false);
// //     }
// //   };

// //   return (
// //     <div className="w-full max-w-7xl mx-auto space-y-6">
// //       {/* Header with Action Buttons */}
// //       <Card className="no-print">
// //         <CardContent className="p-6">
// //           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
// //             <div className="space-y-0.5">
// //               <h1 className="text-3xl font-bold tracking-tight text-foreground">
// //                 Assessment Dashboard
// //               </h1>
// //               <p className="text-sm text-muted-foreground">
// //                 Select an assessment tool to view detailed analytics.
// //               </p>
// //             </div>

// //             {/* Action Button - PDF Only */}
// //             <div className="flex gap-3">
// //               <Button
// //                 onClick={downloadPDF}
// //                 disabled={downloading}
// //                 className="gap-2"
// //               >
// //                 {downloading ? (
// //                   <Loader2 className="h-4 w-4 animate-spin" />
// //                 ) : (
// //                   <Download className="h-4 w-4" />
// //                 )}
// //                 {downloading ? "Generating..." : "Download PDF"}
// //               </Button>
// //             </div>
// //           </div>
// //         </CardContent>
// //       </Card>

// //       {/* Tab Navigation */}
// //       <Card className="no-print">
// //         <CardContent className="p-4">
// //           <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
// //             <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto bg-muted p-1">
// //               {tabs.map((tab) => {
// //                 const Icon = tab.icon;
// //                 const isActive = activeTab === tab.id;

// //                 return (
// //                   <motion.div
// //                     key={tab.id}
// //                     whileTap={{ scale: 0.98 }}
// //                     className="w-full"
// //                   >
// //                     <TabsTrigger
// //                       value={tab.id}
// //                       className={`
// //                         w-full h-full flex flex-col items-center justify-center space-y-1 py-3 px-2
// //                         text-foreground/70 transition-all
// //                         ${isActive
// //                             ? "bg-background shadow-sm hover:text-foreground"
// //                             : "hover:bg-background/50 hover:text-foreground/90"
// //                         }
// //                       `}
// //                     >
// //                       <Icon className={`h-5 w-5 ${tab.colorClass}`} />
// //                       <span className="text-sm font-medium">{tab.label}</span>
// //                       <span className="text-xs text-muted-foreground hidden sm:inline">
// //                         ({tab.description})
// //                       </span>
// //                     </TabsTrigger>
// //                   </motion.div>
// //                 );
// //               })}
// //             </TabsList>
// //           </Tabs>
// //         </CardContent>
// //       </Card>

// //       {/* Main Content (Printable Area) */}
// //       <motion.div
// //         key={activeTab}
// //         initial={{ opacity: 0, y: 10 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.2 }}
// //       >
// //         {ActiveComponent && (
// //           <div ref={printableRef} className="space-y-6 printable-content">
// //             {/* Stats Section */}
// //             <Card>
// //               <CardContent className="p-6">
// //                 <StatsCards
// //                   companyId={companyId.toString()}
// //                   assessmentId={1}
// //                 />
// //               </CardContent>
// //             </Card>

// //             {/* Assessment Content */}
// //             <Card>
// //               <CardContent className="p-6">
// //                 <ActiveComponent companyId={companyId} />
// //               </CardContent>
// //             </Card>
// //           </div>
// //         )}
// //       </motion.div>
// //     </div>
// //   );
// // }
// "use client";

// import { useState, useRef } from "react";
// import { motion } from "framer-motion";
// import {
//   BarChart3,
//   Brain,
//   ClipboardList,
//   Activity,
//   Download,
//   Loader2,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import Gd7Tab from "./gd7-tab";
// import Phq9Tab from "./phq9-tab";
// import MsqTab from "./msq-tab";
// import PssTab from "./pss-tab";
// import StatsCards from "../corporate-assesment/StatsCards";

// interface AssessmentTabsProps {
//   companyId: string;
// }

// const tabs = [
//   {
//     id: "gd7",
//     label: "GAD-7",
//     description: "Anxiety",
//     icon: BarChart3,
//     component: Gd7Tab,
//     colorClass: "text-blue-600 dark:text-blue-400",
//   },
//   {
//     id: "phq9",
//     label: "PHQ-9",
//     description: "Depression",
//     icon: Brain,
//     component: Phq9Tab,
//     colorClass: "text-purple-600 dark:text-purple-400",
//   },
//   {
//     id: "msq",
//     label: "MSQ",
//     description: "Satisfaction",
//     icon: ClipboardList,
//     component: MsqTab,
//     colorClass: "text-green-600 dark:text-green-400",
//   },
//   {
//     id: "pss",
//     label: "PSS",
//     description: "Stress",
//     icon: Activity,
//     component: PssTab,
//     colorClass: "text-orange-600 dark:text-orange-400",
//   },
// ];

// export function AssessmentTabs({ companyId }: AssessmentTabsProps) {
//   const [activeTab, setActiveTab] = useState("gd7");
//   const [downloading, setDownloading] = useState(false);
//   // Renamed ref for clarity, though original was fine
//   const printableRef = useRef<HTMLDivElement>(null);

//   const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;
//   const activeTabData = tabs.find((tab) => tab.id === activeTab);

//   const downloadPDF = async () => {
//     if (!printableRef.current) return;

//     setDownloading(true);

//     try {
//       const html2pdf = (await import("html2pdf.js")).default;

//       const element = printableRef.current;
//       const timestamp = new Date().toISOString().split("T")[0];
//       const fileName = `${activeTabData?.label}_Assessment_Report_${companyId}_${timestamp}.pdf`;

//       // Create a clean clone for PDF generation
//       const clonedElement = element.cloneNode(true) as HTMLElement;

//       // Remove non-printable elements
//       const noPrintElements = clonedElement.querySelectorAll(".no-print");
//       noPrintElements.forEach((el) => el.remove());

//       // ==========================================================
//       // 🚀 PDF LAYOUT FIXES START HERE 🚀
//       // ==========================================================

//       // Apply PDF-safe styles and layout fixes
//       const styleElement = document.createElement("style");
//       styleElement.textContent = `
//         /* General Reset and Color Fixes (Kept from original) */
//         * {
//           color: #000000 !important;
//           background-color: #ffffff !important;
//           border-color: #e5e7eb !important;
//           box-sizing: border-box !important; /* Ensure consistent sizing */
//         }

//         /* Preserve card backgrounds with safe colors */
//         .bg-card, [class*="bg-"] {
//           background-color: #f8fafc !important;
//           -webkit-print-color-adjust: exact !important;
//           print-color-adjust: exact !important;
//         }

//         /* Ensure text colors are PDF-safe */
//         .text-primary { color: #000000 !important; }
//         .text-muted-foreground { color: #6b7280 !important; }
//         .text-foreground { color: #000000 !important; }

//         /* Chart container fixes (Kept from original) */
//         .recharts-wrapper, .recharts-surface {
//           background: white !important;
//         }

//         /* Force visible borders */
//         .border, [class*="border-"] {
//           border-color: #e5e7eb !important;
//         }

//         /* Remove shadows and effects that don't print well (Kept from original) */
//         .shadow-sm, .shadow, [class*="shadow-"] {
//           box-shadow: none !important; /* Use 'none' for better reliability */
//         }

//         /* * 1. BLOCK-LEVEL LAYOUT FIXES for overlapping/merging content
//          * Enforce 'display: block' and 'position: static' on major containers
//          * to prevent flex/grid/absolute positioning issues in the PDF engine.
//          */
//         .printable-content, .printable-content > .space-y-6 > * {
//           display: block !important;
//           position: static !important;
//           width: 100% !important;
//           margin-left: 0 !important;
//           margin-right: 0 !important;
//           padding-left: 0 !important;
//           padding-right: 0 !important;
//           float: none !important; /* Prevent floating issues */
//           clear: both !important; /* Clear any previous floats */
//         }

//         .printable-content > .space-y-6 > * {
//           margin-bottom: 20px !important; /* Enforce spacing between main sections */
//         }

//         /* * 2. EXPLICIT PAGE BREAKS
//          * Add space before the next section and force a page break.
//          */
//         .pdf-page-break {
//           margin-top: 20mm !important; /* Add substantial top margin */
//           page-break-before: always !important;
//           break-before: page !important;
//         }

//         /* 3. Handle complex nested layouts like StatsCards */
//         /* Assuming StatsCards uses a grid/flex that may break. Force block/flow. */
//         .StatsCards-container { /* If StatsCards is a direct child of CardContent */
//           display: block !important;
//           width: 100% !important;
//         }

//       `;

//       clonedElement.prepend(styleElement);

//       // Add a page break *after* the Stats Card and *before* the main content
//       const statsCard = clonedElement.querySelector(
//         ".printable-content > .space-y-6 > :first-child"
//       );
//       if (statsCard) {
//         statsCard.classList.add("pdf-page-break"); // Apply the class to force a break after the first card (Stats)
//       }

//       // ==========================================================
//       // 🚀 PDF LAYOUT FIXES END HERE 🚀
//       // ===================================

//       const options = {
//         // Solution: Use 'as const' to tell TypeScript the array is fixed in size (a tuple)
//         margin: [20, 10, 20, 10] as const,
//         filename: fileName,
//         image: { type: "jpeg" as const, quality: 0.98 },
//         html2canvas: {
//           scale: 3, // Increased scale for higher resolution/better quality
//           useCORS: true,
//           logging: false,
//           backgroundColor: "#ffffff",
//           scrollX: 0,
//           scrollY: 0,
//           windowWidth: 1200, // Set a consistent, wider viewport for rendering
//           // Ignore unsupported CSS properties
//           ignoreElements: (element: Element) => false,
//           onclone: (clonedDoc: Document) => {
//             // Additional safety: remove any problematic stylesheets (Kept from original)
//             const links = clonedDoc.querySelectorAll('link[rel="stylesheet"]');
//             links.forEach((link) => link.remove());
//           },
//         },
//         jsPDF: {
//           unit: "mm",
//           format: "a4",
//           orientation: "portrait" as const,
//         },
//         // IMPORTANT: Use CSS break mode for reliable page breaks
//         pagebreak: { mode: "css" as const },
//       };

//       await html2pdf().set(options).from(clonedElement).save();
//     } catch (error) {
//       console.error("PDF generation failed:", error);
//       alert("Failed to generate PDF. Please try again.");
//     } finally {
//       setDownloading(false);
//     }
//   };

//   return (
//     <div className="w-full max-w-7xl mx-auto space-y-6">
//       {/* Header with Action Buttons */}
//       <Card className="no-print">
//         <CardContent className="p-6">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//             <div className="space-y-0.5">
//               <h1 className="text-3xl font-bold tracking-tight text-foreground">
//                 Assessment Dashboard
//               </h1>
//               <p className="text-sm text-muted-foreground">
//                 Select an assessment tool to view detailed analytics.
//               </p>
//             </div>

//             {/* Action Button - PDF Only */}
//             <div className="flex gap-3">
//               <Button
//                 onClick={downloadPDF}
//                 disabled={downloading}
//                 className="gap-2"
//               >
//                 {downloading ? (
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                 ) : (
//                   <Download className="h-4 w-4" />
//                 )}
//                 {downloading ? "Generating..." : "Download PDF"}
//               </Button>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Tab Navigation */}
//       <Card className="no-print">
//         <CardContent className="p-4">
//           <Tabs
//             value={activeTab}
//             onValueChange={setActiveTab}
//             className="w-full"
//           >
//             <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto bg-muted p-1">
//               {tabs.map((tab) => {
//                 const Icon = tab.icon;
//                 const isActive = activeTab === tab.id;

//                 return (
//                   <motion.div
//                     key={tab.id}
//                     whileTap={{ scale: 0.98 }}
//                     className="w-full"
//                   >
//                     <TabsTrigger
//                       value={tab.id}
//                       className={`
//                         w-full h-full flex flex-col items-center justify-center space-y-1 py-3 px-2
//                         text-foreground/70 transition-all
//                         ${
//                           isActive
//                             ? "bg-background shadow-sm hover:text-foreground"
//                             : "hover:bg-background/50 hover:text-foreground/90"
//                         }
//                       `}
//                     >
//                       <Icon className={`h-5 w-5 ${tab.colorClass}`} />
//                       <span className="text-sm font-medium">{tab.label}</span>
//                       <span className="text-xs text-muted-foreground hidden sm:inline">
//                         ({tab.description})
//                       </span>
//                     </TabsTrigger>
//                   </motion.div>
//                 );
//               })}
//             </TabsList>
//           </Tabs>
//         </CardContent>
//       </Card>

//       {/* Main Content (Printable Area) */}
//       <motion.div
//         key={activeTab}
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.2 }}
//       >
//         {ActiveComponent && (
//           // This is the container that gets cloned and turned into PDF
//           <div ref={printableRef} className="space-y-6 printable-content">
//             {/* Stats Section - Needs to be clearly separated */}
//             <Card>
//               <CardContent className="p-6">
//                 <StatsCards companyId={companyId.toString()} assessmentId={1} />
//               </CardContent>
//             </Card>

//             {/* Assessment Content - Starts on a new page (or is separated by a break) */}
//             <Card>
//               <CardContent className="p-6">
//                 <ActiveComponent companyId={companyId} />
//               </CardContent>
//             </Card>
//           </div>
//         )}
//       </motion.div>
//     </div>
//   );
// }

"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  ClipboardList,
  Activity,
  Printer, // 👈 New: Use Printer icon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Gd7Tab from "./gd7-tab";
import Phq9Tab from "./phq9-tab";
import MsqTab from "./msq-tab";
import PssTab from "./pss-tab";
import StatsCards from "../corporate-assesment/StatsCards";

interface AssessmentTabsProps {
  companyId: string;
  companyType: string;
}

const tabs = [
  {
    id: "gd7",
    label: "GAD-7",
    description: "Anxiety",
    icon: BarChart3,
    component: Gd7Tab,
    colorClass: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "phq9",
    label: "PHQ-9",
    description: "Depression",
    icon: Brain,
    component: Phq9Tab,
    colorClass: "text-purple-600 dark:text-purple-400",
  },
  {
    id: "msq",
    label: "MSQ",
    description: "Satisfaction",
    icon: ClipboardList,
    component: MsqTab,
    colorClass: "text-green-600 dark:text-green-400",
  },
  {
    id: "pss",
    label: "PSS",
    description: "Stress",
    icon: Activity,
    component: PssTab,
    colorClass: "text-orange-600 dark:text-orange-400",
  },
];

export function AssessmentTabs({ companyId , companyType }: AssessmentTabsProps) {
  const [activeTab, setActiveTab] = useState("gd7");
  // const [downloading, setDownloading] = useState(false); // Removed
  const printableRef = useRef<HTMLDivElement>(null);

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;
  // const activeTabData = tabs.find((tab) => tab.id === activeTab); // Removed
  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  // 1. Simple function to trigger the native print dialog
  const printPage = () => {
    const timestamp = new Date().toISOString().split("T")[0];
    const newTitle = `${activeTabData?.label}_Assessment_Report_${companyId}_${timestamp}`;

    // 2. Store the original title
    const originalTitle = document.title;

    try {
      // 3. Temporarily set the document title (this becomes the default PDF filename)
      document.title = newTitle;

      // 4. Trigger the native print dialog
      window.print();
    } catch (error) {
      console.error("Print failed:", error);
    } finally {
      // 5. Restore the original title immediately after print is initiated
      document.title = originalTitle;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
 
      {/* Tab Navigation */}
      {/* This card MUST have the 'no-print' class */}
      <Card className="no-print">
        <CardContent className="p-2">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            {/* TabsList remains the same */}
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto bg-muted p-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <motion.div
                    key={tab.id}
                    whileTap={{ scale: 0.98 }}
                    className="w-full"
                  >
                    <TabsTrigger
                      value={tab.id}
                      className={`
                        w-full h-full flex flex-col items-center justify-center space-y-1 py-2 px-2 
                        text-foreground/70 transition-all 
                        ${
                          isActive
                            ? "bg-background shadow-sm hover:text-foreground"
                            : "hover:bg-background/50 hover:text-foreground/90"
                        }
                      `}
                    >
                      <Icon className={`h-5 w-5 ${tab.colorClass}`} />
                      <span className="text-sm font-medium">
                        {tab.label} ({tab.description})
                      </span>
                    </TabsTrigger>
                  </motion.div>
                );
              })}
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Main Content (Printable Area) */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {ActiveComponent && companyId && (
          // The container to be printed
          <div ref={printableRef} className="space-y-4 printable-content">
            <Card className="print-assessment py-2">
              <CardContent className="p-6">
                <div className="flex justify-end gap-1 no-print absolute  right-10">
                  <Button onClick={printPage} className="gap-2">
                    <Printer className="h-4 w-4" />
                    Print Report ({activeTabData?.label})
                  </Button>
                </div>
                <StatsCards companyId={companyId.toString()} assessmentId={1} />
                <ActiveComponent companyId={companyId} companyType={companyType} />
              </CardContent>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  );
}
