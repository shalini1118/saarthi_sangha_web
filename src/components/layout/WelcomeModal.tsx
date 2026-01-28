"use client";

import {  useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";


import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/store/modalStore";
import SocialQR from "../social-media/Social-qr";

export function WelcomeModal() {
  const { showWelcome, openWelcome, closeWelcomeAndOpenDisclaimer } =
    useModalStore();

  useEffect(() => {
    const hasSeenModal = sessionStorage.getItem("hasSeenWelcomeModal");
    if (!hasSeenModal) {
      // Trigger the store to open this modal
      openWelcome();
    }
  }, [openWelcome]);

  // The handleClose function now calls the specific action from the store
  const handleClose = () => {
    closeWelcomeAndOpenDisclaimer();
  };
  // Only render the modal on the homepage
  // if (typeof window !== "undefined" && window.location.pathname !== "/") {
  //   return null;
  // }
  return (
    <Dialog open={showWelcome}>
      <DialogContent
        className="p-0  border-0 w-[95vw] min-w-[90vw] sm:max-w-5xl h-[90vh] shadow-2xl flex flex-col "
        showCloseButton={false}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col h-full bg-background rounded-2xl "
        >
          {/* ====== Header Section: Essence & Mission ====== */}
          <div className="p-2 border-b bg-muted/30 flex-shrink-0">
            <div className="flex items-center gap-4 ">
              <div className="p-3 bg-primary/20 rounded-full">
                <Image
                  src="/images/logo.jpg"
                  width={42}
                  height={42}
                  alt="logo"
                  className="h-8 w-8 text-primary"
                />
              </div>
              <h1 className="text-xl md:text-xl font-bold text-foreground">
                 Saarthi Sangha
              </h1>
            </div>
          </div>

          {/* ====== Scrollable Main Content: Story & Image ====== */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 mb-5">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
                {/* Left Column: The Story */}
                <div className="prose prose-base dark:prose-invert max-w-none text-muted-foreground lg:w-[78%] w-full">
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">
                        A Journey of Resilience and Compassion
                    </h2>
                    <p>
                        Some destinies don&apos;t wait to be chosen—they choose their
                        warriors through trials that forge strength, wisdom, and
                        purpose. Mine is one such journey.
                    </p>
                    <p>
                        In 2020, when the world paused, I lost my job. My career had
                        been driven by ambition and aggression, but life humbled me. I
                        was forced to shed my ego and start again. That same year, I
                        lost my mother—a pain so deep it shattered me into pieces that
                        felt crushed beyond repair.
                    </p>
                    <p>Yet somehow, I rose.</p>
                    <p>
                        I embraced leadership again, this time with humility and
                        greater wisdom. But life had more to teach. A diagnosis of
                        malignant sciatic nerve tumor—a rare and aggressive
                        cancer—shook my world. I went through surgeries, chemotherapy,
                        radiation... and an avalanche of uncertainty. Anxiety wrapped
                        around me like a fog.
                    </p>
                    <p>
                        But in that darkness, I discovered a deeper light—patience,
                        awareness, inner calm. I connected with my consciousness in
                        ways I&apos;d never known before. I kept working, kept moving
                        forward, even in pain. Slowly, my focus shifted—from how I
                        looked, to who I was becoming. I realized that our true
                        purpose isn&apos;t just to survive, but to stand tall with others
                        who are still finding their ground.
                    </p>
                    <p>
                        I began speaking to those facing battles—friends, fighters,
                        survivors. I witnessed firsthand how one word, one song, one
                        act of kindness, or just one presence could transform
                        someone&apos;s world. Supporting others brought me joy deeper than
                        any achievement.
                    </p>
                    <p>
                        From this rebirth came <strong>Saarthi Sangha</strong>—a space
                        rooted in compassion, connection, and purpose. A community
                        where we share hope, where we guide those in pain toward
                        finding peace within, and where empathy turns into action.
                    </p>
                    <p className="font-semibold text-foreground">
                        It&apos;s not just a mission. It&apos;s a calling. Let&apos;s not just
                        fight—we&apos;re rediscovering self. And in lifting others, we
                        discover who we truly are.
                    </p>
                </div>

                {/* Right Column: The Image */}
                <div className="w-full lg:w-[22%] flex justify-center">
                    <div className="relative aspect-[4/5] w-full max-w-xs rounded-xl overflow-hidden shadow-lg">
                        <Image
                            src="/images/ourstoryPopUp.jpg"
                            alt="A person finding peace and resilience in nature"
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="(max-width: 1024px) 100vw, 30vw"
                            priority
                        />
                    </div>
                </div>
            </div>

            <hr className="bg-primary/80  mt-2" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mt-4">
                <div>
                    <h3 className="font-semibold text-lg text-foreground">
                        Core Essence:
                    </h3>
                    <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                        <p>
                            <strong>Saarthi:</strong> A trusted guide and mentor who
                            leads individuals on their path to healing.
                        </p>
                        <p>
                            <strong>Sangha:</strong> A united community built on
                            support, growth, and shared resilience.
                        </p>
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-foreground">
                        Our Mission:
                    </h3>
                    <blockquote className="mt-2 border-l-4 border-primary/50 pl-4 italic text-muted-foreground">
                        &quot;To create a space where every struggle finds guidance, every
                        individual receives support, and AI empowers healing –
                        ensuring no one ever feels alone.&quot;
                    </blockquote>
                </div>
            </div>
         <SocialQR />
        </div>

          {/* ====== Sticky Footer Section ====== */}
          <div className="p-6 border-t bg-background flex-shrink-0">
            <Button
              onClick={handleClose}
              size="sm"
              className="w-full h-10 text-lg"
            >
              Explore Saarthi Sangha
            </Button>
          </div>
        </motion.div>
       
      </DialogContent>
    </Dialog>
  );
}
