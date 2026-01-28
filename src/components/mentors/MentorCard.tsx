
"use client";
import { motion } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { Mentor } from "@/lib/mentorData";
import { useRouter } from "next/navigation";
import { IndianRupee, GraduationCap } from "lucide-react";

interface MentorCardProps {
  mentor: Mentor;
  hideBookButton?: boolean;
}

export const MentorCard = ({ mentor  }: MentorCardProps) => {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/find-psychologist/${mentor.id}`);
  };

  const handleBookClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const path = mentor.isExternal 
      ? `/book-session/${mentor.id}?type=external&mentorId=${mentor.id}` 
      : `/book-session/${mentor.id}?type=onboard&mentorId=${mentor.id}`;
    router.push(path);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="h-full cursor-pointer"
      onClick={handleCardClick}
    >
      <Card className="h-full flex flex-col overflow-hidden py-0 gap-2 border-[#E0F7FA] shadow-sm hover:shadow-md transition-shadow">
        <div className="relative h-20 bg-gradient-to-r from-[#AEDFF7] to-[#B8E0D2]">
          <div className="absolute -bottom-6 left-2">
            <Avatar className="h-24 w-24 border-4 border-white shadow-md">
              <AvatarImage src={mentor.photoUrl} alt={mentor.name} />
              <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        </div>

        <CardHeader className="pt-4 pb-0 px-6">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg font-semibold text-[#333333]">
                {mentor.name}
              </CardTitle>
              <CardDescription className="text-[#6EC1E4] font-medium">
                {mentor.role}
              </CardDescription>
            </div>
            <Badge
              variant="outline"
              className="text-xs text-[#666666] border-[#B8E0D2]"
            >
              {mentor.experience}+ yrs exp
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex-grow px-6 py-2">
          {/* Degree/Qualification badge */}
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="h-4 w-4 text-[#6EC1E4]" />
            <span className="text-xs font-medium text-[#555555]">
              {mentor.degree.split(',')} {/* Show only the first degree */}
            </span>
          </div>
          
          <p className="text-sm text-[#666666] line-clamp-3 mb-4">
            {mentor.bio}
          </p>
          <div className="flex flex-wrap gap-2">
            {mentor.specialties.slice(0, 2).map((specialty) => (
              <Badge
                key={specialty}
                variant="secondary"
                className="text-xs bg-[#E0F7FA] text-[#333333] hover:bg-[#B8E0D2]"
              >
                {specialty}
              </Badge>
            ))}
            {mentor.specialties.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{mentor.specialties.length - 2} more
              </Badge>
            )}
          </div>
        </CardContent>

        {/* {!hideBookButton && ( */}
          <CardFooter 
            className="flex-col items-start gap-4 px-6 pb-6 pt-4 mt-auto border-t"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-primary flex items-center">
                <IndianRupee size={20} />
                {mentor.discountedPrice}
              </p>
              <p className="text-sm text-muted-foreground line-through flex items-center">
                <IndianRupee size={12} />
                {mentor.originalPrice}
              </p>
            </div>
            <Button
              className="w-full bg-[#6EC1E4] hover:bg-[#5ab0d1] text-white"
              onClick={handleBookClick}
            >
              Book Session
            </Button>
          </CardFooter>
        {/* )} */}
      </Card>
    </motion.div>
  );
};