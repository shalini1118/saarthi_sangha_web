"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { allEvents, Event, EventCategory } from "@/lib/eventsData";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, User, Video } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { format } from "date-fns";

import { useRouter } from "next/navigation";
import { MentorshipBy } from "@/components/mentorship-provide";

const categories: EventCategory[] = [
  "Community",
  "Anxiety",
  "Depression",
  "Family Support",
];

export default function EventsPage() {
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(allEvents);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [pastEvents, setPastEvents] = useState<Event[]>([]);
  const [UpcomingEvents, setUpcomingEvents] = useState<Event[]>([]);

  const router = useRouter();

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredEvents(allEvents);

    } else {
      setFilteredEvents(
        allEvents.filter((event) => event.category === selectedCategory)
      );
    }
  }, [selectedCategory]);

  useEffect(() => {
   const now = new Date();
  // Set hours, minutes, seconds, and milliseconds to 0 for accurate date comparison
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  const filteredPastEvents = filteredEvents.filter(
    (event) => new Date(event.date) < today
  );
  
  const filteredUpcomingEvents = filteredEvents.filter(
    (event) => new Date(event.date) >= today
  );
    setPastEvents(filteredPastEvents);
    setUpcomingEvents(filteredUpcomingEvents);
  }, [filteredEvents]);

  return (
    <>
      <Header />
      <MentorshipBy/>
      <div className=" mx-auto py-10">
        {/* Hero Section */}
        <motion.div
          className="md:px-10 lg:px-28 xl:px-28 px-4 max-w-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-12">
            <Image
              src="/events/events.jpg"
              alt="A diverse group of people in a discussion"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                Webinars & Events
              </h1>
              <p className="mt-4 max-w-3xl text-muted-foreground">
                Delivering comprehensive outreach & education is the heart of
                our mission. Our goal is to ensure that mental health services
                and supports are readily accessible to everyone in need.
              </p>
            </div>
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Upcoming Events Grid */}
        <div className="md:px-10 lg:px-28 xl:px-28 px-4 max-w-screen">
          <h2 className="text-3xl font-bold mb-8">
            Upcoming Webinars & Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {UpcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="flex flex-col h-full overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="p-0 relative">
                    <div className="aspect-video w-full relative">
                      <Image
                        src={event.imageUrl}
                        alt={event.title}
                        width={350} // add width
                        height={150} // add height
                        // fill
                        // style={{ objectFit: "cover" }}
                      />
                      {event.isFree && (
                        <Badge
                          className="absolute top-3 right-3 text-sm"
                          variant="secondary"
                        >
                          Free Webinar
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col p-6">
                    <p className="text-sm font-semibold text-primary mb-2">
                      {format(event.date, "MMMM d, yyyy")} ({event.time})
                    </p>
                    <CardTitle className="text-xl mb-4">
                      {event.title}
                    </CardTitle>

                    <div className="flex flex-col gap-3 text-sm text-muted-foreground border-t border-b py-4 my-auto">
                      {event.instructor && event.instructor.length > 0 && (
                        <div className="flex items-center gap-3">
                          <User size={16} className="flex-shrink-0" />
                          <div>
                            <span className="font-semibold text-foreground">
                              {event.instructor[0].name}
                            </span>
                            <span className="ml-2 text-xs">
                              ({event.instructor[0].designation})
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-3">
                        <Clock size={16} className="flex-shrink-0" />
                        <span>{event.duration}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Video size={16} className="flex-shrink-0" />
                        <span>{event.venue}</span>
                      </div>
                    </div>

                    <CardDescription className="mt-4 flex-grow">
                      {event.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="px-6 bg-muted/30">
                    <Button
                      onClick={() =>
                        router.push(`/events/register/${event.id}`)
                      }
                      className="w-full"
                    >
                      Learn More & Register
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
            {filteredEvents.length === 0 && (
              <p className="text-muted-foreground col-span-full text-center">
                No events found for this category.
              </p>
            )}
          </div>
        </div>
        {/* Past Events Grid */}
        <div className="mt-10 md:px-10 lg:px-28 xl:px-28 px-4 max-w-screen">
          <h2 className="text-3xl font-bold mb-8">
            Past Webinars & Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="flex flex-col h-full overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="p-0 relative">
                    <div className="aspect-video w-full relative">
                      <Image
                        src={event.imageUrl}
                        alt={event.title}
                         width={350} // add width
                        height={150} // add height
                        // fill
                        // style={{ objectFit: "cover" }}
                      />
                      {event.isFree && (
                        <Badge
                          className="absolute top-3 right-3 text-sm"
                          variant="secondary"
                        >
                          Free Webinar
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col p-6">
                    <p className="text-sm font-semibold text-primary mb-2">
                      {format(event.date, "MMMM d, yyyy")} ({event.time})
                    </p>
                    <CardTitle className="text-xl mb-4">
                      {event.title}
                    </CardTitle>

                    <div className="flex flex-col gap-3 text-sm text-muted-foreground border-t border-b py-4 my-auto">
                      {event.instructor && event.instructor.length > 0 && (
                        <div className="flex items-center gap-3">
                          <User size={16} className="flex-shrink-0" />
                          <div>
                            <span className="font-semibold text-foreground">
                              {event.instructor[0].name}
                            </span>
                            <span className="ml-2 text-xs">
                              ({event.instructor[0].designation})
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-3">
                        <Clock size={16} className="flex-shrink-0" />
                        <span>{event.duration}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Video size={16} className="flex-shrink-0" />
                        <span>{event.venue}</span>
                      </div>
                    </div>

                    <CardDescription className="mt-4 flex-grow">
                      {event.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="px-6 bg-muted/30">
                    <Button
                      onClick={() =>
                        router.push(`/events/register/${event.id}`)
                      }
                      className="w-full"
                    >
                      Learn More & Register
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
            {filteredEvents.length === 0 && (
              <p className="text-muted-foreground col-span-full text-center">
                No events found for this category.
              </p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
