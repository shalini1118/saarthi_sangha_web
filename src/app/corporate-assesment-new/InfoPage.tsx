import React from 'react';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';

import { 
  ArrowRight, 
  CheckCircle, 
  Brain, 
  Heart, 
  Users, 
  Shield,
  BarChart3,
  Clock,
  Eye,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import useAssessmentStore from '@/store/corporateAssesmentStoreApi-new';

const InfoPage = () => {
  const { goToUserForm , } = useAssessmentStore();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
//  const scrollToContent = () => {
//     document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
//   };
  return (
    <div className="p-0 m-0  ">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-full px-6 lg:px-28  mx-auto w-full"
      >
        {/* Header Section */}
        <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 transform skew-y-3 -translate-y-16"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 pt-16 pb-12 sm:px-6 lg:px-8 lg:pt-24 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mb-6">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Welcome to Your Mental Health
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> Assessment</span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Take a moment for yourself — this assessment is your gateway to understanding key areas of your mental well-being and workplace experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10"
            >
              <Button
                // onClick={scrollToContent}\
                onClick={()=>goToUserForm()}
                variant="outline"
                className="rounded-full border-gray-300 bg-white/80 backdrop-blur-sm"
                size="lg"
              >
                Begin Assessment
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 lg:gap-8" id="main-content">
          {/* Main Content Card */}
          <Card className="lg:col-span-2 shadow-xl border-0 overflow-hidden w-full">
            <div className="h-40 sm:h-48 bg-cover bg-center" style={{ backgroundImage: 'url(/images/office.jpg)' }}></div>
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" /> Assessment Overview
              </CardTitle>
              <CardDescription className="text-base sm:text-lg">
                Think of this as a personalized snapshot that helps you and your organization foster a healthier, happier work environment.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <motion.div variants={itemVariants}>
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" /> What to Expect:
                  </h3>
                  <p className="text-gray-700">
                    This assessment is divided into <span className="font-semibold">4 focused sections</span>, each designed to capture different aspects of your mental health and job satisfaction.
                  </p>
                </motion.div>

                <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Brain className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base">Generalized Anxiety (GAD-7)</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600">Get a clear picture of your anxiety levels and how they might be impacting you.</p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-purple-100 p-2 rounded-full">
                        <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base">Depression Screening (PHQ-9)</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600">Explore signs of depression with thoughtful questions that matter.</p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-green-100 p-2 rounded-full">
                        <Users className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base">Job Satisfaction (MSQ)</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600">Reflect on how fulfilled and satisfied you feel in your role.</p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-orange-100 p-2 rounded-full">
                        <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600" />
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base">Perceived Stress (PSS)</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600">Understand your personal stress perceptions and coping strategies.</p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" /> How It Works:
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm sm:text-base">
                    <li>You&apos;ll answer multiple-choice questions, carefully designed to provide meaningful insights.</li>
                    <li>To keep things simple and focused, you&apos;ll see up to <span className="font-semibold">4 questions per page</span>—making it easier to move through at your own pace.</li>
                    <li>Your responses will produce scores for each section plus an overall score, all aimed at helping you understand and enhance your mental health and work satisfaction.</li>
                  </ul>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2">
                    <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-600" /> Your Privacy Matters
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base">
                    Everything you share is confidential and used solely to support wellness efforts within your workplace. Your honest participation is invaluable and deeply appreciated.
                  </p>
                </motion.div>

                <motion.div variants={itemVariants} className="text-center py-4">
                  <p className="text-gray-600 italic text-sm sm:text-base">
                    Thank you for taking this important step toward greater well-being. Let&apos;s get started!
                  </p>
                </motion.div>
              </motion.div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={()=>goToUserForm()}
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                Begin Assessment
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardFooter>
          </Card>

          {/* Sidebar Cards - Will stack below on mobile */}
          <div className="flex flex-col gap-6 lg:gap-8">
            <Card className="shadow-xl border-0 overflow-hidden w-full">
              <div className="h-32 bg-cover bg-center" style={{ backgroundImage: 'url(/images/test.jpg)' }}></div>
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" /> Assessment Duration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm sm:text-base">This assessment typically takes 10-15 minutes to complete. You can pause and resume at any time.</p>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0 overflow-hidden w-full">
              <div className="h-32 bg-cover bg-center" style={{ backgroundImage: 'url(/images/result.jpg)' }}></div>
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" /> Your Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm sm:text-base">After completion, you&apos;ll receive a personalized report with insights and resources tailored to your assessment results.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InfoPage;