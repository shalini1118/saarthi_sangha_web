
"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

interface YoutubeVideo {
  id: number;
  title: string;
  link: string;
  embed_code: string;
  published_at: string;
}

const YoutubeSection = () => {
  const [videos, setVideos] = useState<YoutubeVideo[]>([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Fetch API
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/socialMedia?type=youtube`); // adjust URL if needed
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setVideos(data.data);
        }
      } catch (error) {
        console.error("Error fetching YouTube videos:", error);
      }
    };
    fetchVideos();
  }, []);

  const nextVideo = () => {
    setCurrentVideoIndex((prev) =>
      prev === videos.length - 1 ? 0 : prev + 1
    );
  };

  const prevVideo = () => {
    setCurrentVideoIndex((prev) =>
      prev === 0 ? videos.length - 1 : prev - 1
    );
  };

  return (
    <div className="py-10 sm:py-10 bg-white w-full">
      <section className="mx-auto px-4 lg:px-28">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Youtube className="h-6 w-6 text-red-600" />
            <h2 className="text-xl font-bold">Latest Videos</h2>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={prevVideo}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextVideo}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Video Carousel */}
        <div className="relative overflow-hidden rounded-xl">
          <motion.div
            ref={carouselRef}
            className="flex transition-transform gap-4"
            animate={{ x: `-${currentVideoIndex * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {videos.map((video, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-full max-w-lg mx-auto aspect-video relative"
              >
                <iframe
                  src={`${video.embed_code}?autoplay=0&mute=1`}
                  title={video.title}
                  className="w-full h-full rounded-lg"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ))}
            {videos.length === 0 && (
              <div className="flex items-center justify-center w-full h-64">
                <p className="text-gray-500">No videos available</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center mt-3 gap-2">
          {videos.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentVideoIndex(idx)}
              className={`h-2 transition-all rounded-full ${
                currentVideoIndex === idx ? "bg-primary w-6" : "bg-gray-300 w-2"
              }`}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default YoutubeSection;
