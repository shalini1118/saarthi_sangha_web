'use client'
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useAssessmentStore from '@/store/corporateAssesmentStoreApi-new';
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

  // const resultsIndex = sectionsData.length + 1; // -1=Info, 0=UserForm, 1=Selection, 2..N+1=sections
  // console.log('Current Section Index:', currentSectionIndex);
  // console.log('Sections Data Length:', sectionsData.length);
  // console.log('Results Index:', resultsIndex);
  // console.log('Sections Data:', sectionsData);

  return (
    <div>
      <AnimatePresence mode="wait">
        {currentSectionIndex === -1 && (
          <motion.div key="infoPage" variants={containerVariants} initial="hidden" animate="visible" exit="hidden">
            <InfoPage />
          </motion.div>
        )}

        {currentSectionIndex === 0 && (
          <motion.div key="userForm" variants={containerVariants} initial="hidden" animate="visible" exit="hidden">
            <UserForm />
          </motion.div>
        )}

        {currentSectionIndex === 1 && (
          <motion.div key="assessmentSelection" variants={containerVariants} initial="hidden" animate="visible" exit="hidden">
            <AssessmentSelection />
          </motion.div>
        )}

        {/* Dynamically render all assessment sections */}
        {currentSectionIndex >= 2  && (
          <motion.div
            key={`section-${currentSectionIndex}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <AssessmentSection
              sectionData={sectionsData[currentSectionIndex - 2]}
              sectionIndex={currentSectionIndex - 1}
            />
          </motion.div>
        )}

        {/* Results summary should come after last section */}
        {currentSectionIndex === 5 && (
          <motion.div key="resultsSummary" variants={containerVariants} initial="hidden" animate="visible" exit="hidden">
            <ResultsSummary />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}