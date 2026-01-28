import React from 'react';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AnimatePresence, motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { User, Mail, Trophy, Briefcase, Phone, IdCard, AlertCircle, CheckCircle, AlertTriangle, Info, Share, Brain, Heart, TrendingUp } from "lucide-react";
import useAssessmentStore from "@/store/corporateAssesmentStoreApi-new";
import DownloadAnswersButton from "./donloadAnswer";
import AssessmentRadarChart from './AssessmentRadarChart';

const getSeverityColor = (level: string) => {
  if (
    level.includes("Severe") ||
    level.includes("High") ||
    level.includes("Very Low")
  ) {
    return "#ef4444";
  } else if (level.includes("Moderate") || level.includes("Low")) {
    return "#f59e0b";
  } else if (level.includes("Mild")) {
    return "#3b82f6";
  } else {
    return "#10b981";
  }
};

const getSeverityIcon = (level: string) => {
  if (
    level.includes("Severe") ||
    level.includes("High") ||
    level.includes("Very Low")
  ) {
    return <AlertCircle className="h-4 w-4 text-red-500" />;
  } else if (level.includes("Moderate") || level.includes("Low")) {
    return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
  } else if (level.includes("Mild")) {
    return <Info className="h-4 w-4 text-blue-500" />;
  } else {
    return <CheckCircle className="h-4 w-4 text-green-500" />;
  }
};

const ResultsSummary = () => {
  const {
    userInfo,
    sectionsData,
    interpretGad7Score,
    interpretPhq9Score,
    // interpretMsqScore,
    interpretPssScore,
  } = useAssessmentStore();

  // Helper function to get the appropriate interpretation based on section
  const getSectionInterpretation = (sectionId: number, score: number) => {
    switch (sectionId) {
      case 1: // GAD-7
        return interpretGad7Score(score);
      case 2: // PHQ-9
        return interpretPhq9Score(score);
      // case 3: // MSQ
      //   return interpretMsqScore(score);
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

  // Calculate all scores with proper max values
  const sectionScores = sectionsData.map((section) => {
    const score = useAssessmentStore
      .getState()
      .calculateSectionScore(section.id);
    const interpretation = getSectionInterpretation(section.id, score);
    
    // Set proper max scores for each assessment type
    let maxScore = 0;
    let sectionType = "";
    
    switch(section.id) {
      case 1: // GAD-7
        maxScore = 21;
        sectionType = "GAD-7";
        break;
      case 2: // PHQ-9
        maxScore = 27;
        sectionType = "PHQ-9";
        break;
      // case 3: // MSQ
      //   maxScore = 80;
      //   sectionType = "MSQ";
      //   break;
      case 4: // PSS
        maxScore = 40;
        sectionType = "PSS";
        break;
      default:
        maxScore = 100;
        sectionType = "Unknown";
    }

    return {
      id: section.id,
      title: section.title.split(":")[1]?.trim() || section.title,
      sectionType,
      fullTitle: section.title,
      score,
      maxScore,
      interpretation,
      color: getSeverityColor(interpretation.level),
    };
  });

  // Prepare data for the Radar Chart with proper max values
  const radarChartData = sectionScores.map((section) => ({
    subject: section.sectionType,
    score: section.score,
    max: section.maxScore, // This now has the correct max for each assessment
    severity: section.interpretation.level,
    fill: section.color,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-full  mx-auto p-4 md:p-6 space-y-6"
    >
      {/* Header Card */}
      <Card className="shadow-lg border-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <CardHeader className="pb-4 md:pb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <CardTitle className="text-2xl md:text-3xl font-bold flex items-center gap-2">
                <Trophy className="h-6 w-6 md:h-8 md:w-8 text-yellow-300" /> Wellness
                Assessment Results
              </CardTitle>
              <CardDescription className="text-blue-100 text-sm md:text-lg mt-1 md:mt-2">
                Comprehensive analysis of your mental wellbeing and job
                satisfaction
              </CardDescription>
            </div>
            <div className="flex gap-2 flex-wrap">
              <DownloadAnswersButton/>
              <Button
                variant="outline"
                size="sm"
                className="bg-white/10 hover:bg-white/20 border-white text-white text-xs md:text-sm"
              >
                <Share className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" /> Share
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      {/* Disclaimer */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 md:p-4 rounded-md shadow-sm">
        <p className="text-xs md:text-sm text-yellow-800">
          <strong>Disclaimer:</strong> The scores on the following self-assessment do not reflect any particular diagnosis or course of treatment. They are meant as a tool to help assess your level of stress. If you have any further concerns about your current well being, you may contact your doctor/Counsellor and talk confidentially to one of our specialists.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* User Info Card */}
        <Card className="lg:col-span-1 shadow-md">
          <CardHeader className="bg-gray-50 pb-3 md:pb-4">
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <User className="h-4 w-4 md:h-5 md:w-5 text-blue-600" /> Participant Information
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3 md:pt-4 space-y-3 md:space-y-4">
            <div className="flex items-center gap-2 md:gap-3">
              <Briefcase className="h-4 w-4 md:h-5 md:w-5 text-purple-600 flex-shrink-0" />
              <div>
                <p className="text-xs md:text-sm text-gray-500">Company</p>
                <p className="font-medium text-sm md:text-base">{userInfo.companyName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <IdCard className="h-4 w-4 md:h-5 md:w-5 text-purple-600 flex-shrink-0" />
              <div>
                <p className="text-xs md:text-sm text-gray-500">Employee ID</p>
                <p className="font-medium text-sm md:text-base">{userInfo.employeeId}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <User className="h-4 w-4 md:h-5 md:w-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-xs md:text-sm text-gray-500">Name</p>
                <p className="font-medium text-sm md:text-base">{userInfo.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <Mail className="h-4 w-4 md:h-5 md:w-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-xs md:text-sm text-gray-500">Email</p>
                <p className="font-medium text-sm md:text-base">{userInfo.email}</p>
              </div>
            </div>
            {userInfo.phone && (
              <div className="flex items-center gap-2 md:gap-3">
                <Phone className="h-4 w-4 md:h-5 md:w-5 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-xs md:text-sm text-gray-500">Phone</p>
                  <p className="font-medium text-sm md:text-base">{userInfo.phone}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Use the new Radar Chart component */}
        <div className="lg:col-span-2">
          <AssessmentRadarChart data={radarChartData} />
        </div>
      </div>

      {/* Section Scores Card - Mobile Friendly Table */}
      <Card className="shadow-md">
        <CardContent className="p-3 md:p-6">
          <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-gray-800">
            Assessment Results by Section:
          </h3>
          <div className="relative">
            <div className="overflow-x-auto">
              <Table className="min-w-full">
                <TableCaption className="text-xs md:text-sm">
                  Detailed results for each assessment section with severity interpretation.
                </TableCaption>
                <TableHeader>
                  <TableRow className="bg-gray-100">
                    <TableHead className="py-2 px-2 md:py-3 md:px-4 text-left text-xs md:text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Assessment
                    </TableHead>
                    <TableHead className="py-2 px-2 md:py-3 md:px-4 text-center text-xs md:text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Severity Level
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence mode="wait">
                    {sectionsData.map((section) => {
                      const score = useAssessmentStore
                        .getState()
                        .calculateSectionScore(section.id);
                      const interpretation = getSectionInterpretation(
                        section.id,
                        score
                      );

                      return (
                        <motion.tr
                          key={section.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="border-b last:border-b-0 hover:bg-gray-50"
                        >
                          <TableCell className="py-3 px-2 md:py-4 md:px-4">
                            <div className="font-medium text-gray-900 text-sm md:text-base">
                              {section.title.split(":")[1]?.trim() || section.title}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              {section.title.includes("GAD-7") &&
                                "Generalized Anxiety Disorder Screener"}
                              {section.title.includes("PHQ-9") &&
                                "Patient Health Questionnaire-9"}
                              {section.title.includes("MSQ") &&
                                "Employee Satisfaction Questionnaire"}
                              {section.title.includes("PSS") &&
                                "Perceived Stress Scale"}
                            </p>
                          </TableCell>
                          <TableCell className="py-3 px-2 md:py-4 md:px-4 text-center">
                            <Badge
                              className="text-xs md:text-sm font-semibold py-1 px-2 flex items-center justify-center gap-1 mx-auto max-w-[120px] md:max-w-none"
                              variant="outline"
                              style={{
                                backgroundColor: `${getSeverityColor(interpretation.level)}20`,
                                borderColor: getSeverityColor(interpretation.level),
                                color: getSeverityColor(interpretation.level),
                              }}
                            >
                              {getSeverityIcon(interpretation.level)}
                              <span className="truncate">{interpretation.level}</span>
                            </Badge>
                          </TableCell>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Results Card */}
      <Card className="shadow-md">
        <CardHeader className="bg-gray-50 p-4 md:p-6">
          <CardTitle className="text-lg flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-600" /> Detailed Assessment Results
          </CardTitle>
          <CardDescription className="text-sm md:text-base">
            Breakdown of each assessment section with scores and interpretations
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {sectionScores.map((section) => {
            const percentage = Math.round(
              (section.score / section.maxScore) * 100
            );

            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: section.id * 0.1 }}
                className="p-3 md:p-4 border rounded-lg bg-white shadow-sm"
              >
                <div className="flex justify-between items-start mb-3 md:mb-4">
                  <h3 className="font-semibold text-gray-800 text-sm md:text-base">
                    {section.title}
                  </h3>
                  <Badge
                    className="py-1 px-2 flex items-center gap-1 text-xs"
                    variant="outline"
                    style={{
                      backgroundColor: `${section.color}20`,
                      borderColor: section.color,
                      color: section.color,
                    }}
                  >
                    {getSeverityIcon(section.interpretation.level)}
                    <span className="hidden xs:inline">{section.interpretation.level}</span>
                  </Badge>
                </div>

                <div className="mb-3 md:mb-4">
                  <div className="flex justify-between text-xs md:text-sm text-gray-600 mb-1">
                    <span>Assessment Score</span>
                    <span>
                      {section.score} / {section.maxScore}
                    </span>
                  </div>
                  <Progress
                    value={percentage}
                    className="h-2"
                    style={{
                      backgroundColor: "#e5e7eb",
                      ["--progress-indicator" as any]: section.color,
                    }}
                  />
                </div>

                <p className="text-xs md:text-sm text-gray-700 bg-gray-50 p-2 md:p-3 rounded-md">
                  {section.interpretation.description}
                </p>
              </motion.div>
            );
          })}
        </CardContent>
      </Card>

      {/* Recommendations Card */}
      <Card className="shadow-md border-0 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader className="p-4 md:p-6">
          <CardTitle className="text-lg flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" /> Personalized Recommendations
          </CardTitle>
          <CardDescription className="text-sm md:text-base">
            Based on your assessment results, here are some suggestions for improving your wellbeing
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0 px-4 md:px-6 pb-4 md:pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {sectionScores.map((section) => {
              const getRecommendation = () => {
                if (
                  section.interpretation.level.includes("Severe") ||
                  section.interpretation.level.includes("Very Low")
                ) {
                  return "Consider seeking professional support and implementing daily stress-reduction techniques.";
                } else if (
                  section.interpretation.level.includes("Moderate") ||
                  section.interpretation.level.includes("Low")
                ) {
                  return "Practice mindfulness and self-care routines to improve your current state.";
                } else {
                  return "Maintain your current healthy habits and continue monitoring your wellbeing.";
                }
              };

              return (
                <div
                  key={section.id}
                  className="bg-white p-3 md:p-4 rounded-lg shadow-sm"
                >
                  <h4 className="font-medium text-gray-800 mb-1 md:mb-2 text-sm md:text-base">
                    {section.title}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-700">{getRecommendation()}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2 pt-0 px-4 md:px-6 pb-4 md:pb-6">
          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
            <TrendingUp className="h-3 w-3 md:h-4 md:w-4 text-green-500" />
            <span>
              Regular assessment every 3-6 months is recommended to track progress
            </span>
          </div>
          {/* <Button className="mt-2 bg-blue-600 hover:bg-blue-700 text-xs md:text-sm">
            Schedule Follow-up Assessment
          </Button> */}
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ResultsSummary;