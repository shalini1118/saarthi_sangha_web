"use client";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/userAuthStore";
export default function ProfessionalSettings() {
  const router = useRouter();
  const {user}= useAuthStore();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };
  return (
    <div className="container mx-auto py-8 px-4">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-6"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold">User Settings</h1>
          <p className="text-muted-foreground">
            Manage your profile and availability settings
          </p>
        </motion.div>

        <motion.div variants={containerVariants} className="space-y-6">
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="border-b">
                <div className="flex justify-between items-center">
                  <CardTitle>{user?.company_name }</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() =>
                        router.push("/corporate-dashboard/dashboard/setting/chnage-password")
                      }
                    >
                     Reset Password
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex flex-col items-center space-y-4">
                    <Avatar className="h-32 w-32">
                      <AvatarImage src={user?.profilePic} />
                      <AvatarFallback>
                        {user?.email.charAt(0)}
                       
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-muted-foreground"> Name</span>
                      <div className="font-medium">{ user?.userName }</div>
                    </div>
                    {/* <div>
                      <span className="text-muted-foreground">Last Name</span>
                      <div className="font-medium">{user?.lastName}</div>
                    </div> */}
                    <div>
                      <span className="text-muted-foreground">Email</span>
                      <div className="font-medium">{user?.email}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Phone</span>
                      <div className="font-medium">
                        {user?.mobile_no}
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Gender</span>
                      <div className="font-medium capitalize">
                        {user?.gender || "N/A"}
                      </div>
                    </div>
                    
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
