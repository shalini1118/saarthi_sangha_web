// --- Main App Component (App.tsx or pages/index.tsx) ---
'use client'
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useAssessmentStore from '@/store/corporateAssesmentStore';
import InfoPage from '../InfoPage';
import UserForm from '../UserForm';
import AssessmentSection from '../AssessmentSection';
import ResultsSummary from '../ResultsSummary';
import AssessmentSelection from '../AssessmentSelection';

export default function Assessment() {
  const { currentSectionIndex, sectionsData } = useAssessmentStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="">
      <AnimatePresence mode="wait">
        {currentSectionIndex === -1 && (
          <motion.div
            key="infoPage"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <InfoPage />
          </motion.div>
        )}

        {currentSectionIndex === 0 && (
          <motion.div
            key="userForm"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <UserForm />
          </motion.div>
        )}

        {currentSectionIndex >= 2 && currentSectionIndex <= 5 && (
          <motion.div
            key={`section-${currentSectionIndex -1}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <AssessmentSection
              sectionData={sectionsData[currentSectionIndex - 2]}
              sectionIndex={currentSectionIndex-1}
            />
          </motion.div>
        )}

        {currentSectionIndex === 6 && (
          <motion.div
            key="resultsSummary"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <ResultsSummary />
          </motion.div>
        )}
        {currentSectionIndex === 1 && (
          <motion.div
            key="resultsSummary"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <AssessmentSelection />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}