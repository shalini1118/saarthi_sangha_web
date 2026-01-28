"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";

interface Event {
  id: string;
  title: string;
  link: string;
}

interface Ad {
  ad_id: number;
  title: string;
  description: string;
  link: string;
  image_url: string;
  start_date: string;
  end_date: string;
  is_active: boolean;
  priority: number;
  target_audience: string;
  created_at: string;
  updated_at: string;
}

interface ApiResponse {
  statusCode: number;
  message: string;
  data: Ad[];
  success: boolean;
}

export function OngoingEventsStrip() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get<ApiResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/ads/active`
        );
        const result = response.data;

        if (result.success && result.data) {
          const apiEvents: Event[] = result.data.map((ad) => ({
            id: ad.ad_id.toString(),
            title: ad.title,
            link: ad.link,
          }));
          setEvents(apiEvents);
        } 
      } catch (error) {
        console.error("Error fetching events:", error);
        setEvents([
          {
            id: "1",
            title: "Join our Online Yoga and Meditation Classes – Only ₹99 per month!",
            link: "/online-class",
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (isLoading) {
    return (
      <div className="bg-primary/10 text-primary-foreground py-2 px-4 text-sm font-medium flex items-center justify-center">
        <div className="animate-pulse">Loading events...</div>
      </div>
    );
  }

  if (!events.length) {
    return null;
  }

  return (
    <div 
      className="bg-primary/80 text-primary-foreground overflow-hidden relative w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      ref={containerRef}
    >
      <div className="container mx-auto py-2 px-4 flex items-center w-full">
        <div className="flex items-center mr-4 shrink-0">
          <Info className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">Ongoing Events:</span>
        </div>

        <div className="flex-1 overflow-hidden w-full">
          <motion.div
            className="flex whitespace-nowrap"
            ref={contentRef}
            animate={{
              x: isHovered ? 0 : ['0%', '-100%'],
            }}
            transition={{
              duration: events.length * 15, // Adjust speed based on content length
              ease: "linear",
              repeat: Infinity,
            }}
            style={{ width: 'fit-content' }}
          >
            {[...events, ...events].map((event, index) => (
              <div 
                key={`${event.id}-${index}`} 
                className="inline-flex items-center mr-8 px-2"
              >
                <a
                  href={event.link}
                  className={cn(
                    "text-sm hover:text-primary transition-colors whitespace-nowrap",
                    "after:content-['•'] after:mx-4 last:after:content-none"
                  )}
                >
                  {event.title}
                </a>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}