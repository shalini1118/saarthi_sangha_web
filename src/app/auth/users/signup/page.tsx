"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import toast, { Toaster } from "react-hot-toast";

const SignupPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/userregistration`,
        {
          name: formData.name,
          email: formData.email,
          mobile: formData.phone,
        }
      );
      if (res.status === 200) {
        toast.success(
          "Registration Successful , We have Send you a confirmation to your email",
          {
            duration: 3000,
          }
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          password: "",
        });
      }
    } catch (err) {
      console.error("Signup failed:", err);
      //   toast.error(err?.message || "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-[calc(100vh-100px)] flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-100">
      <Header />
      <div className="flex flex-col flex-1 max-w-7xl mx-auto py-10">
        <main className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 shadow-2xl rounded-3xl overflow-hidden bg-white/90 backdrop-blur-lg">
            {/* Left: Signup Form */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <h2 className="text-3xl font-bold text-primary mb-2 tracking-tight">
                  Create your account
                </h2>
                <p className="text-muted-foreground mb-8">
                  Join us and unlock your personalized workspace.
                </p>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-1"
                    >
                      Full Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      required
                      value={formData.name}
                      name="name"
                      onChange={onChange}
                      className="focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-1"
                    >
                      Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={onChange}
                      placeholder="you@email.com"
                      required
                      className="focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium mb-1"
                    >
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={onChange}
                      placeholder="e.g. 9876543210"
                      required
                      className="focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  {/* <div>
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium mb-1"
                    >
                      Password
                    </label>
                    <Input
                      id="password"
                      type="password"
                      name="password"
                      onChange={onChange}
                      placeholder="Create a password"
                      required
                      className="focus:ring-2 focus:ring-primary"
                    />
                  </div> */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <Button
                      type="submit"
                      className="w-full text-base font-semibold py-6 rounded-xl bg-gradient-to-r from-primary to-purple-600 hover:from-purple-600 hover:to-primary transition-all duration-200"
                      size="lg"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Signing Up...
                        </>
                      ) : (
                        "Sign Up"
                      )}
                    </Button>
                  </motion.div>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <span className="text-sm text-muted-foreground">
                      Already have an account?
                    </span>
                    <a
                      href="/auth/users"
                      className="text-primary font-medium hover:underline transition"
                    >
                      Sign In
                    </a>
                  </div>
                </form>
              </motion.div>
            </div>
            {/* Right: Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-primary/80 to-purple-600/80 relative"
            >
              {/* Image as background, text above with strong overlay for readability */}
              <div className="absolute inset-0">
                <Image
                  src={"/auth/lifecoach.jpg"}
                  alt="Image"
                  fill
                  className="object-cover"
                  priority
                  style={{ zIndex: 0 }}
                />
                {/* Stronger overlay for better text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />
              </div>
              <div className="relative z-20 flex flex-col items-center justify-center h-full w-full p-10">
                <motion.h3
                  className="text-2xl font-bold text-white mb-2 text-center drop-shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  Welcome to Your Workspace
                </motion.h3>
                <motion.p
                  className="text-white/90 text-center max-w-xs drop-shadow-md"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  Connect, collaborate, and grow. Your journey starts here.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
      <Footer />
      <Toaster />
    </div>
  );
};

export default SignupPage;
