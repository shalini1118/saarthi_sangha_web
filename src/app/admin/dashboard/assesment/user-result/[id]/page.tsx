// "use client";
// import React, { useState, useEffect } from "react";
// import { useParams, useRouter } from "next/navigation";
// import axios from "axios";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
//   CardDescription,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Radar,
//   RadarChart,
//   PolarGrid,
//   PolarAngleAxis,
//   PolarRadiusAxis,
//   ResponsiveContainer,
//   Legend,
// } from "recharts";
// import {
//   ArrowLeft,
//   User,
//   Mail,
//   Phone,
//   Calendar,
//   FileText,
//   AlertCircle,
//   CheckCircle,
//   TrendingUp,
//   Brain,
//   Heart,
//   Briefcase,
//   Shield,
// } from "lucide-react";
// import { Skeleton } from "@/components/ui/skeleton";

// interface Interpretation {
//   level: string;
//   description: string;
//   color: string;
//   percentageScore?: number;
// }

// interface Question {
//   question_id: number;
//   question_text: string;
//   marked_answer: string;
//   marks: number;
// }

// interface Section {
//   section_id: number;
//   section_name: string;
//   total_marks: number;
//   questions: Question[];
// }

// interface UserResult {
//   user: {
//     user_id: number;
//     name_of_user: string;
//     mobile_no: string;
//     email: string;
//     created_date: string;
//   };
//   submission_id: number;
//   sections: Section[];
//   grand_total: number;
// }

// // Interpretation functions
// function interpretGad7Score(score: number): Interpretation {
//   if (score >= 15) {
//     return {
//       level: "Severe Anxiety",
//       description: "Your score suggests that you may be experiencing symptoms of severe anxiety. It is highly recommended to speak with a doctor or mental health professional to discuss your symptoms and potential treatment options.",
//       color: "text-red-500",
//     };
//   }
//   if (score >= 10) {
//     return {
//       level: "Moderate Anxiety",
//       description: "Your score indicates that you may be experiencing moderate anxiety symptoms. This can impact your daily life. Speaking with a healthcare professional could be beneficial to find effective coping strategies.",
//       color: "text-orange-500",
//     };
//   }
//   if (score >= 5) {
//     return {
//       level: "Mild Anxiety",
//       description: "Your score suggests mild anxiety. While these symptoms may not be severely disruptive, it can be helpful to monitor them and practice self-care strategies like mindfulness, exercise, and ensuring you get enough sleep.",
//       color: "text-yellow-500",
//     };
//   }
//   return {
//     level: "Minimal Anxiety",
//     description: "Your score is in the minimal anxiety range. This suggests you are likely not experiencing significant symptoms of anxiety. Continue to practice healthy habits to maintain your well-being.",
//     color: "text-green-500",
//   };
// }

// function interpretPhq9Score(score: number): Interpretation {
//   if (score >= 20) {
//     return {
//       level: "Severe Depression",
//       description: "Your score indicates severe symptoms. It is very important to talk to a healthcare professional as soon as possible. Help is available and effective.",
//       color: "text-red-600",
//     };
//   }
//   if (score >= 15) {
//     return {
//       level: "Moderately Severe Depression",
//       description: "Your score suggests moderately severe symptoms that likely affect your daily life. Professional help is strongly recommended to manage these symptoms.",
//       color: "text-red-500",
//     };
//   }
//   if (score >= 10) {
//     return {
//       level: "Moderate Depression",
//       description: "Your score indicates moderate symptoms. It would be a good idea to discuss these feelings with a doctor or mental health professional to explore support options.",
//       color: "text-orange-500",
//     };
//   }
//   if (score >= 5) {
//     return {
//       level: "Mild Depression",
//       description: "Your score suggests mild symptoms of depression. Monitoring your mood and incorporating self-care practices can be helpful. If symptoms persist, consider talking to a professional.",
//       color: "text-yellow-500",
//     };
//   }
//   return {
//     level: "Minimal Depression",
//     description: "Your score is in the minimal range, which suggests you are unlikely to be experiencing significant depressive symptoms. Continue to engage in healthy habits.",
//     color: "text-green-500",
//   };
// }

// function interpretMsqScore(score: number): Interpretation {
//   const percentageScore = Math.round((score / 80) * 100);
//   if (score >= 65) {
//     return {
//       level: "High Job Satisfaction",
//       description: "Your score indicates high job satisfaction. You seem to be content with various aspects of your work environment and responsibilities.",
//       color: "text-green-500",
//       percentageScore,
//     };
//   } else if (score >= 45) {
//     return {
//       level: "Moderate Job Satisfaction",
//       description: "Your score suggests moderate job satisfaction. While generally satisfied, there may be some areas of your work experience that could be improved.",
//       color: "text-blue-500",
//       percentageScore,
//     };
//   } else if (score >= 30) {
//     return {
//       level: "Low Job Satisfaction",
//       description: "Your score indicates low job satisfaction. You may be experiencing dissatisfaction with several aspects of your work environment or responsibilities.",
//       color: "text-yellow-500",
//       percentageScore,
//     };
//   } else {
//     return {
//       level: "Very Low Job Satisfaction",
//       description: "Your score suggests very low job satisfaction. It might be helpful to identify specific areas of concern and consider discussing them with a supervisor or HR representative.",
//       color: "text-red-500",
//       percentageScore,
//     };
//   }
// }

// function interpretPssScore(score: number): Interpretation {
//   if (score >= 27) {
//     return {
//       level: "High Perceived Stress",
//       description: "Your score suggests a high level of perceived stress. You may be feeling overwhelmed by the demands in your life. Consider stress management techniques and possibly speaking with a professional.",
//       color: "text-red-500",
//     };
//   } else if (score >= 20) {
//     return {
//       level: "Moderate-High Perceived Stress",
//       description: "Your score indicates a moderate to high level of perceived stress. You might benefit from implementing stress reduction strategies in your daily routine.",
//       color: "text-orange-500",
//     };
//   } else if (score >= 14) {
//     return {
//       level: "Moderate Perceived Stress",
//       description: "Your score suggests a moderate level of perceived stress. This is a common experience, but practicing stress management can be beneficial.",
//       color: "text-yellow-500",
//     };
//   } else if (score >= 8) {
//     return {
//       level: "Low-Moderate Perceived Stress",
//       description: "Your score indicates a low to moderate level of perceived stress. You're generally managing well but might experience occasional stress.",
//       color: "text-blue-500",
//     };
//   } else {
//     return {
//       level: "Low Perceived Stress",
//       description: "Your score suggests a low level of perceived stress. You seem to be handling life's demands effectively.",
//       color: "text-green-500",
//     };
//   }
// }

// const UserResultDetailPage = () => {
//   const params = useParams();
//   const router = useRouter();
//   const [userResult, setUserResult] = useState<UserResult | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const userId = params.id as string;

//   useEffect(() => {
//     const fetchUserResult = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(
//           `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/user-result/${userId}`
//         );
//         setUserResult(response.data);
//       } catch (err) {
//         setError("Failed to fetch user results");
//         console.error("Error fetching user results:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (userId) {
//       fetchUserResult();
//     }
//   }, [userId]);

//   const getSectionInterpretation = (sectionId: number, score: number): Interpretation => {
//     switch (sectionId) {
//       case 1: // GAD-7
//         return interpretGad7Score(score);
//       case 2: // PHQ-9
//         return interpretPhq9Score(score);
//       case 3: // MSQ
//         return interpretMsqScore(score);
//       case 4: // PSS
//         return interpretPssScore(score);
//       default:
//         return {
//           level: "Unknown",
//           description: "No interpretation available for this section.",
//           color: "text-gray-500",
//         };
//     }
//   };

//   const getSectionIcon = (sectionId: number) => {
//     switch (sectionId) {
//       case 1:
//         return <Brain className="h-5 w-5" />;
//       case 2:
//         return <Heart className="h-5 w-5" />;
//       case 3:
//         return <Briefcase className="h-5 w-5" />;
//       case 4:
//         return <Shield className="h-5 w-5" />;
//       default:
//         return <FileText className="h-5 w-5" />;
//     }
//   };

//   const getSectionColor = (sectionId: number) => {
//     switch (sectionId) {
//       case 1:
//         return "bg-blue-100 text-blue-800 border-blue-200";
//       case 2:
//         return "bg-purple-100 text-purple-800 border-purple-200";
//       case 3:
//         return "bg-green-100 text-green-800 border-green-200";
//       case 4:
//         return "bg-orange-100 text-orange-800 border-orange-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   // Prepare data for radar chart
// const radarData = userResult?.sections.map(section => {
//   const interpretation = getSectionInterpretation(section.section_id, section.total_marks);

//   // Map section_id to meaningful names
//   const getSubjectName = (sectionId: number): string => {
//     switch (sectionId) {
//       case 1:
//         return "Anxiety (GAD-7)";
//       case 2:
//         return "Depression (PHQ-9)";
//       case 3:
//         return "Job Satisfaction (MSQ)";
//       case 4:
//         return "Stress (PSS)";
//       default:
//         return `Section ${sectionId}`;
//     }
//   };

//   return {
//     subject: getSubjectName(section.section_id),
//     fullMark: section.section_id === 3 ? 80 : (section.section_id === 4 ? 40 : 21),
//     score: section.total_marks,
//     level: interpretation.level,
//   };
// }) || [];

//   if (loading) {
//     return (
//       <div className="min-h-screen p-6">
//         <div className="max-w-6xl mx-auto space-y-6">
//           <Skeleton className="h-12 w-64" />
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             <Skeleton className="h-80" />
//             <Skeleton className="h-80" />
//           </div>
//           <Skeleton className="h-96" />
//         </div>
//       </div>
//     );
//   }

//   if (error || !userResult) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <Card className="w-full max-w-md">
//           <CardContent className="pt-6 text-center">
//             <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
//             <h2 className="text-xl font-semibold mb-2">Error Loading Results</h2>
//             <p className="text-gray-600 mb-4">{error || "User results not found"}</p>
//             <Button onClick={() => router.back()}>
//               <ArrowLeft className="h-4 w-4 mr-2" />
//               Go Back
//             </Button>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-6 bg-gray-50">
//       <div className="max-w-6xl mx-auto space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <Button variant="outline" onClick={() => router.back()} className="mb-4">
//               <ArrowLeft className="h-4 w-4 mr-2" />
//               Back to Dashboard
//             </Button>
//             <h1 className="text-3xl font-bold text-gray-900">Assessment Results</h1>
//             <p className="text-gray-600">Detailed analysis of user assessment</p>
//           </div>
//         </div>

//         {/* User Info Card */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <User className="h-5 w-5" />
//               User Information
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//               <div className="space-y-1">
//                 <Label>Name</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <User className="h-4 w-4" />
//                   {userResult.user.name_of_user}
//                 </div>
//               </div>
//               <div className="space-y-1">
//                 <Label>Email</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <Mail className="h-4 w-4" />
//                   {userResult.user.email}
//                 </div>
//               </div>
//               <div className="space-y-1">
//                 <Label>Phone</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <Phone className="h-4 w-4" />
//                   {userResult.user.mobile_no}
//                 </div>
//               </div>
//               <div className="space-y-1">
//                 <Label>Assessment Date</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <Calendar className="h-4 w-4" />
//                   {new Date(userResult.user.created_date).toLocaleDateString()}
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Charts and Overview */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Radar Chart */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <TrendingUp className="h-5 w-5" />
//                 Assessment Overview
//               </CardTitle>
//               <CardDescription>
//                 Radar chart showing performance across different sections
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="h-80">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <RadarChart data={radarData}>
//                     <PolarGrid />
//                     <PolarAngleAxis dataKey="subject" />
//                     <PolarRadiusAxis />
//                     <Radar
//                       name="Score"
//                       dataKey="score"
//                       stroke="#3b82f6"
//                       fill="#3b82f6"
//                       fillOpacity={0.6}
//                     />
//                     <Legend />
//                   </RadarChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Section Scores Summary */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Section Scores & Interpretation</CardTitle>
//               <CardDescription>
//                 Detailed breakdown of each assessment section
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               {userResult.sections.map((section) => {
//                 const interpretation = getSectionInterpretation(section.section_id, section.total_marks);
//                 return (
//                   <div key={section.section_id} className="border rounded-lg p-4">
//                     <div className="flex items-center justify-between mb-3">
//                       <div className="flex items-center gap-2">
//                         {getSectionIcon(section.section_id)}
//                         <h3 className="font-semibold">
//                           {section.section_name.split(":")[1].trim()}
//                         </h3>
//                       </div>
//                       <Badge className={getSectionColor(section.section_id)}>
//                         Score: {section.total_marks}
//                       </Badge>
//                     </div>
//                     <div className={interpretation.color}>
//                       <p className="font-medium">{interpretation.level}</p>
//                       <p className="text-sm mt-1">{interpretation.description}</p>
//                     </div>
//                     {interpretation.percentageScore && (
//                       <div className="mt-2">
//                         <p className="text-sm text-gray-600">
//                           Percentage: {interpretation.percentageScore}%
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </CardContent>
//           </Card>
//         </div>

//         {/* Detailed Questions */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Detailed Question Responses</CardTitle>
//             <CardDescription>
//               Individual question responses and scores for each section
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             {userResult.sections.map((section) => (
//               <div key={section.section_id} className="mb-8">
//                 <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//                   {getSectionIcon(section.section_id)}
//                   {section.section_name}
//                   <Badge className="ml-2">Total: {section.total_marks}</Badge>
//                 </h3>
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Question</TableHead>
//                       <TableHead>Response</TableHead>
//                       <TableHead>Score</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {section.questions.map((question) => (
//                       <TableRow key={question.question_id}>
//                         <TableCell className="max-w-md whitespace-pre-line break-words">
//                             {question.question_text}
//                         </TableCell>
//                         <TableCell>
//                           <Badge variant="outline" className="bg-blue-50">
//                             {question.marked_answer}
//                           </Badge>
//                         </TableCell>
//                         <TableCell>
//                           <Badge
//                             className={
//                               question.marks > 0
//                                 ? "bg-green-100 text-green-800 border-green-200"
//                                 : "bg-gray-100 text-gray-800 border-gray-200"
//                             }
//                           >
//                             {question.marks}
//                           </Badge>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             ))}
//           </CardContent>
//         </Card>

//         {/* Grand Total */}
//         {/* <Card>
//           <CardHeader>
//             <CardTitle>Overall Assessment Summary</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <CheckCircle className="h-6 w-6 text-green-500" />
//                 <h3 className="text-2xl font-bold text-gray-900">Assessment Complete</h3>
//               </div>
//               <p className="text-lg text-gray-600 mb-4">
//                 Total Score: <span className="font-bold">{userResult.grand_total}</span>
//               </p>
//               <p className="text-gray-600">
//                 This assessment provides insights into mental health, job satisfaction, and stress levels.
//                 Recommendations are provided based on individual section scores.
//               </p>
//             </div>
//           </CardContent>
//         </Card> */}
//       </div>
//     </div>
//   );
// };

// // Helper component for labels
// const Label = ({ children }: { children: React.ReactNode }) => (
//   <p className="text-sm font-medium text-gray-700">{children}</p>
// );

// export default UserResultDetailPage;
// "use client";
// import React, { useState, useEffect } from "react";
// import { useParams, useRouter } from "next/navigation";
// import axios from "axios";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
//   CardDescription,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import {
//   ArrowLeft,
//   User,
//   Mail,
//   Phone,
//   Calendar,
//   FileText,
//   AlertCircle,
//   CheckCircle,
//   TrendingUp,
//   Brain,
//   Heart,
//   Briefcase,
//   Shield,
// } from "lucide-react";
// import { Skeleton } from "@/components/ui/skeleton";

// interface Interpretation {
//   level: string;
//   description: string;
//   color: string;
//   percentageScore?: number;
// }

// interface Question {
//   question_id: number;
//   question_text: string;
//   marked_answer: string;
//   marks: number;
// }

// interface Section {
//   section_id: number;
//   section_name: string;
//   total_marks: number;
//   questions: Question[];
// }

// interface UserResult {
//   user: {
//     user_id: number;
//     name_of_user: string;
//     mobile_no: string;
//     email: string;
//     created_date: string;
//   };
//   submission_id: number;
//   sections: Section[];
//   grand_total: number;
// }

// // Interpretation functions (unchanged)
// function interpretGad7Score(score: number): Interpretation {
//   if (score >= 15) {
//     return {
//       level: "Severe Anxiety",
//       description: "Your score suggests that you may be experiencing symptoms of severe anxiety. It is highly recommended to speak with a doctor or mental health professional to discuss your symptoms and potential treatment options.",
//       color: "text-red-500",
//     };
//   }
//   if (score >= 10) {
//     return {
//       level: "Moderate Anxiety",
//       description: "Your score indicates that you may be experiencing moderate anxiety symptoms. This can impact your daily life. Speaking with a healthcare professional could be beneficial to find effective coping strategies.",
//       color: "text-orange-500",
//     };
//   }
//   if (score >= 5) {
//     return {
//       level: "Mild Anxiety",
//       description: "Your score suggests mild anxiety. While these symptoms may not be severely disruptive, it can be helpful to monitor them and practice self-care strategies like mindfulness, exercise, and ensuring you get enough sleep.",
//       color: "text-yellow-500",
//     };
//   }
//   return {
//     level: "Minimal Anxiety",
//     description: "Your score is in the minimal anxiety range. This suggests you are likely not experiencing significant symptoms of anxiety. Continue to practice healthy habits to maintain your well-being.",
//     color: "text-green-500",
//   };
// }

// function interpretPhq9Score(score: number): Interpretation {
//   if (score >= 20) {
//     return {
//       level: "Severe Depression",
//       description: "Your score indicates severe symptoms. It is very important to talk to a healthcare professional as soon as possible. Help is available and effective.",
//       color: "text-red-600",
//     };
//   }
//   if (score >= 15) {
//     return {
//       level: "Moderately Severe Depression",
//       description: "Your score suggests moderately severe symptoms that likely affect your daily life. Professional help is strongly recommended to manage these symptoms.",
//       color: "text-red-500",
//     };
//   }
//   if (score >= 10) {
//     return {
//       level: "Moderate Depression",
//       description: "Your score indicates moderate symptoms. It would be a good idea to discuss these feelings with a doctor or mental health professional to explore support options.",
//       color: "text-orange-500",
//     };
//   }
//   if (score >= 5) {
//     return {
//       level: "Mild Depression",
//       description: "Your score suggests mild symptoms of depression. Monitoring your mood and incorporating self-care practices can be helpful. If symptoms persist, consider talking to a professional.",
//       color: "text-yellow-500",
//     };
//   }
//   return {
//     level: "Minimal Depression",
//     description: "Your score is in the minimal range, which suggests you are unlikely to be experiencing significant depressive symptoms. Continue to engage in healthy habits.",
//     color: "text-green-500",
//   };
// }

// function interpretMsqScore(score: number): Interpretation {
//   const percentageScore = Math.round((score / 80) * 100);
//   if (score >= 65) {
//     return {
//       level: "High Job Satisfaction",
//       description: "Your score indicates high job satisfaction. You seem to be content with various aspects of your work environment and responsibilities.",
//       color: "text-green-500",
//       percentageScore,
//     };
//   } else if (score >= 45) {
//     return {
//       level: "Moderate Job Satisfaction",
//       description: "Your score suggests moderate job satisfaction. While generally satisfied, there may be some areas of your work experience that could be improved.",
//       color: "text-blue-500",
//       percentageScore,
//     };
//   } else if (score >= 30) {
//     return {
//       level: "Low Job Satisfaction",
//       description: "Your score indicates low job satisfaction. You may be experiencing dissatisfaction with several aspects of your work environment or responsibilities.",
//       color: "text-yellow-500",
//       percentageScore,
//     };
//   } else {
//     return {
//       level: "Very Low Job Satisfaction",
//       description: "Your score suggests very low job satisfaction. It might be helpful to identify specific areas of concern and consider discussing them with a supervisor or HR representative.",
//       color: "text-red-500",
//       percentageScore,
//     };
//   }
// }

// function interpretPssScore(score: number): Interpretation {
//   if (score >= 27) {
//     return {
//       level: "High Perceived Stress",
//       description: "Your score suggests a high level of perceived stress. You may be feeling overwhelmed by the demands in your life. Consider stress management techniques and possibly speaking with a professional.",
//       color: "text-red-500",
//     };
//   } else if (score >= 20) {
//     return {
//       level: "Moderate-High Perceived Stress",
//       description: "Your score indicates a moderate to high level of perceived stress. You might benefit from implementing stress reduction strategies in your daily routine.",
//       color: "text-orange-500",
//     };
//   } else if (score >= 14) {
//     return {
//       level: "Moderate Perceived Stress",
//       description: "Your score suggests a moderate level of perceived stress. This is a common experience, but practicing stress management can be beneficial.",
//       color: "text-yellow-500",
//     };
//   } else if (score >= 8) {
//     return {
//       level: "Low-Moderate Perceived Stress",
//       description: "Your score indicates a low to moderate level of perceived stress. You're generally managing well but might experience occasional stress.",
//       color: "text-blue-500",
//     };
//   } else {
//     return {
//       level: "Low Perceived Stress",
//       description: "Your score suggests a low level of perceived stress. You seem to be handling life's demands effectively.",
//       color: "text-green-500",
//     };
//   }
// }

// const UserResultDetailPage = () => {
//   const params = useParams();
//   const router = useRouter();
//   const [userResult, setUserResult] = useState<UserResult | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const userId = params.id as string;

//   useEffect(() => {
//     const fetchUserResult = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(
//           `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/user-result/${userId}`
//         );
//         setUserResult(response.data);
//       } catch (err) {
//         setError("Failed to fetch user results");
//         console.error("Error fetching user results:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (userId) {
//       fetchUserResult();
//     }
//   }, [userId]);

//   const getSectionInterpretation = (sectionId: number, score: number): Interpretation => {
//     switch (sectionId) {
//       case 1: // GAD-7
//         return interpretGad7Score(score);
//       case 2: // PHQ-9
//         return interpretPhq9Score(score);
//       case 3: // MSQ
//         return interpretMsqScore(score);
//       case 4: // PSS
//         return interpretPssScore(score);
//       default:
//         return {
//           level: "Unknown",
//           description: "No interpretation available for this section.",
//           color: "text-gray-500",
//         };
//     }
//   };

//   const getSectionIcon = (sectionId: number) => {
//     switch (sectionId) {
//       case 1:
//         return <Brain className="h-5 w-5" />;
//       case 2:
//         return <Heart className="h-5 w-5" />;
//       case 3:
//         return <Briefcase className="h-5 w-5" />;
//       case 4:
//         return <Shield className="h-5 w-5" />;
//       default:
//         return <FileText className="h-5 w-5" />;
//     }
//   };

//   const getSectionColor = (sectionId: number) => {
//     switch (sectionId) {
//       case 1:
//         return "bg-blue-100 text-blue-800 border-blue-200";
//       case 2:
//         return "bg-purple-100 text-purple-800 border-purple-200";
//       case 3:
//         return "bg-green-100 text-green-800 border-green-200";
//       case 4:
//         return "bg-orange-100 text-orange-800 border-orange-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   // Prepare data for individual test charts showing all levels but line only to user's level
//   const getTestChartData = (sectionId: number, score: number) => {
//     const getInterpretationLevels = (sectionId: number) => {
//       switch (sectionId) {
//         case 1: // GAD-7
//           return [
//             { level: "Minimal", score: 0, color: "#10b981" },
//             { level: "Mild", score: 5, color: "#f59e0b" },
//             { level: "Moderate", score: 10, color: "#f97316" },
//             { level: "Severe", score: 15, color: "#ef4444" }
//           ];
//         case 2: // PHQ-9
//           return [
//             { level: "Minimal", score: 0, color: "#10b981" },
//             { level: "Mild", score: 5, color: "#f59e0b" },
//             { level: "Moderate", score: 10, color: "#f97316" },
//             { level: "Moderately Severe", score: 15, color: "#dc2626" },
//             { level: "Severe", score: 20, color: "#991b1b" }
//           ];
//         case 3: // MSQ
//           return [
//             { level: "Very Low", score: 0, color: "#ef4444" },
//             { level: "Low", score: 30, color: "#f59e0b" },
//             { level: "Moderate", score: 45, color: "#3b82f6" },
//             { level: "High", score: 65, color: "#10b981" }
//           ];
//         case 4: // PSS
//           return [
//             { level: "Low", score: 0, color: "#10b981" },
//             { level: "Low-Moderate", score: 8, color: "#3b82f6" },
//             { level: "Moderate", score: 14, color: "#f59e0b" },
//             { level: "Moderate-High", score: 20, color: "#f97316" },
//             { level: "High", score: 27, color: "#ef4444" }
//           ];
//         default:
//           return [];
//       }
//     };

//     const levels = getInterpretationLevels(sectionId);
//     const userScore = score;

//     // Find the user's interpretation level
//     let userLevelIndex = 0;
//     for (let i = 0; i < levels.length; i++) {
//       if (userScore >= levels[i].score) {
//         userLevelIndex = i;
//       } else {
//         break;
//       }
//     }

//     // Create data points for all levels, but only show userScore up to their level
//     return levels.map((level, index) => ({
//       level: level.level,
//       score: level.score,
//       userScore: index <= userLevelIndex ? userScore : null, // Show null for levels beyond user's level
//       isCurrentLevel: index === userLevelIndex,
//       color: level.color
//     }));
//   };

//   // Custom colors for each test
//   const getLineColor = (sectionId: number): string => {
//     switch (sectionId) {
//       case 1:
//         return "#3b82f6"; // blue
//       case 2:
//         return "#8b5cf6"; // purple
//       case 3:
//         return "#10b981"; // green
//       case 4:
//         return "#f59e0b"; // orange
//       default:
//         return "#6b7280"; // gray
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen p-6">
//         <div className="max-w-6xl mx-auto space-y-6">
//           <Skeleton className="h-12 w-64" />
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             <Skeleton className="h-80" />
//             <Skeleton className="h-80" />
//           </div>
//           <Skeleton className="h-96" />
//         </div>
//       </div>
//     );
//   }

//   if (error || !userResult) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <Card className="w-full max-w-md">
//           <CardContent className="pt-6 text-center">
//             <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
//             <h2 className="text-xl font-semibold mb-2">Error Loading Results</h2>
//             <p className="text-gray-600 mb-4">{error || "User results not found"}</p>
//             <Button onClick={() => router.back()}>
//               <ArrowLeft className="h-4 w-4 mr-2" />
//               Go Back
//             </Button>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-6 bg-gray-50">
//       <div className="max-w-6xl mx-auto space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <Button variant="outline" onClick={() => router.back()} className="mb-4">
//               <ArrowLeft className="h-4 w-4 mr-2" />
//               Back to Dashboard
//             </Button>
//             <h1 className="text-3xl font-bold text-gray-900">Assessment Results</h1>
//             <p className="text-gray-600">Detailed analysis of user assessment</p>
//           </div>
//         </div>

//         {/* User Info Card */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <User className="h-5 w-5" />
//               User Information
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//               <div className="space-y-1">
//                 <Label>Name</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <User className="h-4 w-4" />
//                   {userResult.user.name_of_user}
//                 </div>
//               </div>
//               <div className="space-y-1">
//                 <Label>Email</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <Mail className="h-4 w-4" />
//                   {userResult.user.email}
//                 </div>
//               </div>
//               <div className="space-y-1">
//                 <Label>Phone</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <Phone className="h-4 w-4" />
//                   {userResult.user.mobile_no}
//                 </div>
//               </div>
//               <div className="space-y-1">
//                 <Label>Assessment Date</Label>
//                 <div className="flex items-center gap-2 text-gray-900">
//                   <Calendar className="h-4 w-4" />
//                   {new Date(userResult.user.created_date).toLocaleDateString()}
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Individual Test Charts */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <TrendingUp className="h-5 w-5" />
//               Test Results Analysis
//             </CardTitle>
//             <CardDescription>
//               Individual charts showing your progression through interpretation levels
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {userResult.sections.map((section) => {
//                 const chartData = getTestChartData(section.section_id, section.total_marks);
//                 const interpretation = getSectionInterpretation(section.section_id, section.total_marks);

//                 return (
//                   <div key={section.section_id} className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <h3 className="text-lg font-semibold flex items-center gap-2">
//                         {getSectionIcon(section.section_id)}
//                         {section.section_name.split(":")[1].trim()}
//                       </h3>
//                       <Badge className={getSectionColor(section.section_id)}>
//                         Score: {section.total_marks}
//                       </Badge>
//                     </div>

//                     <div className="h-64">
//                       <ResponsiveContainer width="100%" height="100%">
//                         <LineChart
//                           data={chartData}
//                           margin={{ top: 10, right: 30, left: 20, bottom: 20 }}
//                         >
//                           <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                           <XAxis
//                             dataKey="level"
//                             tick={{ fill: '#374151', fontSize: 12 }}
//                             axisLine={{ stroke: '#d1d5db' }}
//                             interval={0}
//                             angle={-45}
//                             textAnchor="end"
//                             height={60}
//                           />
//                           <YAxis
//                             tick={{ fill: '#374151', fontSize: 12 }}
//                             axisLine={{ stroke: '#d1d5db' }}
//                             domain={[0, 'dataMax + 5']}
//                           />
//                           <Tooltip
//                             formatter={(value, name) => {
//                               if (name === 'score') return [value, 'Threshold Score'];
//                               if (name === 'userScore') return [value, 'Your Score'];
//                               return [value, name];
//                             }}
//                             labelFormatter={(label) => `Level: ${label}`}
//                           />
//                           <Line
//                             type="monotone"
//                             dataKey="userScore"
//                             stroke={getLineColor(section.section_id)}
//                             strokeWidth={3}
//                             connectNulls={false} // This ensures the line stops at null values
//                             dot={{
//                               fill: getLineColor(section.section_id),
//                               strokeWidth: 2,
//                               r: 6,
//                               stroke: '#fff'
//                             }}
//                             activeDot={{ r: 8, fill: getLineColor(section.section_id) }}
//                             name="Your Score Progression"
//                           />
//                         </LineChart>
//                       </ResponsiveContainer>
//                     </div>

//                     <div className={`p-3 rounded-lg border ${interpretation.color.replace('text', 'bg').replace('500', '50')} border-current`}>
//                       <p className="font-medium">{interpretation.level}</p>
//                       <p className="text-sm mt-1">{interpretation.description}</p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Section Scores Summary */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Section Scores & Interpretation</CardTitle>
//             <CardDescription>
//               Detailed breakdown of each assessment section
//             </CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             {userResult.sections.map((section) => {
//               const interpretation = getSectionInterpretation(section.section_id, section.total_marks);
//               return (
//                 <div key={section.section_id} className="border rounded-lg p-4">
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="flex items-center gap-2">
//                       {getSectionIcon(section.section_id)}
//                       <h3 className="font-semibold">
//                         {section.section_name.split(":")[1].trim()}
//                       </h3>
//                     </div>
//                     <Badge className={getSectionColor(section.section_id)}>
//                       Score: {section.total_marks}
//                     </Badge>
//                   </div>
//                   <div className={interpretation.color}>
//                     <p className="font-medium">{interpretation.level}</p>
//                     <p className="text-sm mt-1">{interpretation.description}</p>
//                   </div>
//                   {interpretation.percentageScore && (
//                     <div className="mt-2">
//                       <p className="text-sm text-gray-600">
//                         Percentage: {interpretation.percentageScore}%
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </CardContent>
//         </Card>

//         {/* Detailed Questions */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Detailed Question Responses</CardTitle>
//             <CardDescription>
//               Individual question responses and scores for each section
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             {userResult.sections.map((section) => (
//               <div key={section.section_id} className="mb-8">
//                 <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//                   {getSectionIcon(section.section_id)}
//                   {section.section_name}
//                   <Badge className="ml-2">Total: {section.total_marks}</Badge>
//                 </h3>
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Question</TableHead>
//                       <TableHead>Response</TableHead>
//                       <TableHead>Score</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {section.questions.map((question) => (
//                       <TableRow key={question.question_id}>
//                         <TableCell className="max-w-md whitespace-pre-line break-words">
//                             {question.question_text}
//                         </TableCell>
//                         <TableCell>
//                           <Badge variant="outline" className="bg-blue-50">
//                             {question.marked_answer}
//                           </Badge>
//                         </TableCell>
//                         <TableCell>
//                           <Badge
//                             className={
//                               question.marks > 0
//                                 ? "bg-green-100 text-green-800 border-green-200"
//                                 : "bg-gray-100 text-gray-800 border-gray-200"
//                             }
//                           >
//                             {question.marks}
//                           </Badge>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             ))}
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// // Helper component for labels
// const Label = ({ children }: { children: React.ReactNode }) => (
//   <p className="text-sm font-medium text-gray-700">{children}</p>
// );

// export default UserResultDetailPage;
"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Calendar,
  FileText,
  AlertCircle,

  TrendingUp,
  Brain,
  Heart,
  Briefcase,
  Shield,
  BarChart3,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  interpretPssScore,
  interpretPhq9Score,
  interpretGad7Score,
  interpretMsqScore,
} from "@/store/corporateAssesmentStoreApi";

interface Interpretation {
  level: string;
  description: string;
  color: string;
  percentageScore?: number;
}

interface Question {
  question_id: number;
  question_text: string;
  marked_answer: string;
  marks: number;
}

interface Section {
  section_id: number;
  section_name: string;
  total_marks: number;
  questions: Question[];
}

interface UserResult {
  user: {
    user_id: number;
    name_of_user: string;
    mobile_no: string;
    email: string;
    created_date: string;
  };
  submission_id: number;
  sections: Section[];
  grand_total: number;
}

const UserResultDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const [userResult, setUserResult] = useState<UserResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [msqCount, setMsqCount] = useState({
    verysatisfied: "0",
    satisfied: "0",
    neutral: "0",
    dissatisfied: "0",
    veryDissatisfied: "0",
  });

  const userId = params.id as string;

  useEffect(() => {
    const fetchUserResult = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/user-result/${userId}`
        );
        setUserResult(response.data);
      } catch (err) {
        setError("Failed to fetch user results");
        console.error("Error fetching user results:", err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserResult();
    }
  }, [userId]);

  useEffect(() => {
  if (userResult?.sections) {
    const section3 = userResult.sections.find(
      (section) => section.section_id === 3
    );

    // Only calculate if section with id 3 exists
    if (section3) {
      const questions = section3.questions || [];

      const VS = questions.filter((q) => q.marks === 3).length.toString();
      const S = questions.filter((q) => q.marks === 2).length.toString();
      const N = questions.filter((q) => q.marks === 4).length.toString();
      const D = questions.filter((q) => q.marks === 1).length.toString();
      const VD = questions.filter((q) => q.marks === 0).length.toString();

      setMsqCount({
        verysatisfied: VS,
        satisfied: S,
        neutral: N,
        dissatisfied: D,
        veryDissatisfied: VD,
      });
    }
  }
}, [userResult]);


  // useEffect(() => {
  //   if (userResult) {
  //     const VS = userResult?.sections
  //       .filter((section) => section.section_id === 3)[0]
  //       .questions.filter((question) => question.marks === 3)
  //       .length.toString();
  //     const S = userResult?.sections
  //       .filter((section) => section.section_id === 3)[0]
  //       .questions.filter((question) => question.marks === 2)
  //       .length.toString();
  //     const N = userResult?.sections
  //       .filter((section) => section.section_id === 3)[0]
  //       .questions.filter((question) => question.marks === 4)
  //       .length.toString();
  //     const D = userResult?.sections
  //       .filter((section) => section.section_id === 3)[0]
  //       .questions.filter((question) => question.marks === 1)
  //       .length.toString();
  //     const VD = userResult?.sections
  //       .filter((section) => section.section_id === 3)[0]
  //       .questions.filter((question) => question.marks === 0)
  //       .length.toString();

  //     setMsqCount({
  //       verysatisfied: VS,
  //       satisfied: S,
  //       neutral: N,
  //       dissatisfied: D,
  //       veryDissatisfied: VD,
  //     });
  //   }
  // }, [userResult]);

  const getSectionInterpretation = (
    sectionId: number,
    score: number
  ): Interpretation => {
    switch (sectionId) {
      case 1: // GAD-7
        return interpretGad7Score(score);
      case 2: // PHQ-9
        return interpretPhq9Score(score);
      case 3: // MSQ
        return interpretMsqScore(score);
      case 4: // PSS
        return interpretPssScore(score);
      default:
        return {
          level: "Unknown",
          description: "No interpretation available for this section.",
          color: "text-gray-500",
        };
    }
  };

  const getSectionIcon = (sectionId: number) => {
    switch (sectionId) {
      case 1:
        return <Brain className="h-5 w-5" />;
      case 2:
        return <Heart className="h-5 w-5" />;
      case 3:
        return <Briefcase className="h-5 w-5" />;
      case 4:
        return <Shield className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getSectionColor = (sectionId: number) => {
    switch (sectionId) {
      case 1:
        return "bg-blue-100 text-blue-800 border-blue-200";
      case 2:
        return "bg-purple-100 text-purple-800 border-purple-200";
      case 3:
        return "bg-green-100 text-green-800 border-green-200";
      case 4:
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Prepare data for radar chart - Filter out MSQ section and create triangular data
  const radarData =
    userResult?.sections
      .filter((section) => section.section_id !== 3) // Remove MSQ section (ID 3)
      .map((section) => {
        const interpretation = getSectionInterpretation(
          section.section_id,
          section.total_marks
        );

        const getSubjectName = (sectionId: number): string => {
          switch (sectionId) {
            case 1:
              return "Anxiety (GAD-7)";
            case 2:
              return "Depression (PHQ-9)";
            case 4:
              return "Stress (PSS)";
            default:
              return `Section ${sectionId}`;
          }
        };

        return {
          subject: getSubjectName(section.section_id),
          fullMark: section.section_id === 4 ? 40 : 21,
          score: section.total_marks,
          level: interpretation.level,
        };
      }) || [];

  // MSQ Job Satisfaction Facets (20 edges)
  const msqFacets = [
    "Ability Utilization",
    "Achievement",
    "Activity",
    "Advancement",
    "Authority",
    "Company Policies",
    "Compensation",
    "Co-workers",
    "Creativity",
    "Independence",
    "Moral Values",
    "Recognition",
    "Responsibility",
    "Security",
    "Social Status",
    "Social Service",
    "Supervision--Human Relations",
    "Supervision--Technical",
    "Variety",
    "Working Conditions",
  ];

  // Prepare MSQ data for the 20-edged polygon radar chart
  const prepareMsqRadarData = () => {
    const msqSection = userResult?.sections.find(
      (section) => section.section_id === 3
    );
    if (!msqSection) return [];

    return msqSection.questions.map((question, index) => {
      const satisfactionLevel = question.marks;

      return {
        subject: msqFacets[index] || `Question ${index + 1}`,
        score: satisfactionLevel + 1,
        fullMark: 4,
        satisfaction: getSatisfactionLabel(satisfactionLevel),
      };
    });
  };

  const getSatisfactionLabel = (score: number): string => {
    switch (score) {
      case 0:
        return "Very Dissatisfied";
      case 1:
        return "Dissatisfied";
      case 2:
        return "Satisfied";
      case 3:
        return "Very Satisfied";
      default:
        return "Not Rated";
    }
  };

  const msqRadarData = prepareMsqRadarData();
  const msqSection = userResult?.sections.find(
    (section) => section.section_id === 3
  );
  const msqInterpretation = msqSection
    ? interpretMsqScore(msqSection.total_marks)
    : null;

  if (loading) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Skeleton className="h-80" />
            <Skeleton className="h-80" />
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (error || !userResult) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">
              Error Loading Results
            </h2>
            <p className="text-gray-600 mb-4">
              {error || "User results not found"}
            </p>
            <Button onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 ">
      <div className="max-w-8xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold">
              Assessment Results
            </h1>
            <p className="">
              Comprehensive analysis of user assessment performance
            </p>
          </div>
          <div className="text-right">
            <Badge variant="secondary" className="text-sm">
              Submission ID: {userResult.submission_id}
            </Badge>
          </div>
        </div>

        {/* User Info Card */}
        <Card className="shadow-sm">
          <CardHeader className="">
            <CardTitle className="flex items-center gap-2 ">
              <User className="h-6 w-6" />
              User Information
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="flex items-center gap-3 p-3  rounded-lg border">
                  <User className="h-5 w-5" />
                  <span className="font-medium ">
                    {userResult.user.name_of_user}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <div className="flex items-center gap-3 p-3 rounded-lg border">
                  <Mail className="h-5 w-5 " />
                  <span
                    className="font-medium break-all"
                    style={{
                      wordBreak: "break-all",
                      overflowWrap: "break-word",
                    }}
                  >
                    {userResult.user.email}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <div className="flex items-center gap-3 p-3 rounded-lg border">
                  <Phone className="h-5 w-5 " />
                  <span className="font-medium ">
                    {userResult.user.mobile_no}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Assessment Date</Label>
                <div className="flex items-center gap-3 p-3  rounded-lg border">
                  <Calendar className="h-5 w-5 " />
                  <span className="font-medium ">
                    {new Date(userResult.user.created_date).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Overview Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {userResult.sections.map((section) => {
            const interpretation = getSectionInterpretation(
              section.section_id,
              section.total_marks
            );
            return (
              <Card
                key={section.section_id}
                className="shadow-sm hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          getSectionColor(section.section_id).split(" ")[0]
                        }`}
                      >
                        {getSectionIcon(section.section_id)}
                      </div>
                      <div>
                        <h3 className="font-semibold  ">
                          {section.section_name.split(":")[1].trim()}
                        </h3>
                        <p className="text-sm   ">
                          Score: {section.total_marks}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Badge
                      className={`${interpretation.color.replace(
                        "text",
                        "bg"
                      )} border-0`}
                    >
                      {interpretation.level}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mental Health Assessment */}
        <Card className="shadow-sm">
          <CardHeader className=" ">
            <CardTitle className="flex items-center gap-2 ">
              <TrendingUp className="h-6 w-6" />
              Mental Health Assessment Overview
            </CardTitle>
            <CardDescription>
              Triangular radar visualization of mental health metrics across key
              dimensions
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} outerRadius="80%">
                  <PolarGrid
                    gridType="polygon"
                    polarRadius={[0, 25, 50, 75, 100]}
                  />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: 14, fontWeight: "bold" }}
                  />
                  <PolarRadiusAxis
                    angle={60}
                    domain={[0, "dataMax"]}
                    tickCount={6}
                  />
                  <Radar
                    name="Assessment Score"
                    dataKey="score"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.6}
                    strokeWidth={2}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* MSQ Detailed Analysis - Larger Section */}
        {msqRadarData.length > 0 && (
          <Card className="shadow-lg border-2">
            <CardHeader className="">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <Briefcase className="h-7 w-7" />
                    Job Satisfaction Analysis (MSQ)
                  </CardTitle>
                  <CardDescription className="text-lg mt-2">
                    Comprehensive 20-facet job satisfaction assessment with
                    detailed satisfaction metrics
                  </CardDescription>
                </div>
                {msqInterpretation && (
                  <div className={`text-right ${msqInterpretation.color}`}>
                    <p className="font-bold text-xl">
                      {msqInterpretation.level}
                    </p>
                    <p className="text-lg font-semibold">
                      Total: {msqSection?.total_marks}/80 (
                      {msqInterpretation.percentageScore}%)
                    </p>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {/* Large MSQ Radar Chart */}
              <div className="h-[700px] mb-8">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart
                    data={msqRadarData}
                    outerRadius="85%"
                    margin={{ top: 80, right: 80, bottom: 80, left: 80 }}
                  >
                    <PolarGrid
                      gridType="polygon"
                      stroke="#d1d5db"
                      strokeWidth={1.5}
                      fill="white"
                      fillOpacity={0.9}
                    />

                    <PolarAngleAxis
                      dataKey="subject"
                      tick={(props: any) => {
                        const { x, y, payload, index } = props;
                        const angle = (index * 360) / msqRadarData.length;
                        let textAnchor = "middle";
                        let dy = 10;

                        if (angle > 45 && angle < 135) {
                          textAnchor = "start";
                          dy = 8;
                        } else if (angle > 225 && angle < 315) {
                          textAnchor = "end";
                          dy = 8;
                        }

                        return (
                          <text
                            x={x}
                            y={y}
                            dy={dy}
                            fontSize={11}
                            fill="#1f2937"
                            textAnchor={textAnchor}
                            className="font-semibold"
                          >
                            {payload.value}
                          </text>
                        );
                      }}
                    />

                    <PolarRadiusAxis
                      domain={[0, 4]}
                      tickCount={5}
                      angle={90}
                      axisLine={false}
                      tick={(props: any) => {
                        const { x, y, payload } = props;
                        let fillColor, text;

                        switch (payload.value) {
                          case 0:
                            text = "Very Dissatisfied";
                            fillColor = "#ef4444";
                            break;
                          case 1:
                            text = "Dissatisfied";
                            fillColor = "#f59e0b";
                            break;
                          case 2:
                            text = "Satisfied";
                            fillColor = "#3b82f6";
                            break;
                          case 3:
                            text = "Very Satisfied";
                            fillColor = "#10b981";
                            break;
                          default:
                            // hide neutral (0) safely
                            return <text />;
                        }

                        return (
                          <text
                            x={x}
                            y={y}
                            dy={-12}
                            fill={fillColor}
                            fontSize={12}
                            textAnchor="end"
                            fontWeight="bold"
                          >
                            {text}
                          </text>
                        );
                      }}
                    />

                    <Radar
                      name="Satisfaction Level"
                      dataKey="score"
                      stroke="#059669"
                      fill="#059669"
                      fillOpacity={0.3}
                      strokeWidth={3}
                      dot={(props: any) => {
                        const { cx, cy, payload, index } = props;

                        if (cx === null || cy === null) {
                          return <circle r={0} />;
                        }

                        let fillColor;
                        switch (payload.score) {
                          case 0:
                            fillColor = "#ef4444";
                            break;
                          case 1:
                            fillColor = "#f59e0b";
                            break;
                          case 2:
                            fillColor = "#3b82f6";
                            break;
                          case 3:
                            fillColor = "#10b981";
                            break;
                          default:
                            fillColor = "#6b7280";
                        }

                        return (
                          <circle
                            key={`dot-${index}`}
                            cx={cx}
                            cy={cy}
                            r={8}
                            fill={fillColor}
                            stroke="#ffffff"
                            strokeWidth={3}
                          />
                        );
                      }}
                    />

                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Enhanced Satisfaction Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Satisfaction Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Satisfaction Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          label: "Very Satisfied",
                          count: msqCount.verysatisfied,
                          color: "bg-green-500",
                          textColor: "text-green-800",
                          bgColor: "bg-green-50",
                        },
                        {
                          label: "Satisfied",
                          count: msqCount.satisfied,
                          color: "bg-blue-500",
                          textColor: "text-blue-800",
                          bgColor: "bg-blue-50",
                        },
                        // { label: "Neutral", count: msqCount.neutral, color: "bg-gray-500", textColor: "text-gray-800", bgColor: "bg-gray-50" },
                        {
                          label: "Dissatisfied",
                          count: msqCount.dissatisfied,
                          color: "bg-yellow-500",
                          textColor: "text-yellow-800",
                          bgColor: "bg-yellow-50",
                        },
                        {
                          label: "Very Dissatisfied",
                          count: msqCount.veryDissatisfied,
                          color: "bg-red-500",
                          textColor: "text-red-800",
                          bgColor: "bg-red-50",
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className={`p-4 rounded-lg border `}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-3 h-3 rounded-full ${item.color}`}
                              ></div>
                              <span
                                className={`font-semibold ${item.textColor}`}
                              >
                                {item.label}
                              </span>
                            </div>
                            <Badge
                              variant="secondary"
                              className="text-lg font-bold"
                            >
                              {item.count} facets
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Interpretation & Guide */}
                <Card>
                  <CardHeader>
                    <CardTitle>Interpretation Guide</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4  rounded-lg border border-blue-200">
                      <h4 className="font-semibold  mb-2">
                        Overall Assessment
                      </h4>
                      <p className=" text-sm">
                        {msqInterpretation?.description}
                      </p>
                    </div>
                    <div className="p-4  rounded-lg border">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-4 h-4 bg-indigo-600 rounded-sm opacity-20"></div>
                        <span className="text-sm font-medium text-gray-700">
                          Shaded Area
                        </span>
                      </div>
                      <p className=" text-sm">
                        Represents the overall satisfaction pattern across all
                        20 job facets. Larger areas indicate more consistent
                        satisfaction levels.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        )}
        {/* Detailed Questions Section */}
        <Card className="shadow-sm">
          <CardHeader className="">
            <CardTitle className="flex items-center gap-2 ">
              <FileText className="h-6 w-6" />
              Detailed Question Responses
            </CardTitle>
            <CardDescription>
              Complete breakdown of individual question responses and scoring
              across all assessment sections
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {userResult.sections.map((section) => (
              <div key={section.section_id} className="mb-12 last:mb-0">
                <div className="flex items-center justify-between mb-6 p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    {getSectionIcon(section.section_id)}
                    <h3 className="text-xl font-bold ">
                 {(section?.section_id === 4 && msqRadarData?.length <= 0) ? "Section 3 : Perceived Stress Scale (PSS)" : section.section_name }
                    </h3>
                  </div>
                  <Badge
                    className={`text-lg px-4 py-2 ${getSectionColor(
                      section.section_id
                    )}`}
                  >
                    Total Score: {section.total_marks}
                  </Badge>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/2 font-bold">
                        Question
                      </TableHead>
                      <TableHead className="font-bold">Response</TableHead>
                      <TableHead className="font-bold">Score</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {section.questions.map((question) => (
                      <TableRow
                        key={question.question_id}
                        className=""
                      >
                        <TableCell className="max-w-md whitespace-pre-line break-words font-medium">
                          {question.question_text}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className=""
                          >
                            {question.marked_answer}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              question.marks > 0
                                ? "bg-green-100 text-green-800 border-green-200 font-bold"
                                : "bg-gray-100 text-gray-800 border-gray-200 font-bold"
                            }
                          >
                            {question.marks}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Helper component for labels
const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm font-medium text-gray-700 mb-2">{children}</p>
);

export default UserResultDetailPage;
