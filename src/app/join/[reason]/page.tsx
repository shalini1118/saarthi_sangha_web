// src/app/join/[reason]/page.tsx
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  HeartHandshake,
  Stethoscope,
  Briefcase,
  PenSquare,
  // Gift,
  CheckCircle,
  HelpCircle,
} from "lucide-react";
import type { LucideProps } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import axios from "axios";
import { MentorshipBy } from "@/components/mentorship-provide";

type ReasonKey =
  | "become-a-mentor"
  | "join-as-a-counselor"
  | "volunteer-with-us"
  | "share-your-story"
  // | "donate-and-support"
  | "default";

const pageContent: Record<
  ReasonKey,
  {
    Icon: React.FC<LucideProps>;
    title: string;
    description: string;
    messagePlaceholder: string;
  }
> = {
  "become-a-mentor": {
    Icon: Briefcase,
    title: "Become a Mentor",
    description:
      "Share your experience and guide others. We're looking for passionate individuals to join our mentorship program.",
    messagePlaceholder:
      "Tell us about your background and why you'd like to be a mentor...",
  },
  "join-as-a-counselor": {
    Icon: Stethoscope,
    title: "Join as a Counselor",
    description:
      "Are you a licensed professional? Join our network to provide expert support and make a real impact.",
    messagePlaceholder:
      "Please share your qualifications, specializations, and why you're a good fit...",
  },
  "volunteer-with-us": {
    Icon: HeartHandshake,
    title: "Volunteer With Us",
    description:
      "Our community thrives on the support of volunteers. Lend your skills and time to help us grow.",
    messagePlaceholder:
      "Let us know how you'd like to contribute and what skills you can bring...",
  },
  "share-your-story": {
    Icon: PenSquare,
    title: "Share Your Story",
    description:
      "Your story of resilience can inspire others. Share your experience with our community in a safe space.",
    messagePlaceholder:
      "Feel free to share your story here. Let us know if you wish to remain anonymous...",
  },
  // "donate-and-support": {
  //   Icon: Gift,
  //   title: "Donate & Support",
  //   description:
  //     "Your contribution helps us maintain our platform and support our community. Every bit helps.",
  //   messagePlaceholder:
  //     "If you have specific questions about donations, please let us know...",
  // },
  default: {
    Icon: HelpCircle,
    title: "Get in Touch",
    description:
      "We are here to help. Please fill out the form and we will get back to you as soon as possible.",
    messagePlaceholder: "Please type your message here...",
  },
};

const reasonOptions = Object.entries(pageContent)
  .filter(([key]) => key !== "default")
  .map(([key, { title }]) => ({ value: key as ReasonKey, label: title }));

export default function JoinPage() {
  const params = useParams();
  const router = useRouter();
  const initialReason = (params.reason as ReasonKey) || "default";

  const [selectedReason, setSelectedReason] =
    useState<ReasonKey>(initialReason);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleReasonChange = (newReason: ReasonKey) => {
    setSelectedReason(newReason);
    router.replace(`/join/${newReason}`, { scroll: false });
  };

  const content = pageContent[selectedReason] || pageContent.default;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        reason: pageContent[selectedReason]?.title || "General Inquiry",
        message: formData.message,
      };

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/joinus/create`,
        payload
      );

      if (res.data.success) {
        setIsSubmitted(true);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Submission failed. Please try again.");
  
    }
  };

  return (
    <div className="container mx-auto ">
      <Header />
      <MentorshipBy/>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 min-h-[70vh] py-10 px-5 lg:px-20">
        <div className="flex items-center justify-center p-8 border rounded-2xl bg-background/50 shadow-lg">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div key="success">
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
                <h2 className="mt-6 text-2xl font-semibold">Thank You!</h2>
                <p className="mt-2 text-muted-foreground">
                  We&apos;ve received your submission and will be in touch soon.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                onSubmit={handleSubmit}
                className="w-full space-y-6"
              >
                <div>
                  <Label>I would like to...</Label>
                  <Select
                    value={selectedReason}
                    onValueChange={handleReasonChange}
                  >
                    <SelectTrigger className="w-full mt-2 h-12 text-base">
                      <SelectValue placeholder="Select a reason..." />
                    </SelectTrigger>
                    <SelectContent>
                      {reasonOptions.map((option) => (
                        <SelectItem
                          key={option.value}
                          value={option.value}
                          className="text-base"
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number (Optional)</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={content.messagePlaceholder}
                    required
                    className="mt-2 min-h-[140px]"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Submit
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
        <div
          className="flex flex-col justify-center text-center lg:text-left relative overflow-hidden rounded-2xl p-8"
          style={{
            backgroundImage: "url('/images/hero7.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/60 z-0" />

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedReason}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <content.Icon className="h-16 w-16 mx-auto lg:mx-0 text-white" />
                <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-white">
                  {content.title}
                </h1>
                <p className="mt-4 text-lg text-slate-200">
                  {content.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
