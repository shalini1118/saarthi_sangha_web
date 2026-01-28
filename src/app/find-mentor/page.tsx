"use client";

import { useState, useEffect } from "react";
import { mentors as allMentors, Mentor, MentorRole } from "@/lib/mentorData";
import { MentorCard } from "@/components/mentors/MentorCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MentorshipBy } from "@/components/mentorship-provide";

const roles: MentorRole[] = [
  "Psychologist",
  "Counsellor",
  "Therapist",
  "Life Coach",
  'Mentor'
];

export default function FindMentorPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<MentorRole | "All">("Mentor");
  const [filteredMentors, setFilteredMentors] = useState<Mentor[]>(allMentors);

  useEffect(() => {
    let result = allMentors;

    // Filter by role
    if (selectedRole !== "All") {
      result = result.filter((mentor) => mentor.role === selectedRole);
    }

    // Filter by search term
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      result = result.filter(
        (mentor) =>
          mentor.name.toLowerCase().includes(lowercasedTerm) ||
          mentor.specialties.some((s) =>
            s.toLowerCase().includes(lowercasedTerm)
          ) ||
          mentor.bio.toLowerCase().includes(lowercasedTerm)
      );
    }
    setFilteredMentors(result);
  }, [searchTerm, selectedRole]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#AEDFF7] to-[#E0F7FA] ">
      <Header/>
      <MentorshipBy/>
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-12 sm:py-16 relative z-10">
          {/* ====== Page Header ====== */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-[#333333] leading-tight">
              Find Your Perfect {selectedRole}
            </h1>
            <p className="mt-3 max-w-lg mx-auto text-base text-[#666666]">
              Connect with qualified professionals who can guide you on your
              wellness journey
            </p>
          </motion.div>

          {/* ====== Filter & Search Controls ====== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 mb-8 sticky top-16 bg-white/95 backdrop-blur-sm z-20 p-4 rounded-xl shadow-sm border border-[#E0F7FA]"
          >
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#666666]" />
              <Input
                type="text"
                placeholder="Search mentors..."
                className="pl-9 h-10 text-sm border-[#B8E0D2] focus:border-[#6EC1E4] focus:ring-1 focus:ring-[#6EC1E4]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={selectedRole}
              onChange={(e) =>
                setSelectedRole(e.target.value as MentorRole | "All")
              }
              className="h-10 px-3 py-2 text-sm border border-[#B8E0D2] rounded-md focus:outline-none focus:ring-1 focus:ring-[#6EC1E4] focus:border-[#6EC1E4] text-[#333333] bg-white"
            >
              <option value="All">All Specialties</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </motion.div>

       

          {/* ====== Mentors Grid ====== */}
          {filteredMentors.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredMentors.map((mentor) => (
                <MentorCard key={mentor.id} mentor={mentor} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white rounded-2xl shadow-md"
            >
              <p className="text-xl text-[#666666]">
                No mentors found. Try adjusting your search or filters.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedRole("All");
                }}
                className="mt-4 px-6 py-2 bg-[#6EC1E4] text-white rounded-lg hover:bg-[#5ab0d1] transition-colors"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>

  
      <Footer/>
    </div>
  );
}
