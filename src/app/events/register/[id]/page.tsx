"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios, { isAxiosError } from "axios";
import { format } from "date-fns";
import {
  Clock,
  User,
  Video,
  Calendar,
  Mail,
  Phone,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { allEvents, Event } from "@/lib/eventsData";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MentorshipBy } from "@/components/mentorship-provide";

interface RegistrationResponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    webinarId: number;
    name: string;
    email: string;
    phone: string;
    isReminderSent: boolean;
    createdAt: string;
    updatedAt: string;
  };
  webinar: Event;
}

export default function WebinarRegistrationPage() {
  const { id } = useParams();
  const [webinar, setWebinar] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [registrationLoading, setRegistrationLoading] = useState(false);
  const [registrationError, setRegistrationError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [apiResponse, setApiResponse] = useState<RegistrationResponse | null>(
    null
  );

  const now = new Date();
  // Set hours, minutes, seconds, and milliseconds to 0 for accurate date comparison
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  useEffect(() => {
    const foundWebinar = allEvents.find(
      (event) => String(event.id) === String(id)
    );
    if (foundWebinar) {
      setWebinar(foundWebinar);
      setLoading(false);
      return;
    }

    const fetchWebinar = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/webinar/${id}`
        );
        if (response.data.success) {
          setWebinar(response.data.webinar);
        } else {
          setError("Webinar not found");
        }
      } catch (err) {
        setError("Failed to load webinar details");
        console.error("Error fetching webinar:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWebinar();
  }, [id]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegistrationLoading(true);
    setRegistrationError("");
    setSuccessMsg("");

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/webinar/register`,
        {
          webinarId: id,
          name,
          email,
          phone,
        }
      );

      if (res.status === 201 && res.data.success) {
        setSuccessMsg(res.data.message);
        setApiResponse(res.data);
      } else {
        setRegistrationError(res.data.message || "Registration failed.");
      }
    } catch (err) {
      let errorMessage = "An unexpected error occurred. Please try again.";

      if (isAxiosError(err)) {
        if (err.response) {
          errorMessage =
            err.response.data.message || "An error occurred on the server.";
        } else if (err.request) {
          errorMessage =
            "Could not connect to the server. Please check your network.";
        } else {
          errorMessage = "An error occurred while preparing the request.";
        }
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }

      setRegistrationError(errorMessage);
    } finally {
      setRegistrationLoading(false);
    }
  };

  const handleAddToCalendar = () => {
    if (!webinar) return;

    const startTime = new Date(webinar.date);
    const durationMinutes =
      typeof webinar.duration === "number" ? webinar.duration : 60;
    const endTime = new Date(startTime.getTime() + durationMinutes * 60 * 1000);

    const formatDateForGoogle = (date: Date) => {
      return date.toISOString().replace(/-|:|\.\d+/g, "");
    };

    const calendarUrl = [
      "https://www.google.com/calendar/render?action=TEMPLATE",
      `&text=${encodeURIComponent("Sarthi Sangha: " + webinar.title)}`,
      `&dates=${formatDateForGoogle(startTime)}/${formatDateForGoogle(
        endTime
      )}`,
      `&details=${encodeURIComponent(
        "Join us for this important session!\n\n" +
          webinar.description +
          "\n\nJoin Link: " +
          (apiResponse?.webinar.meetingLink || "To be provided")
      )}`,
      `&location=${encodeURIComponent(
        apiResponse?.webinar.meetingLink || "Online"
      )}`,
    ].join("");

    window.open(calendarUrl, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <MentorshipBy/>
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center space-y-4">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p>Loading webinar details...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !webinar) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center space-y-4 max-w-md p-6">
            <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
            <h2 className="text-2xl font-bold">Webinar Not Found</h2>
            <p>{error || "The requested webinar could not be found."}</p>
            <Button asChild>
              <a href="/events">Browse All Events</a>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
          {/* New Layout with Left and Right Sections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row gap-8"
          >
            {/* Left Card - Webinar Details */}
            <div className="lg:w-[65%]">
              <Card className="h-full">
                <CardHeader>
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-6 bg-gray-100">
                    <div className="flex justify-center">
                      <Image
                        src={webinar.imageUrl}
                        alt={webinar.title}
                        height={500}
                        width={600}
                        //   fill
                        className="object-cover align-middle text-center justify-center flex"
                        priority
                        quality={90}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                        <div className="space-y-2">
                          <Badge variant="secondary" className="w-fit">
                            {webinar.category}
                          </Badge>
                          <h1 className="text-3xl sm:text-4xl font-bold text-purple-50">
                            {webinar.title}
                          </h1>
                        </div>
                        {webinar.isFree && (
                          <Badge className="text-sm bg-green-600 hover:bg-green-700 w-fit">
                            Free Webinar
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      About This Webinar
                    </h2>
                    <p className="text-muted-foreground mb-6 whitespace-pre-line">
                      {webinar.description}
                    </p>
                  </div>

                  {webinar.targetAudience && (
                    <div>
                      <h3 className="text-xl font-semibold mb-3">
                        Who Should Attend
                      </h3>
                      <p className="text-muted-foreground">
                        {webinar.targetAudience}
                      </p>
                    </div>
                  )}

                  {webinar.instructor && webinar.instructor.length > 0 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold">Instructor</h3>
                      <div className="flex flex-col sm:flex-row items-start gap-6 p-6 bg-muted/50 rounded-lg border">
                        <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0 border-4 border-white shadow-md">
                          <Image
                            src={
                              webinar.instructor[0].profile ||
                              "/default-instructor.jpg"
                            }
                            alt={webinar.instructor[0].name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-2">
                          <div>
                            <h4 className="font-bold text-lg">
                              {webinar.instructor[0].name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {webinar.instructor[0].designation}
                            </p>
                          </div>
                          <p className="text-sm whitespace-pre-line">
                            {webinar.instructor[0].bio}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Card - Event Details and Form */}
            <div className="lg:w-[35%] space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Event Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">
                        {format(new Date(webinar.date), "EEEE, MMMM d, yyyy")}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {webinar.time} ({webinar.duration} mins)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary shrink-0" />
                    <p>{webinar.venue}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Video className="h-5 w-5 text-primary shrink-0" />
                    <a
                      href={webinar.zoomLink}
                      target="_blank"
                      className="underline text-blue-400"
                    >
                      Webinar Link - Click Here
                    </a>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-3">
                  {!successMsg && webinar.meetingLink && (
                    <Button asChild className="w-full" size="lg">
                      <a
                        href={webinar.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Video className="mr-2 h-4 w-4" />
                        Join Webinar Now
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>

              {/* Registration Form */}
              {webinar.date < today && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl text-destructive">
                      Registration Closed
                    </CardTitle>
                  </CardHeader>
                </Card>
              )}
              {webinar.date >= today && (
                <div>
                  {!successMsg ? (
                    <Card>
                      <CardHeader>
                        <CardTitle>Register for this Webinar</CardTitle>
                        <CardDescription>
                          Fill out the form below to secure your spot.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {registrationError && (
                          <Alert variant="destructive" className="mb-6">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Registration Error</AlertTitle>
                            <AlertDescription>
                              {registrationError}
                            </AlertDescription>
                          </Alert>
                        )}
                        <form onSubmit={handleRegister} className="space-y-4">
                          <div className="space-y-1">
                            <label
                              htmlFor="name"
                              className="text-sm font-medium"
                            >
                              Full Name{" "}
                              <span className="text-destructive">*</span>
                            </label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="name"
                                type="text"
                                placeholder="Your full name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="pl-9"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="email"
                              className="text-sm font-medium"
                            >
                              Email Address{" "}
                              <span className="text-destructive">*</span>
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="email"
                                type="email"
                                placeholder="your.email@example.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="pl-9"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="phone"
                              className="text-sm font-medium"
                            >
                              Phone Number
                            </label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="phone"
                                type="tel"
                                placeholder="+91 (123) 456-7890"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="pl-9"
                              />
                            </div>
                          </div>

                          <Button
                            type="submit"
                            className="w-full mt-4"
                            size="lg"
                            disabled={registrationLoading}
                          >
                            {registrationLoading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Registering...
                              </>
                            ) : (
                              "Complete Registration"
                            )}
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card>
                      <CardHeader className="text-center">
                        <div className="flex justify-center mb-4">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1, rotate: 360 }}
                            transition={{
                              type: "spring",
                              stiffness: 260,
                              damping: 20,
                            }}
                            className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full"
                          >
                            <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
                          </motion.div>
                        </div>
                        <CardTitle>Registration Confirmed!</CardTitle>
                        <CardDescription>{successMsg}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4 text-left p-6 bg-muted/50 rounded-lg border">
                        <h3 className="font-semibold text-lg mb-4">
                          Your Registration Details
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>Name: {apiResponse?.data.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>Email: {apiResponse?.data.email}</span>
                          </div>
                          {apiResponse?.data.phone && (
                            <div className="flex items-center gap-3">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <span>Phone: {apiResponse.data.phone}</span>
                            </div>
                          )}
                        </div>

                        <hr className="my-4" />

                        <h3 className="font-semibold text-lg mb-3">
                          Webinar Information
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <span>
                              {format(
                                new Date(
                                  apiResponse?.webinar.date || webinar.date
                                ),
                                "EEEE, MMMM d, yyyy"
                              )}{" "}
                              at {apiResponse?.webinar.time || webinar.time}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>
                              {apiResponse?.webinar.duration ||
                                webinar.duration}{" "}
                              minutes
                            </span>
                          </div>
                          <div className="flex items-start gap-3">
                            <Video className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <span>
                              Join Link:{" "}
                              <a
                                href={apiResponse?.webinar.meetingLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline"
                              >
                                {apiResponse?.webinar.meetingLink}
                              </a>
                            </span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex flex-col gap-3">
                        <Button asChild className="w-full" size="lg">
                          <a
                            href={apiResponse?.webinar.meetingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Video className="mr-2 h-4 w-4" />
                            Join Webinar Now
                          </a>
                        </Button>
                        <Button
                          onClick={handleAddToCalendar}
                          variant="outline"
                          className="w-full"
                          size="lg"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          Add to Calendar
                        </Button>
                      </CardFooter>
                    </Card>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
