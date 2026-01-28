"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  IndianRupee,
  GraduationCap,
  // Briefcase,
  Star,
  ChevronLeft,
  Heart,
  Check,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
// import { Mentor, mentors } from "@/lib/mentorData";
import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import axios from "axios";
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
export default function MentorDetails({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [mentor, setMentor] = useState<WellnessProvider | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("about");
  const [isFavorite, setIsFavorite] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isFetched, setIsFetched] = useState(false);

  const [member, setMembers] = useState<WellnessProvider[]>([]);
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/wellnessProvider/getWellnessProviderList`
      );
      if (res.status == 200) {
        setMembers(res.data.data.wplist);
        setIsFetched(true);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchMentor = async () => {
      setLoading(true);
      try {
        const foundMentor = member.find(
          (m) => m.wellness_provider_id.toString() === params.id
        );
        setMentor(foundMentor);
      } catch (error) {
        console.error("Error fetching mentor:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMentor();
  }, [params.id, isFetched, member]);

  const handleBookSession = () => {
    setShowConfirmation(true);
    setTimeout(() => {
      router.push(
        `/book-session/${mentor?.wellness_provider_id}?mentorId=${
          mentor?.wellness_provider_id
        }&type=${mentor?.provider_type == "External" ? "external" : "onboard"}`
      );
    }, 1500);
  };

  // if (loading) {
  //   return (
  //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  //       <div className="flex flex-col md:flex-row gap-8">
  //         <div className="md:w-1/3 space-y-6">
  //           <Skeleton className="h-64 w-full rounded-2xl" />
  //           <div className="space-y-3">
  //             <Skeleton className="h-6 w-3/4" />
  //             <Skeleton className="h-4 w-1/2" />
  //             <Skeleton className="h-4 w-full" />
  //           </div>
  //           <Skeleton className="h-12 w-full rounded-lg" />
  //         </div>
  //         <div className="md:w-2/3 space-y-6">
  //           <Skeleton className="h-10 w-1/3 rounded-lg" />
  //           <div className="space-y-4">
  //             <Skeleton className="h-4 w-full" />
  //             <Skeleton className="h-4 w-5/6" />
  //             <Skeleton className="h-4 w-2/3" />
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  if (!mentor || Object.keys(mentor).length === 0 || loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center"
      >
        {/* <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800">Mentor not found</h2>
          <p className="text-gray-600 mt-2">
            The mentor you&apos;re looking for doesn&apos;t exist or may have
            been removed.
          </p>
          <Button className="mt-6" onClick={() => router.back()}>
            Browse Other Mentors
          </Button>
        </div> */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3 space-y-6">
              <Skeleton className="h-64 w-full rounded-2xl" />
              <div className="space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-full" />
              </div>
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
            <div className="md:w-2/3 space-y-6">
              <Skeleton className="h-10 w-1/3 rounded-lg" />
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-gradient-to-b from-[#f8fdff] to-white min-h-screen"
    >
      {/* Confirmation Toast */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50"
          >
            <div className="bg-white p-4 rounded-lg shadow-lg border border-green-200 flex items-center">
              <div className="bg-green-100 p-2 rounded-full mr-3">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium">Session booked!</p>
                <p className="text-sm text-gray-600">
                  Redirecting to booking page...
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          whileHover={{ x: -3 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Button
            variant="ghost"
            className="px-2 -ml-2 text-gray-600 hover:text-primary"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to all mentors
          </Button>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 mt-6">
          {/* Profile Sidebar */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="lg:w-1/3"
          >
            <div className="bg-white rounded-2xl shadow-xs border border-gray-100 p-6 sticky top-6">
              <div className="flex justify-between items-start mb-4">
                <Avatar className="h-24 w-24 border-4 border-white shadow-md">
                  <AvatarImage
                    src={mentor.profile_image ?? undefined}
                    alt={mentor.fname}
                  />
                  <AvatarFallback>{mentor.fname.charAt(0)}</AvatarFallback>
                </Avatar>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-red-500"
                  aria-label="Add to favorites"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isFavorite ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-gray-900">
                  {mentor.fname} {mentor.lname}
                </h1>
                <p className="text-primary font-medium">
                  {mentor.provider_type}
                </p>
                {/* {mentor.id !== 3 && ( */}
                <div className="flex items-center text-sm text-gray-600">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                  <span>{mentor.display_rating}</span>
                  <span className="mx-1">·</span>
                  <span>{mentor.session_completed} sessions</span>
                </div>
                {/* )} */}
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start">
                  <GraduationCap className="h-5 w-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">Qualifications</p>
                    <p className="font-medium">{mentor.qualification}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {mentor.degree}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Zap className="h-5 w-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">Specializes in</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {mentor.specialties
                        .split(",")
                        .slice(0, 8)
                        .map((s) => (
                          <Badge key={s} variant="outline" className="text-xs">
                            {s}
                          </Badge>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing Card */}
              <div className="mt-8 p-5 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">Session Fee</h3>
                    <p className="text-sm text-gray-600">
                      45-60 minute session
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <p className="text-2xl font-bold text-gray-900 flex items-center">
                      <IndianRupee size={18} />
                      {mentor.discount_fee_amount}
                    </p>
                    <p className="text-sm text-gray-500 line-through flex items-center">
                      <IndianRupee size={12} />
                      {mentor.fee_amount}
                    </p>
                  </div>
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90 text-white shadow-sm"
                  size="lg"
                  onClick={handleBookSession}
                >
                  Book Session
                </Button>

                {/* <div className="flex items-center justify-center mt-4 text-sm text-gray-600">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  <span>Free 15-minute intro available</span>
                </div> */}
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="lg:w-2/3"
          >
            <div className="bg-white rounded-2xl shadow-xs border border-gray-100 overflow-hidden">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 bg-gray-50 h-14 px-2">
                  <TabsTrigger
                    value="about"
                    className="py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                  >
                    About
                  </TabsTrigger>
                  <TabsTrigger
                    value="approach"
                    className="py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                  >
                    Approach
                  </TabsTrigger>
                  {/* <TabsTrigger value="reviews" className="py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    Reviews
                  </TabsTrigger> */}
                </TabsList>

                <div className="p-6">
                  <TabsContent value="about">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">
                          Professional Background
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                          {mentor.brief_introduction}
                        </p>
                      </div>
                      {/* 
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Education & Certification</h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-start">
                              <div className="bg-primary/10 p-2 rounded-lg mr-4">
                                <GraduationCap className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <h4 className="font-medium">{mentor.degree.split(',')[0]}</h4>
                                <p className="text-sm text-gray-600 mt-1">{mentor.qualification}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </motion.div>
                  </TabsContent>

                  <TabsContent value="approach">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">
                          Therapeutic Approach
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                          {mentor.profile_tagline}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          Methods & Specialties
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {mentor.specialties
                            .split(",")
                            .map((specialty, index) => (
                              <div
                                key={index}
                                className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                              >
                                <div className="flex items-start">
                                  <div className="bg-primary/10 p-2 rounded-lg mr-3">
                                    <Check className="h-5 w-5 text-primary" />
                                  </div>
                                  <div>
                                    <h4 className="font-medium">{specialty}</h4>
                                    {/* <p className="text-sm text-gray-600 mt-1">
                                    {specialty === 'CBT' 
                                      ? 'Cognitive Behavioral Therapy focuses on changing negative thought patterns'
                                      : specialty === 'Anxiety'
                                      ? 'Specialized techniques for managing anxiety disorders'
                                      : 'Personalized approach for this specific need'}
                                  </p> */}
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    </motion.div>
                  </TabsContent>

                  <TabsContent value="reviews">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-4 md:mb-0">
                          <div className="text-4xl font-bold mr-4">4.9</div>
                          <div>
                            <div className="flex items-center mb-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-5 w-5 ${
                                    i < 5
                                      ? "text-yellow-400 fill-yellow-400"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-gray-600">
                              Based on 128 reviews
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" className="whitespace-nowrap">
                          Leave a Review
                        </Button>
                      </div>

                      <div className="space-y-5">
                        {[5, 4, 3, 2, 1].map((rating) => (
                          <div key={rating} className="flex items-center">
                            <span className="w-16 text-sm font-medium">
                              {rating} star
                            </span>
                            <Progress
                              value={
                                rating === 5
                                  ? 90
                                  : rating === 4
                                  ? 8
                                  : rating === 3
                                  ? 2
                                  : 0
                              }
                              className="h-2 mx-2 flex-1"
                            />
                            <span className="w-10 text-sm text-gray-600">
                              {rating === 5 ? "115" : rating === 4 ? "10" : "3"}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-6 pt-4">
                        {[1, 2].map((review) => (
                          <div
                            key={review}
                            className="border-b border-gray-200 pb-6 last:border-b-0"
                          >
                            <div className="flex items-start">
                              <Avatar className="h-10 w-10 mr-4">
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <h4 className="font-medium">
                                      Anonymous User
                                    </h4>
                                    <div className="flex items-center mt-1">
                                      {[...Array(5)].map((_, i) => (
                                        <Star
                                          key={i}
                                          className={`h-4 w-4 ${
                                            i < (review === 1 ? 5 : 4)
                                              ? "text-yellow-400 fill-yellow-400"
                                              : "text-gray-300"
                                          }`}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <span className="text-sm text-gray-500">
                                    2 months ago
                                  </span>
                                </div>
                                <p className="text-gray-700 mt-3">
                                  {review === 1
                                    ? "Absolutely transformative experience. The mentor provided clear guidance and practical tools that helped me manage my anxiety effectively. Their approach was both professional and compassionate."
                                    : "Very knowledgeable and patient. The sessions were structured yet flexible enough to address my immediate concerns. I saw noticeable improvement after just a few weeks."}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
