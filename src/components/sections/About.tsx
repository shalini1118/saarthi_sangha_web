
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28  bg-[#AEDFF7]">
      <div className="lg:px-28 md:px-10  mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 items-center">
          
          <div className="flex justify-center lg:order-last relative">
            <Image 
              src="/images/hero3.jpg"
              alt="Portrait of the founder"
              width={550}
              height={550}
              className="rounded-lg shadow-2xl z-10"
            />
            {/* Decorative background shape */}
            <div className="absolute w-[80%] h-[80%] bg-[#A8D5BA] rounded-lg top-[-20px] left-[-20px] z-0"></div>
          </div>

          {/* --- CONTENT COLUMN --- */}
          <div className="lg:order-first">
            {/* Subtitle for context */}
            <p className="font-semibold text-[#8C6E58] mb-2">Our Journey</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#333333] mb-6 leading-tight">
              From Hardship to Hope: The Story of Saarthi Sangha
            </h2>

            {/* A styled blockquote for emphasis */}
            <blockquote className="relative border-l-4 border-[#8C6E58] pl-6 my-8">
              <p className="text-lg text-[#666666] italic">
                From overcoming personal hardships, professional setbacks, and a rare form of critical disease, our founder discovered a <strong>truth—strength lies in  together</strong> .
              </p>
            </blockquote>

            <p className="text-base md:text-lg text-[#666666] leading-relaxed mb-8">
              This journey led to the creation of Saarthi Sangha, a <strong>safe space where mentorship, professional counseling, and AI-driven support</strong> empower individuals to navigate life&apos;s uncertainties.
            </p>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-[#A8D5BA]">
                <AccordionTrigger className="text-lg font-semibold text-[#8C6E58] hover:no-underline text-left">
                  Our Mission
                </AccordionTrigger>
                <AccordionContent className="text-[#666666]">
                  <p className="text-base md:text-lg text-[#666666] leading-relaxed mb-8">
                    To provide accessible mental health solutions through verified mentors, certified counselors, and AI-powered guidance,<strong> building a compassionate support system where individuals thrive</strong>.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-[#A8D5BA]">
                <AccordionTrigger className="text-lg font-semibold text-[#8C6E58] hover:no-underline text-left">
                  Our Vision
                </AccordionTrigger>
                <AccordionContent className="text-[#666666]">
                  <p className="text-base md:text-lg text-[#666666] leading-relaxed mb-8">
                    <strong>A world where mental health is prioritized, stigma is eliminated, and resilience is shared by everyone, for everyone.</strong>
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}