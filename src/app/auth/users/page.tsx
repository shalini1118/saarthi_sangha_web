// src/app/portal/login/page.tsx
"use client";

import React, { useState} from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import { useAuthStore } from "@/store/userAuthStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertTriangle, User2 } from "lucide-react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import axios from "axios";
import Link from "next/link";
import { IconEye, IconEyeClosed } from "@tabler/icons-react";

interface LoginResponse {
  data: {
    loginToken: string;
    userDetails: {
      user_id: number;
      role_id: number;
      email: string;
      mobile_no: string;
      registration_no: string;
      user_type: string;
      is_active: boolean;
    },
    isEmployee:boolean;
    companyEmployeeDetails? :{
      company_id: number;
      company_emp_id:string;
    },
    companyDetails? :{
      company_id: number;
      company_name:string;
      contact_person_name:string;
      company_domain?:string;
    }



  };
}

export default function ProfessionalLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword,setShowPassword] = useState(false);

  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await axios.post<LoginResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login`,
        { username: email, password }
      );

      if (res.status === 200) {
        const { data } = res.data;

        // Store in Zustand and localStorage
        setAuth(
          {
            user_id: data.userDetails.user_id,
            role_id: data.userDetails.role_id,
            email: data.userDetails.email,
            mobile_no: data.userDetails.mobile_no,
            registration_no: data.userDetails.registration_no,
            user_type: data.userDetails.user_type,
            is_active: data.userDetails.is_active,
            isEmployee: data.isEmployee,
            company_id: data.companyEmployeeDetails ? data.companyEmployeeDetails.company_id : undefined,
            company_emp_id: data.companyEmployeeDetails ? data.companyEmployeeDetails.company_emp_id : undefined,
          },
          data.loginToken
        );

        // Redirect based on role
        if (data.userDetails.role_id === 1) {
          router.push("/users/dashboard");
        } else if(data.userDetails.role_id === 5){
          setAuth(
            {
              ...data.userDetails,
              isEmployee: data.isEmployee,
              is_company_admin: true,
              company_id: data.companyDetails?.company_id,
              company_emp_id: data.companyEmployeeDetails?.company_emp_id,
              company_name: data.companyDetails?.company_name,
              userName: data.companyDetails?.contact_person_name,
              company_domain: data.companyDetails?.company_domain,
            },
            data.loginToken
          );
          router.push("/corporate-dashboard/dashboard");

        } else {
          router.push("/professional/dashboard");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
            "Login failed. Please check your credentials."
        );
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <Header />
      <main className="flex-grow w-full">
        <div className="w-full h-full lg:grid lg:grid-cols-2">
          <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Users Portal
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Sign in to your dedicated workspace.
                </p>
              </div>

              <Card className="bg-background">
                <CardHeader>
                  <CardTitle>
                    Please Login For Your Dedicated Workspace
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Phone</Label>
                      <Input
                        id="email"
                        // type="email"
                        type="number"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        tabIndex={-1}
                        className="absolute inset-y-0 right-2 flex items-center text-muted-foreground"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {!showPassword ? (
                        <IconEye/>
                        ) : (
                        <IconEyeClosed/>
                        )}
                      </button>
                      </div>
                    </div>

                    <AnimatePresence>
                      {error && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                        >
                          <Alert
                            variant="destructive"
                            className="flex items-center gap-2"
                          >
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>{error}</AlertDescription>
                          </Alert>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="flex items-center justify-between">
                      <Link href="/auth/users/forgot-password">Forgot Password</Link>
                    </div>

                    <Button
                      type="submit"
                      className="w-full text-base"
                      size="lg"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Signing In...
                        </>
                      ) : (
                        "Sign In"
                      )}
                    </Button>

                    <div className="flex items-center justify-center">
                      <Link className="text-sm text-primary hover:underline" href="/auth/users/signup">Don&apos;t have an account? Sign Up</Link>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <AnimatePresence mode="wait">
              <motion.div
                // key={selectedRole}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={"/auth/physchologist.jpg"}
                  alt={` Image`}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
            <div className="relative h-full flex flex-col justify-end p-12 text-white">
              <motion.div
                // key={selectedRole + "-text"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <User2 className="h-12 w-12 mb-4 p-2 bg-white/10 rounded-lg backdrop-blur-sm" />
                <h2 className="text-4xl font-bold tracking-tight">Workspace</h2>
                <p className="mt-2 max-w-md text-lg opacity-80">
                  {/* {currentRoleData.description} */}
                  Connect with your mentees, schedule guidance calls, and track
                  progress.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
