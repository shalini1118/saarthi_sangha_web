
"use client";

import React, { useState, useMemo } from "react"; // Import useState and useMemo
import { motion, AnimatePresence } from "framer-motion"; // Import AnimatePresence
import { MentorCard } from "@/components/mentors/MentorCard1";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button"; // Import Button
import { mentors } from "@/lib/mentorData";
interface WellnessProvider {
  wellness_provider_id: number;
  user_id: number;
  provider_type: string;
  fname: string;
  lname: string;
  gender: string;
  date_of_birth: string | null;
  profile_image: string | null;
  specialties: string;
  year_of_experience: number;
  degree: string;
  qualification: string;
  profile_tagline: string;
  fee_amount: string;
  discount_fee_amount: string;
  brief_introduction: string;
  session_completed: number | null;
  display_rating: number | null;
  is_active: boolean;
  created_date: string;
  created_by: number;
  modified_date: string | null;
  modified_by: number | null;
  role_id: number;
  registration_no: string;
  user_type: string;
  mobile_no: string;
  email: string;
  password: string;
  registration_device: string | null;
  device_id: string | null;
  auth_token: string | null;
}
const MENTORS_PER_PAGE = 8; 
interface InternalProps {
  data: WellnessProvider[];
}
export function Internal({ data }: InternalProps) {
  const [visibleCount, setVisibleCount] = useState(MENTORS_PER_PAGE);
  const onPlatformPsychologists = useMemo(
    () => mentors.filter((m) => 
      (m.role === "Psychologist" || m.role === "Clinical Nutritionist & Health Coach") && m.isExternal === false
    ),
    [] // Empty dependency array means this only runs once
  );


  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + MENTORS_PER_PAGE);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Card className="bg-white p-8">
        <div className="text-center md:text-left mb-8">
          <h2 className="text-3xl font-bold"> Psychologists on Saarthi Sangha </h2>
          <p className="text-muted-foreground">
            Choose and book directly with one of our trusted and verified professionals.
          </p>
        </div>

        {/* The main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {/* ✅ Wrap the list in AnimatePresence for smooth exit/enter animations */}
          <AnimatePresence>
            {data.map((mentor) => (
              <motion.div
                key={mentor.wellness_provider_id}
                layout // This tells Framer Motion to animate layout changes
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <MentorCard mentor={mentor} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visibleCount < onPlatformPsychologists.length && (
          <div className="mt-12 text-center">
            <Button 
              size="lg" 
              className="h-12 text-lg px-8" 
              onClick={handleLoadMore}
            >
              Load More
            </Button>
          </div>
        )}
      </Card>
    </motion.div>
  );
};