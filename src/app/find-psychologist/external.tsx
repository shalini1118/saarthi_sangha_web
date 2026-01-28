"use client";

import React, { useState} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mentors } from "@/lib/mentorData";
import { MentorCard } from "@/components/mentors/MentorCard1";
const MENTORS_PER_PAGE = 4;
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
interface InternalProps {
  data: WellnessProvider[];
}
export function External({ data }: InternalProps) {
  const [visibleCount, setVisibleCount] = useState(MENTORS_PER_PAGE);
  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + MENTORS_PER_PAGE);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Card className="bg-white p-8">
        <div className="text-center md:text-left mb-4">
          <h2 className="text-3xl font-bold">External Psychologist</h2>
          <p className="text-muted-foreground mt-4 max-w-3xl">
            Choose and book directly with one of our trusted and verified
            professionals.
          </p>
        </div>

        {/* Mentor grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-4">
          <AnimatePresence>
            {data.map((mentor) => (
              <motion.div
                key={mentor.wellness_provider_id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <MentorCard
                  mentor={{
                    ...mentor,
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More button */}
        {visibleCount <
          mentors.filter((m) => m.role === "Psychologist" && m.isExternal)
            .length && (
          <div className="mt-12 text-center">
            <Button
              size="lg"
              className="h-12 text-lg px-8"
              onClick={handleLoadMore}
              variant="outline"
            >
              Show More Mentors
            </Button>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
