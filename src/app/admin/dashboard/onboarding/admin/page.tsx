"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { Loader2 } from "lucide-react";

const AdminRegister = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { name, email, password } = form;
      if (!name || !email || !password) {
        toast.error("Required fields: name, email, password");
        setIsLoading(false);
        return;
      }
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admins/register`,
        form
      );
      if (res.status === 200) {
        toast.success("Admin registered successfully!");
        setForm({
          name: "",
          email: "",
          phone: "",
          password: "",
        });
      }
    } catch (err) {
      // const msg =
      //   err?.response?.data?.message ||
      //   err?.response?.data?.error ||
      //   err?.message ||
      //   "Registration failed";
      console.log(err);
      toast.error( "Registration failed");
      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-md shadow-2xl rounded-3xl p-8 backdrop-blur-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
      >
        <h2 className="text-3xl font-bold text-primary mb-2 tracking-tight text-center">
          Admin Registration
        </h2>
        <p className="text-muted-foreground mb-8 text-center">
          Register a new admin account for dashboard access.
        </p>
        <form className="space-y-6" onSubmit={handleSubmit} autoComplete="off">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-1 text-zinc-800 dark:text-zinc-100"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <Input
              id="name"
              type="text"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Enter full name"
              required
              className="focus:ring-2 focus:ring-primary bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              disabled={isLoading}
              autoComplete="off"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1 text-zinc-800 dark:text-zinc-100"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <Input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="admin@email.com"
              required
              className="focus:ring-2 focus:ring-primary bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              disabled={isLoading}
              autoComplete="off"
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium mb-1 text-zinc-800 dark:text-zinc-100"
            >
              Phone Number
            </label>
            <Input
              id="phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="e.g. 9876543210"
              className="focus:ring-2 focus:ring-primary bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              disabled={isLoading}
              autoComplete="off"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1 text-zinc-800 dark:text-zinc-100"
            >
              Password <span className="text-red-500">*</span>
            </label>
            <Input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              placeholder="Create a password"
              required
              className="focus:ring-2 focus:ring-primary bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              disabled={isLoading}
              autoComplete="new-password"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Button
              type="submit"
              className="w-full text-base font-semibold py-6 rounded-xl bg-gradient-to-r from-primary to-purple-600 hover:from-purple-600 hover:to-primary transition-all duration-200"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Registering...
                </>
              ) : (
                "Register"
              )}
            </Button>
          </motion.div>
        </form>
      </motion.div>
      <Toaster />
    </div>
  );
};

export default AdminRegister;
