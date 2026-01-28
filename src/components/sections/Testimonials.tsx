// app/components/sections/Testimonials.tsx
"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const stories = [
  {
    quote: "Resilience turned a cancer diagnosis into a mission of empowerment. This community gave me the strength to not only heal but to help others do the same.",
    author: "Navneet",
    role: "Patient turned Mentor",
    imageSrc: "/images/navneet.jpg" // Path relative to /public
  },
  // {
  //   quote: "Structured therapy and daily AI check-ins helped me break free from chronic stress. I finally found the emotional balance and clarity I was searching for.",
  //   author: "David L.",
  //   role: "Therapy Client",
  //   imageSrc: "/images/avatar.jpg",
  // },
  // {
  //   quote: "Saarthi Sangha’s unique blend of community and technology truly changed my life. I've never felt so supported or understood. It’s a game-changer.",
  //   author: "Priya K.",
  //   role: "Community Member",
  //   imageSrc: "/images/avatar.jpg",
  // },
  // {
  //   quote: "Saarthi &quot;s unique blend of community and technology truly changed my life. I've never felt so supported or understood. It’s a game-changer.",
  //   author: "Priya K.",
  //   role: "Community Member",
  //   imageSrc: "/images/avatar.jpg",
  // },
];

export function Testimonials() {
  return (
    // FIX: Corrected className for background color and width
    <section id="stories" className="py-20 sm:py-28 bg-[#E0F7FA] w-full">
      <div className="md:px-10 lg:px-28 mx-auto px-4">
        <div className="text-center max-w-7xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#333333]">
            Inspiring Journeys of  Hope
          </h2>
          <p className="mt-4 text-lg text-[#666666]">
            Real stories of strength, perseverance, and transformation from our community.
          </p>
        </div>

        {/* Adjusted max-width for the new card design */}
        <Carousel className="w-full max-w-screen mx-auto" opts={{ loop: true }}>
          <CarouselContent className="-ml-4">
            {stories.map((story, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card className="h-full overflow-hidden bg-white shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2">
                <CardContent className="p-0 flex flex-col">
                  <div className="p-6 bg-slate-50 flex-grow">
                <p className="text-base italic text-[#666666]">
                  &quot;{story.quote}&quot;
                </p>
                  </div>
                  <div className="flex items-center gap-4 p-6 bg-[#D2F8C3]">
                <Image
                  src={story.imageSrc}
                  alt={`Photo of ${story.author}`}
                  width={60}
                  height={60}
                  className="rounded-full border-2 border-white object-cover"
                />
                <div>
                  <p className="font-bold text-[#333333]">{story.author}</p>
                  <p className="text-sm text-[#8C6E58] font-medium">
                    {story.role}
                  </p>
                </div>
                  </div>
                </CardContent>
              </Card>
            </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* Updated arrow button styles */}
          <CarouselPrevious
            className="bg-[#009688] text-black hidden sm:inline-flex border-none shadow-md hover:bg-[#00796B] hover:text-yellow-300 transition-colors duration-200"
          />
          <CarouselNext
            className="bg-[#009688] text-black hidden sm:inline-flex border-none shadow-md hover:bg-[#00796B] hover:text-yellow-300 transition-colors duration-200"
          />
        </Carousel>
      </div>
    </section>
  );
}