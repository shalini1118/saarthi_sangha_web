// src/app/our-story/page.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sprout, Users, HandHeart, Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MentorshipBy } from "@/components/mentorship-provide";

export default function OurStoryPage() {
  const FADE_UP_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900/50">
      <Header />
      <MentorshipBy/>
      <div className="container mx-auto px-4 sm:px-6 py-5 md:px-24 sm:py-12">
        {/* ====== Hero Section ====== */}
        <section className="relative mb-24">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/30 dark:from-primary/5 dark:to-primary/20 rounded-3xl" />
          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-6 py-16 sm:py-24">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={FADE_UP_ANIMATION_VARIANTS}
              className="space-y-6"
            >
              <Badge
                variant="outline"
                className="text-primary border-primary/50"
              >
                Our Journey
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                A Story of <span className="text-primary">Resilience</span> and
                Compassion
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover the purpose and passion that brought Saarthi Sangha to
                life.
              </p>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square w-full h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl"
            >
              <Image
                src="/images/ourstory.jpg"
                alt="Founder of Saarthi Sangha"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
            </motion.div>
          </div>
        </section>

        {/* ====== Story Content ====== */}
        <section className="max-w-full mx-auto mb-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={FADE_UP_ANIMATION_VARIANTS}
            className="space-y-12"
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="lead !text-xl md:!text-2xl !text-foreground font-medium">
                Some destinies don&apos;t wait to be chosen—they choose their
                warriors through trials that forge strength, wisdom, and
                purpose.
              </p>

              <div className="space-y-6 text-muted-foreground">
                <p>
                  In 2020, when the world paused, I lost my job. My career had
                  been driven by ambition and aggression, but life humbled me. I
                  was forced to shed my ego and start again. That same year, I
                  lost my mother—a pain so deep it shattered me into pieces that
                  felt crushed beyond repair.
                </p>

                <div className="relative my-8">
                
                  <blockquote className="pl-6 border-l-4 border-primary/50 italic text-lg text-foreground">
                      <Quote className="h-6 w-6 opacity-70 text-primary" /> Yet somehow, I rose. Through the darkness, I discovered a
                    deeper light—patience, awareness, and an inner calm I&apos;d
                    never known before.
                  </blockquote>
                </div>

                <p>
                  I embraced leadership again, this time with humility and
                  greater wisdom. But life had more to teach. A diagnosis of
                  malignant sciatic nerve tumor—a rare and aggressive
                  cancer—shook my world. I went through surgeries, chemotherapy,
                  radiation... and an avalanche of uncertainty. Anxiety wrapped
                  around me like a fog.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                  <div className="p-6 bg-background rounded-xl border shadow-sm">
                    <h4 className="font-semibold text-foreground mb-2">
                      The Turning Point
                    </h4>
                    <p className="text-muted-foreground">
                      I discovered a deeper light—patience, awareness, inner
                      calm. I connected with my consciousness in ways I’d never
                      known before. My strength went beyond physical endurance.
                      I kept working, kept moving forward, even in pain. Slowly,
                      my focus shifted—from how I looked, to who I was becoming.
                      I realized that our true purpose isn&apos;t just to survive,
                      but to stand tall with others who are still finding their
                      ground.
                    </p>
                  </div>
                  <div className="p-6 bg-background rounded-xl border shadow-sm">
                    <h4 className="font-semibold text-foreground mb-2">
                      The Revelation
                    </h4>
                    <p className="text-muted-foreground">
                      I began speaking to those facing battles—friends,
                      fighters, survivors. I witnessed firsthand how one word,
                      one song, one act of kindness, or just one presence could
                      transform someone’s world. Supporting others brought me
                      joy deeper than any achievement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* The Rebirth Section */}
            <div className="relative bg-gradient-to-r from-primary/10 to-primary/20 dark:from-primary/5 dark:to-primary/15 rounded-2xl p-8 md:p-12 overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  The Rebirth: Saarthi Sangha
                </h2>
                <p className="text-muted-foreground">
                  From this rebirth came{" "}
                  <strong className="text-foreground">Saarthi Sangha</strong>—a
                  space rooted in compassion, connection, and purpose. A
                  community where we share hope, where we guide those in pain
                  toward finding peace within, and where empathy turns into
                  action.
                </p>
                <p className="mt-4 text-xl font-semibold text-foreground">
                  It&apos;s not just a mission. Let’s not just fight—we rediscovering self. And in lifting others, we discover who we truly are.

                </p>
              </div>
              <div className="absolute -right-10 -bottom-10 opacity-20">
                <Sprout className="h-40 w-40 text-primary" />
              </div>
            </div>
          </motion.div>
        </section>

        {/* ====== Core Values Section ====== */}
        <section className="max-w-full mx-auto mb-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={FADE_UP_ANIMATION_VARIANTS}
            className="text-center"
          >
            <Badge
              variant="outline"
              className="mb-6 text-primary border-primary/50"
            >
              Our Foundation
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-12">
              What Guides Us
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-background rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center h-16 w-16 mx-auto mb-6 rounded-full bg-primary/10 text-primary">
                  <Sprout className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Saarthi
                </h3>
                <p className="text-muted-foreground">
                  A trusted guide and mentor who leads individuals on their path to healing.

                </p>
              </div>

              <div className="p-8 bg-background rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center h-16 w-16 mx-auto mb-6 rounded-full bg-primary/10 text-primary">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Sangha
                </h3>
                <p className="text-muted-foreground">
                 A united community built on support, growth, and shared resilience.
                </p>
              </div>

              <div className="p-8 bg-background rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center h-16 w-16 mx-auto mb-6 rounded-full bg-primary/10 text-primary">
                  <HandHeart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Mission
                </h3>
                <p className="text-muted-foreground">
                  To ensure no one feels alone in their pain, with guidance
                  always within reach.
                </p>
              </div>
            </div>

            <div className="mt-16 max-w- mx-auto p-8 bg-background rounded-2xl shadow-sm border">
              <Quote className="h-8 w-8 mx-auto text-primary mb-4 opacity-70" />
              <blockquote className="text-xl md:text-2xl italic text-foreground font-medium">
                &quot;To create a space where every struggle finds guidance, every
                individual receives support, and AI empowers healing – ensuring
                no one ever feels alone.&quot;
              </blockquote>
            </div>
          </motion.div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
