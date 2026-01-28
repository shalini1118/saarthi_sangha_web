// app/blog/therapy-safe-space-not-last-resort/page.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, ChevronLeft, Clock, HeartPulse } from "lucide-react";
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

export default function TherapyBlogPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto mt-1">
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
      <main className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto py-6">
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
            Therapy: A Safe Space, Not a Last Resort
          </motion.h1>
          <motion.div variants={fadeIn} className="mb-6">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Mental Wellness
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
              src="/blogs/blog1.jpg"
              alt="Therapy session"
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
          className="prose prose-lg max-w-screen  mx-auto "
        >
          <motion.p
            variants={fadeIn}
            className="lead text-xl text-gray-600 mb-8"
          >
            In today&apos;s world where everything is fast-paced and
            pressure-filled, the word therapy is often whispered with hesitation
            or avoided altogether, as if it&apos;s something reserved only for
            people who are &quot;broken&quot; or &quot;struggling too
            much.&quot;
          </motion.p>

          <motion.p variants={fadeIn}>
            In India, it is seen as a sign of ill-faith or spiritual failure to
            seek mental wellness with therapy. But in reality, it is not a sign
            of weakness - it&apos;s a proactive, empowering choice that anyone
            can make to take better care of their mental and emotional
            well-being.
          </motion.p>

          <motion.p variants={fadeIn}>
            So, what exactly is therapy? Why does it matter? Who is it for?
            Let&apos;s break it down together as simply, honestly, and without
            any psychological or technical words as we can.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            What is Therapy?
          </motion.h2>

          <motion.p variants={fadeIn}>
            Therapy (also called counselling or psychotherapy) is a structured,
            confidential conversation between a trained professional (a
            psychologist, counsellor, or therapist) and a person seeking
            support. It&apos;s a space where you can talk openly without fear of
            being judged, misunderstood, or interrupted.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog13.jpg"
              alt="Therapist listening"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.p variants={fadeIn}>
            It&apos;s not like venting to a friend, though that&apos;s important
            too. A therapist is trained to listen in a different way: they
            notice patterns, help you understand what you&apos;re feeling, guide
            you to reflect, and work with you to cope better, heal from the
            past, or grow into the person you want to be.
          </motion.p>

          <motion.p variants={fadeIn}>
            The therapists are not going to solve your problems for you, but
            they will help you shift through all the information you have and
            help you see clearly beyond the current predicament. This way you
            make the decisions of your life in a healthier way.
          </motion.p>

          <motion.p variants={fadeIn}>
            There are many types of therapy — like cognitive-behavioral therapy
            (CBT), talk therapy, expressive therapy (art or movement), and
            mindfulness-based therapies. But you don&apos;t need to know which
            kind is right for you before starting. The therapist helps decide
            that based on your needs.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Who Can Go to Therapy?
          </motion.h2>

          <motion.p variants={fadeIn} className="font-semibold text-lg">
            Here&apos;s the truth: anyone can go to therapy.
          </motion.p>

          <motion.p variants={fadeIn}>
            You don&apos;t need to have a diagnosis or a major life crisis. You
            don&apos;t need to be at your &quot;lowest point.&quot; You
            don&apos;t need permission.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <h3 className="flex items-center gap-2 text-xl font-semibold text-blue-800 mb-4">
              <HeartPulse className="h-5 w-5" />
              Therapy is for:
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>
                  The student who feels overwhelmed but doesn&apos;t know why.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>
                  The working professional burned out from juggling deadlines
                  and expectations.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>
                  The mother who loves her children but feels invisible.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>
                  The person who just wants to understand themselves better.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>
                  The person who feels fine but wants to grow emotionally.
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            It&apos;s just as valid to go to therapy for self-discovery or
            stress relief as it is for anxiety, trauma, or depression. Therapy
            is like a gym for your mind — you don&apos;t wait for your health to
            collapse before you start working out.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Why is Therapy Important?
          </motion.h2>

          <motion.p variants={fadeIn}>
            We&apos;re taught how to take care of our physical health — eat
            well, sleep, exercise. But most of us were never taught how to
            manage our emotions, thoughts, or stress in a healthy way.
          </motion.p>

          <motion.p variants={fadeIn}>
            When these inner experiences pile up, we might feel anxious,
            irritable, unmotivated, or emotionally drained. Therapy helps us
            make sense of those feelings, and more importantly, helps us develop
            the tools to manage them.
          </motion.p>

          <motion.p variants={fadeIn}>
            Therapy provides you with clarity of the emotions and situations,
            validation, healing, growth and may also prevent any future mental
            health problems.
          </motion.p>

          <motion.p variants={fadeIn}>
            And sometimes, therapy simply gives you a pause; a much-needed
            breather in a world that rarely lets us stop and ask, &quot;How am I
            really doing?&quot;
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/6] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog12.jpg"
              alt="Person reflecting"
              fill
              className="object-cover"
            />
          </motion.div>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Therapy is Not a Quick Fix
          </motion.h2>

          <motion.p variants={fadeIn}>
            It&apos;s important to understand that therapy is not instant magic.
            You don&apos;t walk in with a problem and walk out
            &quot;cured.&quot; It&apos;s a process sometimes slow, sometimes
            intense but always with the intention to help you feel more in
            control and connected to your life. Just like physical fitness,
            emotional health takes time, patience, and consistency. And
            that&apos;s perfectly okay.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            What to Expect in a Therapy Session
          </motion.h2>

          <motion.p variants={fadeIn}>
            The first session usually involves sharing why you&apos;re there,
            your background, and what you hope to get out of it. Don&apos;t
            worry, there&apos;s no right or wrong thing to say. Therapists are
            there to make you feel safe, even if you&apos;re unsure or anxious
            about opening up.
          </motion.p>

          <motion.p variants={fadeIn}>
            Over time, you might discuss your emotions, past experiences,
            habits, relationships, goals, or anything else you&apos;re
            comfortable with. It&apos;s your space, your pace.
          </motion.p>

          <Separator className="my-12" />

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6"
          >
            Therapy is for You
          </motion.h2>

          <motion.p variants={fadeIn}>
            India is slowly moving toward accepting mental health as essential,
            but the stigma still lingers. Many people fear they&apos;ll be
            judged, seen as &quot;weak,&quot; or told to just &quot;be
            positive.&quot;
          </motion.p>

          <motion.p variants={fadeIn}>
            But the truth is: asking for help is brave. Taking the time to
            understand yourself is wise. Choosing therapy is a deeply human
            decision, not a shameful one.
          </motion.p>

          <motion.p variants={fadeIn}>
            Whether you&apos;re navigating a tough time or just want a safe
            space to breathe and grow, therapy is for you.
          </motion.p>

          <motion.p
            variants={fadeIn}
            className="text-xl font-medium text-gray-900 mt-8"
          >
            So, the next time you feel like everything is &quot;too much,&quot;
            remember: you don&apos;t have to wait for things to break before you
            reach out. Sometimes, it&apos;s okay to just pause and talk.
          </motion.p>
        </motion.article>
        <AuthorSection author={authorDetails} />
      </main>

      <Footer />
    </div>
  );
}
