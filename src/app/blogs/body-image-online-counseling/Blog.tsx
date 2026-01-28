'use client'
import { motion } from "framer-motion";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  CalendarDays,
  Clock,
  Scale,
  HeartPulse,
  Brain,
  Apple,
  Smile,
  ChevronLeft,
} from "lucide-react";
import { Variants } from "framer-motion";
import AuthorSection from "../../../components/blog/AuthorSection";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.42, 0, 0.58, 1],
    },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const authorDetails = {
  name: "Ms. Rupanshi Mishra",
  role: "Professional Psychologist at Saarthi Sangha",
  socialHandle: "/find-psychologist/14",
  socialLink: "https://twitter.com/",
  avatar: "/mentors/rupansi.jpg",
};

export default function BeyondTheScalePage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto  mt-1">
        <motion.div
          whileHover={{ x: -3 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Button
            variant="ghost"
            className="px-2 py-2 -ml-2 text-gray-600 hover:text-primary"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to All Blogs
          </Button>
        </motion.div>
      </div>
      <main className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto  py-6">
        {/* Hero Section */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-4"
          >
            Beyond the Scale
          </motion.h1>
          <motion.div variants={fadeIn} className="mb-6">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Health &amp; Wellness
            </Badge>
          </motion.div>
          <motion.div
            variants={fadeIn}
            className="flex items-center gap-6 text-sm text-gray-500 mb-8"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>June 15, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>8 min read</span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/5] w-full rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/blogs/blog21.jpg"
              alt="Woman looking at scale"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </motion.section>

        {/* Content Section */}
        <motion.article
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="prose prose-lg max-w-screen  mx-auto"
        >
          <motion.p
            variants={fadeIn}
            className="lead text-xl text-gray-600 mb-8"
          >
            In today&apos;s world, our reflections are constantly compared not
            just in mirrors, but through filtered selfies, online trends, and
            &quot;ideal body&quot; reels that flood our feeds. With so many
            voices telling us what we should look like, it&apos;s no wonder so
            many of us ask:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 p-6 rounded-xl my-8 text-center italic font-medium text-lg"
          >
            &quot;What weight is right for me?&quot;
          </motion.div>

          <motion.p variants={fadeIn}>
            But here&apos;s the truth: there is no universal number that equals
            beauty, health, or confidence. For many, the real challenge
            isn&apos;t just shedding or gaining weight; it&apos;s understanding
            why we feel the need to change, how we relate to our bodies, and
            what it really means to feel &quot;good&quot; in our skin.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Scale className="text-blue-500" size={28} />
            The Body Image Dilemma
          </motion.h2>

          <motion.p variants={fadeIn}>
            Body image isn&apos;t just about how we look—it&apos;s about how we
            feel about how we look. It&apos;s shaped by family, culture, media,
            trauma, and even comments we heard as children. And often, it
            becomes the driving force behind weight-related decisions.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog22.jpg"
              alt="Woman looking in mirror"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.p variants={fadeIn}>
            Whether it&apos;s an underweight girl trying to gain curves or a
            woman struggling with postpartum weight, the pressure to
            &quot;fix&quot; one&apos;s body can be overwhelming. But here&apos;s
            where it gets blurry: Are we trying to be healthier, or are we
            trying to be accepted?
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <HeartPulse className="text-blue-500" size={28} />
            Health, Not Just Weight
          </motion.h2>

          <motion.p variants={fadeIn}>
            It&apos;s important to remember that fitness and health aren&apos;t
            defined by a number on the scale or someone else&apos;s body shape.
            Two people of the same weight can have completely different health
            markers, energy levels, or lifestyles.
          </motion.p>

          <motion.p variants={fadeIn}>
            This is where working with a qualified dietitian becomes essential.
            They assess your nutrition, metabolism, medical history, and
            lifestyle to help build a plan that supports your health and not
            just what society tells you to chase.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <h3 className="text-xl font-semibold text-blue-800 mb-4">
              A 2024 study in India on obese women showed that when combined
              with group support and counselling, personalized diet plans led to
              better weight loss and higher satisfaction. Women lost not just
              Kgs, but also self-doubt &mdash; because they weren&apos;t doing
              it alone or blindly.
            </h3>
            <p className="text-sm text-gray-500">
              (Source: Allied Academies Journal, 2024)
            </p>
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Brain className="text-blue-500" size={28} />
            The Mental Side of Weight Journeys
          </motion.h2>

          <motion.p variants={fadeIn}>
            What most people forget is that weight loss or gain is just as much
            a psychological journey as it is a physical one. And this is where
            working with a psychological counsellor can be transformative.
          </motion.p>

          <motion.p variants={fadeIn} className="font-semibold text-lg">
            Think about it:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Why do we emotionally eat after a stressful day?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  Why do we feel like failures when we don&apos;t stick to a
                  diet?
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  Why does seeing ourselves in the mirror make us uncomfortable,
                  even when others say we look fine?
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            These aren&apos;t just food or fitness issues, they are mindset
            issues, self-worth issues, and emotional coping mechanisms. A
            counsellor can help:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/6] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog23.jpg"
              alt="Person meditating"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <Apple className="text-blue-500 mt-1" size={18} />
                <span>
                  Identify your emotional triggers (like anxiety, trauma, or
                  poor self-image)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Apple className="text-blue-500 mt-1" size={18} />
                <span>
                  Address unrealistic expectations you&apos;ve internalized from
                  media or family
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Apple className="text-blue-500 mt-1" size={18} />
                <span>
                  Work with you on self-acceptance, even while you&apos;re
                  working on your goals
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Apple className="text-blue-500 mt-1" size={18} />
                <span>
                  Help you build internal motivation &mdash; the kind that lasts
                  longer than any diet trend
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <h3 className="text-xl font-semibold text-blue-800 mb-4">
              In fact, a 2025 Indian study on postpartum women found that those
              who received personalized psychological counselling in addition to
              lifestyle support lost over 3x more weight and reported higher
              emotional well-being compared to those who didn&apos;t get
              counselling.
            </h3>
            <p className="text-sm text-gray-500">
              (Source: PubMed India, 2025)
            </p>
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            You&apos;re More Than a Goal Weight
          </motion.h2>

          <motion.p variants={fadeIn} className="text-xl font-medium mb-6">
            Let&apos;s say that again: You are more than your weight.
          </motion.p>

          <motion.p variants={fadeIn}>
            It&apos;s okay to want to change, maybe to feel more energetic, more
            mobile, more confident. But real change is not about shrinking
            yourself into a &quot;perfect&quot; version. It&apos;s about growing
            into a version that feels strong, healthy, and happy in your mind
            and body.
          </motion.p>

          <motion.h2
            variants={fadeIn}
            className="text-3xl mt-4 font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <HeartPulse className="text-blue-500" size={28} />
            So, Where Do You Start?
          </motion.h2>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>1. Talk to a psychologist:</strong> not just about
                  food or weight, but about you.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>2. Consult a dietitian:</strong> someone who won’t
                  just give you a chart, but a path that’s sustainable.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>3. Define your goals:</strong> not based on others,
                  but based on how you want to feel.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>4. Stay curious about your body:</strong> what does it
                  need, what is it trying to tell you?
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>5. Celebrate the small wins :</strong> : consistency,
                  confidence, energy, better sleep. These matter more than a
                  number.
                </span>
              </li>
            </ul>
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Smile className="text-blue-500" size={28} />
            Final Thoughts
          </motion.h2>

          <motion.p variants={fadeIn}>
            Your body is not a problem to be solved. It&apos;s a partner to be
            understood.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 text-center"
          >
            <p className="text-xl font-medium mb-4">
              So instead of asking, &quot;Am I the right weight?&quot;
            </p>
            <p className="text-2xl font-bold text-blue-600">
              Ask, &quot;Am I treating myself with the respect, care, and
              kindness I deserve?&quot;
            </p>
          </motion.div>

          <motion.p variants={fadeIn} className="text-xl">
            Because real wellness isn&apos;t about being thinner or curvier.
            <br />
            It&apos;s about being well; in your body, your mind, and your heart.
          </motion.p>
        </motion.article>
        <AuthorSection author={authorDetails} />
      </main>

      <Footer />
    </div>
  );
}
