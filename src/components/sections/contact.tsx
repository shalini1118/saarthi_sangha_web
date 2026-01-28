"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  Mail,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  Loader2,
  AlertTriangle,
  Phone,
} from "lucide-react";
import Link from "next/link";

export const ContactSection = () => {
  // State for form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/contact/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || "Something went wrong. Please try again."
        );
      }

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" }); // Reset form
    } catch (error: unknown) {
      setStatus("error");
      const message =
        error instanceof Error
          ? error.message
          : "A network error occurred. Please check your connection.";
      setErrorMessage(message);
      console.error("Submission failed:", error);
    }
  };

  const FADE_UP_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", duration: 0.8 } },
  } as const;

  return (
    <section
      id="contact"
      className="w-full py-20 md:py-24 bg-gradient-to-br from-background  to-muted/40"
    >
      <div className="lg:px-28 md:px-10 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.2 } } }}
            className="text-center lg:text-left"
          >
            <motion.h2
              variants={FADE_UP_ANIMATION_VARIANTS}
              className="text-3xl sm:text-4xl font-bold tracking-tight"
            >
              Start a Conversation
            </motion.h2>
            <motion.p
              variants={FADE_UP_ANIMATION_VARIANTS}
              className="mt-4 max-w-screen text-muted-foreground"
            >
              We&apos;re here to listen. Whether you have a question, feedback,
              or just want to share your thoughts, we welcome you to reach out.
              Your voice helps us grow and improve.
            </motion.p>
            <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="mt-8">
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm">
               
                  <a
                    href="mailto:contact@saarthisangha.com"
                    className="font-semibold text-sm sm:text-muted-foreground hover:underline"
                  >
                    contact@saarthisangha.com
                  </a>
                </span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 mt-2">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm">
                  <a
                    href="tel:+918448990696"
                    className="font-semibold text-sm sm:text-muted-foreground hover:underline"
                  >
                    +91 84489 90696
                  </a>
                </span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 mt-4">
                <Link
                  href="https://www.instagram.com/saarthisangha?igsh=enFocXFnczYyaDN0"
                  target="_blank"
                  aria-label="instagram"
                >
                  <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                </Link>
                <Link
                  href="https://www.facebook.com/share/1PW8HShThy/"
                  target="_blank"
                  aria-label="facebook"
                >
                  <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                </Link>
                <Link href="#" aria-label="Twitter">
                  <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                </Link>
                <Link href="#" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

          <div className="p-8 border rounded-xl bg-background/50">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center"
                >
                  <CheckCircle className="h-16 w-16 text-green-500" />
                  <h3 className="mt-4 text-2xl font-semibold">Thank You!</h3>
                  <p className="mt-2 text-muted-foreground">
                    Your message has been sent. We&apos;ll get back to you
                    shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your Name"
                      required
                      className="mt-2"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="mt-2"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(123) 456-7890"
                      required
                      className="mt-2"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Please type your message here..."
                      required
                      className="mt-2 min-h-[120px]"
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Dynamic Button with Loading State */}
                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>

                  {/* Error Message Display */}
                  {status === "error" && (
                    <div className="flex items-center gap-2 text-sm text-destructive">
                      <AlertTriangle size={16} />
                      <p>{errorMessage}</p>
                    </div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
