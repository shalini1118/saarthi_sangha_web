
"use client";
import { motion } from "framer-motion";
import { User, Mail, Phone, MessageSquare, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useState, useMemo, ChangeEvent } from "react";
import { ProcessingModal } from "@/components/ui/LoaderSpinner";
import { Badge } from "@/components/ui/badge";
import axios from "axios";

// Import Dialog components
import { Dialog, DialogContent, DialogTrigger} from "@/components/ui/dialog";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface ApiResponse {
  success: boolean;
  response: {
    bookingNo?: string;
    paymentLink: string;
    orderId: string;
  };
}

function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [processing, setProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState({
    title: "",
    description: "",
  });
  const [showTooltip, setShowTooltip] = useState(false);
  const [open, setOpen] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const isFormValid = useMemo(() => {
    return (
      formData.name.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.phone.trim() !== ""
    );
  }, [formData]);

  const handlePayment = async () => {
    if (!isFormValid) {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
      return;
    }

    setProcessing(true);
    setProcessingMessage({
      title: "Initializing Booking",
      description: "Please wait while we create your booking record.",
    });

    try {
      const payload = {
        eventId: "2",
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
      };

      const response = await axios.post<ApiResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/event/register`,
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success && response.data.response.paymentLink) {
        window.location.href = response.data.response.paymentLink;
      } else {
        throw new Error("Payment initialization failed");
      }
    } catch (error) {
      console.error("Payment error:", error);
      setProcessingMessage({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
      });
      setTimeout(() => setProcessing(false), 3000);
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            size="lg"
            className=""
            onClick={() => setOpen(true)}
          >
             Join Now for ₹99
             <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-lg w-full p-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="shadow-none border-none">
              <CardHeader>
                <CardTitle className="text-2xl">Join Our Community</CardTitle>
                <CardDescription>
                  Complete your details to proceed with payment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  className="space-y-4"
                  onSubmit={e => {
                    e.preventDefault();
                    handlePayment();
                  }}
                >
                  {/* Name Input */}
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name*</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="name"
                        name="name"
                        required
                        className="pl-10"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email*</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        required
                        className="pl-10"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone*</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="phone"
                        type="tel"
                        name="phone"
                        required
                        className="pl-10"
                        placeholder="+91 9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div className="space-y-2">
                    <Label htmlFor="message">Any Message (Optional)</Label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Textarea
                        id="message"
                        name="message"
                        className="pl-10"
                        placeholder="Your questions or notes..."
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="pt-4 space-y-4">
                    <Separator />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Program Fee</span>
                      <span>₹1000.00</span>
                    </div>
                    <div className="flex justify-between text-sm text-green-600 font-medium">
                      <span>Discount</span>
                      <span>-₹901.00</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total Payable</span>
                      <span>₹99.00</span>
                    </div>

                    {/* Payment Button with Popover */}
                    <Popover open={showTooltip} onOpenChange={setShowTooltip}>
                      <PopoverTrigger asChild>
                        <Button
                          className="w-full mt-4"
                          size="lg"
                          type="submit"
                        >
                          {!isFormValid && <Lock className="mr-2 h-4 w-4" />}
                          Pay Now
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80" align="center">
                        <div className="text-center p-2">
                          <p>Please fill out all required fields to proceed with payment</p>
                          <div className="flex gap-2 mt-2">
                            {!formData.name && <Badge variant="outline">Name</Badge>}
                            {!formData.email && <Badge variant="outline">Email</Badge>}
                            {!formData.phone && <Badge variant="outline">Phone</Badge>}
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>

                    <p className="text-xs text-gray-500 pt-2">
                      By continuing, you agree to our Terms and Privacy Policy.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </DialogContent>
      </Dialog>
      <ProcessingModal
        processing={processing}
        title={processingMessage.title}
        description={processingMessage.description}
      />
    </div>
  );
}

export default RegistrationForm;
