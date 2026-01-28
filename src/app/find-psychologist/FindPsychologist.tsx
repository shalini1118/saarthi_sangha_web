// src/app/find-psychologist/page.tsx
"use client";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { External } from "./external";
import { Internal } from "./internal";
import { useEffect, useState } from "react";
import axios from "axios";
import { MentorshipBy } from "@/components/mentorship-provide";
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

export default function FindPsychologistPage() {
  const [member, setMembers] = useState<WellnessProvider[]>([]);
  useEffect(() => {
    // const cached = sessionStorage.getItem("wellnessProviders");
    // if (cached) {
    //   setMembers(JSON.parse(cached));
    // } else {
      fetchMembers();
    // }
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/wellnessProvider/getWellnessProviderList`
      );
      if (res.status === 200) {
        setMembers(res.data.data.wplist);
        sessionStorage.setItem("wellnessProviders", JSON.stringify(res.data.data.wplist));
      }
    } catch (error) {
      console.log(error)
    }
  };

  const internal = member.filter((m) => m.provider_type === "Internal").sort((a, b) => a.wellness_provider_id - b.wellness_provider_id);
  const external = member.filter((m) => m.provider_type === "External").sort((a, b) => a.wellness_provider_id - b.wellness_provider_id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#AEDFF7] to-[#E0F7FA]">
      <Header />
      <MentorshipBy/>
      <div className=" py-10 px-4 sm:px-6 md:px-10 lg:px-28 xl:px-28 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Find a Psychologist
          </h1>
          <p className="mt-4 max-w-6xl mx-auto text-lg text-muted-foreground">
            Choose the path that feels right for you. Select a specific
            professional or let us find the best match for your needs.
          </p>
        </motion.div>

        {/* Section 1: On-Platform Psychologists */}
        <section className="mb-10">
          <Internal data={internal}/>
        </section>

        {/* Section 2: External Psychologist Booking */}
        <section>
          <External data={external} />
        </section>
      </div>
      <Footer />
    </div>
  );
}
