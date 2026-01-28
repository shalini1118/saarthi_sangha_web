"use client";

import { useState, useEffect } from "react";
import axios, { AxiosError } from "axios";
import { motion } from "framer-motion";
import {
  Calendar,
  Link as LinkIcon,
  ZoomIn,
  //   Loader,
} from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import toast, { Toaster } from "react-hot-toast";
import Loader from "@/components/ui/Loader";

type Webinar = {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  zoomLink: string;
  meetingLink: string;
  status: "Upcoming" | "Completed";
  category: string;
  videoLink?: string;
};

export default function EventsPage() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);
  const [statusFilter, setStatusFilter] = useState<"Upcoming" | "Completed">(
    "Upcoming"
  );
  const [loading, setLoading] = useState({
    webinars: true,
    registrations: false,
  });

  const fetchWebinars = async (status: string) => {
    setLoading((prev) => ({ ...prev, webinars: true }));
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/webinar/?status=${status}`
      );
      setWebinars(res.data.data);
      if (res.data.data.length > 0) {
        setSelectedWebinar(res.data.data[0]);
      } else {
        setSelectedWebinar(null);
      }
    } catch (error) {
      const err = error as AxiosError<{ error: string }>;

      toast.error(err.response?.data?.error || "Failed to fetch webinars");
    } finally {
      setLoading((prev) => ({ ...prev, webinars: false }));
    }
  };

  useEffect(() => {
    fetchWebinars(statusFilter);
  }, [statusFilter]);

  return (
    <div className="container py-12">
      <Toaster />
      {/* Header with Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Webinars & Events
          </h1>
          <p className="text-lg text-muted-foreground">
            Join our expert-led sessions to expand your knowledge.
          </p>
        </div>

        <Tabs
          value={statusFilter}
          onValueChange={(value) =>
            setStatusFilter(value as "Upcoming" | "Completed")
          }
          className="flex justify-center"
        >
          <TabsList>
            <TabsTrigger value="Upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="Completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>
      </motion.div>

      {/* Loading State */}
      {loading.webinars && (
        // <div className="flex justify-center py-12">
        //   <Loader className="w-8 h-8 animate-spin text-primary" />
        // </div>
        <Loader />
      )}

      {/* Webinars Grid */}
      {!loading.webinars && (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {webinars.map((webinar) => (
            <motion.div
              key={webinar.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedWebinar(webinar)}
              className={`cursor-pointer transition-all ${
                selectedWebinar?.id === webinar.id
                  ? "ring-2 ring-primary"
                  : "hover:ring-1 hover:ring-border"
              } rounded-lg`}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        webinar.status === "Upcoming"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                      }`}
                    >
                      {webinar.status}
                    </span>
                    <span className="inline-flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {format(new Date(webinar.date), "MMM d, yyyy")}
                    </span>
                  </div>
                  <CardTitle>{webinar.title}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-2">
                    {webinar.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button asChild className="w-full" variant="outline">
                    {webinar.status === "Upcoming" ? (
                      <a
                        href={webinar.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center"
                      >
                        <ZoomIn className="w-5 h-5 mr-2" />
                        Join Webinar
                      </a>
                    ) : (
                      <span className="flex items-center">
                        <LinkIcon className="w-5 h-5 mr-2" />
                        {webinar.videoLink ? (
                          <a
                            href={webinar.videoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {" "}
                            View Recording
                          </a>
                        ) : (
                          <span className="text-muted-foreground">
                            No Recording Available
                          </span>
                        )}
                      </span>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading.webinars && webinars.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="mx-auto max-w-md">
            <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-medium mb-2">
              No {statusFilter.toLowerCase()} webinars
            </h3>
            <p className="text-muted-foreground">
              {statusFilter === "Upcoming"
                ? "Check back later for new sessions."
                : "Browse our upcoming webinars instead."}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
