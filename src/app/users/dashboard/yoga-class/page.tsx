// app/dashboard/events/page.tsx
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
  Loader2,
  Calendar,
  Clock,
  Link as LinkIcon,
  CheckCircle,
  XCircle,
  MapPin,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "react-hot-toast";
import UpcomingEvent from "@/app/online-class/UpcomingEvent";
import { useAuthStore } from "@/store/userAuthStore";
interface Event {
  event_id: number;
  title: string;
  description: string;
  event_date: string;
  start_time: string;
  event_type: string;
  zoom_link: string;
  price: string;
  currency: string;
  status: string;
  created_date: string;
  modified_date: string;
}

interface Registration {
  registration_id: number;
  registration_no: string;
  event_id: number;
  registrant_name: string;
  registrant_email: string;
  registrant_phone: string;
  payment_status: string;
  payment_gateway: string;
  gateway_transaction_id: string | null;
  gateway_response: string;
  email_sent: boolean;
  created_date: string;
  modified_date: string;
  event: Event;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data?: Registration[];
  event?: Event;
}

export default function UserEventsPage() {
  const [registration, setRegistration] = useState<Registration | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    const fetchUserRegistration = async () => {
      try {
        const response = await axios.post<ApiResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/event/getUserEvents`,
          {
            regNo: user?.registration_no,
            eventId: "2",
          }
        );

        if (response.data.success && response.data.data?.length) {
          setRegistration(response.data.data[0]);
        }
      } catch (error) {
        console.error("Error fetching registration:", error);
        toast.error("Failed to fetch registration details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserRegistration();
  }, [user]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(":");
    const hourNum = parseInt(hours, 10);
    const period = hourNum >= 12 ? "PM" : "AM";
    const displayHour = hourNum % 12 || 12;
    return `${displayHour}:${minutes} ${period}`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Event Details</h1>

      {registration ? (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>{registration.event.title}</CardTitle>
                <CardDescription className="mt-2">
                  {registration.event.description}
                </CardDescription>
              </div>
              <Badge
                variant={
                  registration.event.status === "upcoming"
                    ? "default"
                    : "secondary"
                }
              >
                {registration.event.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <span>{formatDate(registration.event.event_date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span>{formatTime(registration.event.start_time)}</span>
              </div>
              <div className="flex items-center space-x-2">
                {registration.event.event_type === "online" ? (
                  <LinkIcon className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                )}
                <span className="capitalize">
                  {registration.event.event_type}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                {registration.payment_status === "Paid" ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
                <span>Payment: {registration.payment_status}</span>
              </div>
            </div>

            {registration.event.event_type === "online" &&
              registration.event.zoom_link && (
                <div className="mt-4">
                  <h3 className="font-medium mb-2">Zoom Meeting Link</h3>
                  <a
                    href={registration.event.zoom_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {registration.event.zoom_link}
                  </a>
                </div>
              )}

            <div className="mt-6">
              <h3 className="font-medium mb-2">Your Registration Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p>{registration.registrant_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p>{registration.registrant_email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p>{registration.registrant_phone}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="text-center py-8">
          <UpcomingEvent />
        </div>
      )}
    </div>
  );
}
