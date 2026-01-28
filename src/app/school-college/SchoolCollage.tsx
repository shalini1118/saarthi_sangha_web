"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  Globe,
  ClipboardList,
  Users,
  Palette,
  Shield,
  Heart,
  Brain,
  Activity,
  Instagram,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import SocialQR from "@/components/social-media/Social-qr";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Plan from "./plan";
import { MentorshipBy } from "@/components/mentorship-provide";
// import SocialGallery from "@/components/school-events";
// import SchoolPartners from "./schoolClient";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export interface ContactFormData {
  name: string;
  email: string;
  company: string; // School / College
  studentsRange: string;
  message: string;
}

export default function SchoolWellnessPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    studentsRange: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  // Handle Input Change
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id === "employees" ? "studentsRange" : id]: value,
    }));
  };

  // Handle Form Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/orginizationContact/create`,
        {
          name: formData.name,
          email: formData.email,
          organizationType: "school",
          organizationName: formData.company,
          numberOfMembers: formData.studentsRange,
          message: formData.message,
        }
      );

      if (res.status === 201) {
        setStatus("✅ Message sent successfully!");
        toast.success("Message sent successfully!");
        console.log("API Response:", res);
        // Clear form
        setFormData({
          name: "",
          email: "",
          company: "",
          studentsRange: "",
          message: "",
        });
      }
    } catch (err: unknown) {
      let errorMessage = "Failed to send message";

      if (axios.isAxiosError(err)) {
        errorMessage =
          err.response?.data?.message || err.message || errorMessage;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }

      setStatus(`❌ ${errorMessage}`);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Toaster />
      <Header />
      <MentorshipBy/>
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 z-10" />
        <Image
          src="/images/school1.png"
          alt="Happy classroom environment"
          fill
          className="object-cover"
          priority
        />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4 text-white"
        >
          <motion.div variants={fadeIn}>
            <Badge variant="secondary" className="mb-6">
              Mental Health Awareness for Every Classroom
            </Badge>
          </motion.div>
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
          >
            Empowering Schools with <br />
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Emotional Resilience
            </span>
          </motion.h1>
          <motion.p variants={fadeIn} className="text-xl md:text-2xl max-w-3xl">
            Building mentally healthy educational ecosystems where every student
            and educator thrives
          </motion.p>
          <motion.div variants={fadeIn} className="mt-8">
            <Button
              size="lg"
              className="relative overflow-hidden group"
              onClick={() => router.push("/school-collage/#contact")}
            >
              <span className="relative z-10">Start Your Journey</span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* plans */}
      <section className="">
        <Plan />
      </section>
      {/* <section className="py-10 bg-gray-50">
        <SchoolPartners/>
        <SocialGallery />
      </section> */}
      {/* About Section */}
      <section className="py-20 px-4 md:px-10 lg:px-28 xl:px-28 max-w-screen mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeIn}>
            <Image
              src="/images/mentorship.jpg"
              alt="Mentorship session"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </motion.div>
          <motion.div variants={fadeIn}>
            <Badge variant="outline" className="mb-4">
              Who We Are
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Community-Rooted Mental Health Initiative
            </h2>
            <p className="text-lg mb-6">
              Born from our founder&apos;s personal journey through illness and
              emotional adversity, we built a nurturing space where individuals
              are empowered to cultivate resilience through dedicated mentorship
              and expert psychological guidance.
            </p>
            <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
              <h3 className="font-semibold mb-3">Our Objectives</h3>
              <ul className="space-y-3">
                {[
                  "Prioritize emotional wellness in education",
                  "Dismantle stigma around mental health",
                  "Create early interventions for lifelong resilience",
                  "Ensure every child and educator feels seen and supported",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 xl:px-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Our Solutions
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Comprehensive Mental Health Programs
              </h2>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {/* Psychological Assessments */}
            <motion.div variants={fadeIn}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-blue-100 p-3 rounded-full w-fit mb-4">
                    <ClipboardList className="text-blue-600 h-6 w-6" />
                  </div>
                  <CardTitle>Psychological Assessments</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>
                        Psycho-educational assessments for Autism, ADHD, and
                        learning disabilities
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>
                        Career guidance through interest and aptitude tests
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>
                        Emotional wellness screening for early intervention
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Teacher Training */}
            <motion.div variants={fadeIn}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-purple-100 p-3 rounded-full w-fit mb-4">
                    <Users className="text-purple-600 h-6 w-6" />
                  </div>
                  <CardTitle>Teacher Training Programs</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600">•</span>
                      <span>Recognize emotional and behavioral red flags</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600">•</span>
                      <span>Respond empathetically to student challenges</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600">•</span>
                      <span>
                        Manage classroom dynamics and emotional regulation
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Art Therapy */}
            <motion.div variants={fadeIn}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-green-100 p-3 rounded-full w-fit mb-4">
                    <Palette className="text-green-600 h-6 w-6" />
                  </div>
                  <CardTitle>Art Therapy Programs</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>
                        Process trauma, fear, or confusion through creative
                        expression
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>Express emotions without judgment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span>
                        Improve mood, behavior, and emotional resilience
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Special Focus: Female Teachers */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-white">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 xl:px-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Special Focus
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Wellbeing of Female Educators
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                Supporting women who carry enormous emotional and physical
                workloads
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {/* Mental Health */}
            <motion.div variants={fadeIn}>
              <Card className="h-full">
                <CardHeader>
                  <div className="bg-pink-100 p-3 rounded-full w-fit mb-4">
                    <Brain className="text-pink-600 h-6 w-6" />
                  </div>
                  <CardTitle>Mental Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-pink-600">•</span>
                      <span>Counseling for anxiety and emotional overload</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-600">•</span>
                      <span>Safe spaces for gender-related challenges</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Physical Health */}
            <motion.div variants={fadeIn}>
              <Card className="h-full">
                <CardHeader>
                  <div className="bg-orange-100 p-3 rounded-full w-fit mb-4">
                    <Activity className="text-orange-600 h-6 w-6" />
                  </div>
                  <CardTitle>Physical Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600">•</span>
                      <span>Awareness about hormonal health issues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600">•</span>
                      <span>Energy-boosting lifestyle strategies</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Self-Care */}
            <motion.div variants={fadeIn}>
              <Card className="h-full">
                <CardHeader>
                  <div className="bg-purple-100 p-3 rounded-full w-fit mb-4">
                    <Heart className="text-purple-600 h-6 w-6" />
                  </div>
                  <CardTitle>Self-Care & Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600">•</span>
                      <span>Emotional boundary setting</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600">•</span>
                      <span>Managing parenting and relationships</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}

      <section className="py-20 max-w-screen mx-auto px-4 md:px-10 lg:px-28 xl:px-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeIn}>
            <Badge variant="outline" className="mb-4">
              The Impact
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Multi-Dimensional Impact of Stress on Students
            </h2>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            {
              title: "Physical",
              icon: Activity,
              color: "text-red-500",
              items: [
                "Headaches, nausea, insomnia",
                "Changes in appetite",
                "Recurring health issues",
              ],
            },
            {
              title: "Emotional",
              icon: Heart,
              color: "text-blue-500",
              items: [
                "Mood swings, sadness, fear",
                "Feeling isolated or misunderstood",
              ],
            },
            {
              title: "Psychological",
              icon: Brain,
              color: "text-purple-500",
              items: [
                "Negative self-talk",
                "Low self-esteem",
                "Disinterest in academics",
              ],
            },
            {
              title: "Biological",
              icon: Shield,
              color: "text-green-500",
              items: [
                "Imbalance in stress hormones",
                "Risk of long-term dysregulation",
              ],
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={index} variants={fadeIn}>
                <Card className="h-full">
                  <CardHeader>
                    <div className={`${item.color} mb-2`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {item.items.map((point, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`${item.color}`}>•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeIn}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Launch Your School&apos;s Wellbeing Expedition Today
            </motion.h2>
            <motion.p variants={fadeIn} className="text-xl mb-8 italic">
              &quot;Mental well-being is not a luxury — it&apos;s a strategic
              necessity for educational excellence&quot;
            </motion.p>
            <motion.div
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              {/* <Button variant="secondary" size="lg">
                Schedule Discovery Call
              </Button> */}
              <Button
                variant="outline"
                size="lg"
                className="bg-white text-primary"
                onClick={() => router.push("/school-collage/#contact")}
              >
                Contact us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 max-w-screen mx-auto px-4 md:px-10 lg:px-28 xl:px-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-12"
        >
          <motion.div variants={fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Partner With Saarthi Sangha?
            </h2>
            <ul className="space-y-4">
              {[
                "Certified mental health experts",
                "Trauma-informed care approaches",
                "AI-backed technology for insights",
                "Flexible online/offline formats",
                "Gender-sensitive programming",
                "End-to-end support with progress tracking",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeIn}>
            <Image
              src="/images/school2.png"
              alt="Mentorship session"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </motion.div>
        </motion.div>
      </section>
      {/* Contact Section - Interactive Form */}
      <section className="py-20 bg-gray-50" id="contact">
        <div className="max-w-screen mx-auto px-4 md:px-10 lg:px-28 xl:px-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-4">
                Get In Touch
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Contact Our Corporate Team
              </h2>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeIn} className="grid md:grid-cols-2 gap-12">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6">Contact Our Team</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Mail className="text-primary h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-gray-600">info@saarthisangha.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Phone className="text-primary h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-gray-600">+91-8448990696</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Globe className="text-primary h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-gray-600">www.saarthisangha.com</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      (window.location.href =
                        "https://www.instagram.com/saarthisangha/")
                    }
                  >
                    <Instagram className="h-4 w-4 mr-2" /> Instagram
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      (window.location.href =
                        "https://www.youtube.com/@saarthisangha")
                    }
                  >
                    <Globe className="h-4 w-4 mr-2" /> YouTube
                  </Button>
                </div>
              </CardContent>
            </Card>
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            >
              <h3 className="text-xl font-semibold mb-6">Send us a message</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-1"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-1"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium mb-1"
                  >
                    School / Collage
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="employees"
                    className="block text-sm font-medium mb-1"
                  >
                    Number of Students
                  </label>
                  <select
                    id="employees"
                    value={formData.studentsRange}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                  >
                    <option value="">Select range</option>
                    <option>1-100</option>
                    <option>101-500</option>
                    <option>501-1000</option>
                    <option>1000+</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary transition-all"
                  ></textarea>
                </div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full shadow-md hover:shadow-lg"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </motion.div>
                {status && <p className="text-sm mt-2">{status}</p>}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <SocialQR />
      <Footer />
    </div>
  );
}
