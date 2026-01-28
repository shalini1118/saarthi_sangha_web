"use client"
import React, { useState, useEffect } from 'react'
import { useParams } from "next/navigation";
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface RegistrationData {
  registration_id: number;
  registration_no: string;
  registrant_name: string;
  registrant_email: string;
  registrant_phone: string;
  payment_status: string;
  event: {
    title: string;
    description: string;
    event_date: string;
    start_time: string;
    event_type: string;
    zoom_link?: string;
    price: string;
    currency: string;
  };
}

const PaymentConfirmation = () => {
  const { id } = useParams();
  const [data, setData] = useState<RegistrationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/event/verify-payment/${id}`);
        const result = await response.json();
        
        if (result.success) {
          setData(result.response);
        } else {
          setError(result.message || 'Failed to fetch payment details');
        }
      } catch (err) {
        console.log(err);
        setError('An error occurred while fetching payment details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatTime = (timeString: string) => {
    return new Date(`1970-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex items-center justify-center">
              <XCircle className="w-12 h-12 text-red-500" />
            </div>
            <CardTitle className="text-center">Payment Verification Failed</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground">{error}</p>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button variant="outline" onClick={() => window.location.href = '/'}>
              Return Home
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const isPaid = data.payment_status === 'Paid';
  const isOnline = data.event.event_type === 'online';

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto"
      >
        <Card className="overflow-hidden">
          <CardHeader className="bg-blue-600 text-white">
            <div className="flex items-center space-x-4">
              {isPaid ? (
                <CheckCircle2 className="w-10 h-10" />
              ) : (
                <Clock className="w-10 h-10" />
              )}
              <div>
                <CardTitle>
                  {isPaid ? 'Payment Successful!' : 'Payment Processing'}
                </CardTitle>
                <CardDescription className="text-blue-100">
                  {isPaid 
                    ? 'Your event registration is confirmed' 
                    : 'We are processing your payment'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="space-y-6">
              {/* Registration Details */}
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Registration Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Registration Number</p>
                    <p className="font-medium">{data.registration_no}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge variant={isPaid ? 'default' : 'secondary'}>
                      {data.payment_status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{data.registrant_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{data.registrant_email}</p>
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Event Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Event</p>
                    <p className="font-medium">{data.event.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">
                      {formatDate(data.event.event_date)} at {formatTime(data.event.start_time)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-medium capitalize">{data.event.event_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount Paid</p>
                    <p className="font-medium">
                      {data.event.currency} {data.event.price}
                    </p>
                  </div>
                </div>
              </div>

              {/* Online Event Specific */}
              {isOnline && data.event.zoom_link && (
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Join Instructions</h3>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      This is an online event. Use the link below to join:
                    </p>
                    <Button asChild variant="link" className="pl-0">
                      <a href={data.event.zoom_link} target="_blank" rel="noopener noreferrer">
                        Join Zoom Meeting
                      </a>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex flex-col sm:flex-row justify-between gap-4">
            <Button variant="outline" onClick={() => window.location.href = '/'}>
              Back to Home
            </Button>
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Confirmation sent to {data.registrant_email}
              </p>
            </div>
          </CardFooter>
        </Card>

        {/* Additional Help Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center text-sm text-muted-foreground"
        >
          <p>Need help? Contact us at support@saarthisangha.com</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PaymentConfirmation;