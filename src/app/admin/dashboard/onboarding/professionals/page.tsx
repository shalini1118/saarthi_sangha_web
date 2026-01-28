"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import axios from "axios";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";
// Form schema
const formSchema = z.object({
  fname: z.string().min(2, "First name must be at least 2 characters"),
  lname: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  mobile_no: z.string().min(10, "Phone must be at least 10 digits"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  gender: z.string().min(1, "Gender is required"),
  role_id: z.string().min(1, "Role is required"), // Changed to string to match select value
  specialties: z.string().min(1, "Specialty is required"),
  experience: z.string().min(1, "Experience is required"),
  qualification: z.string().min(1, "Qualification is required"),
  degree: z.string().min(1, "Degree is required"),
  bio: z.string().min(25, "Bio must be at least 25 characters"),
  fee_amount: z.string().min(1, "Fee amount is required"),
  discount_fee_amount: z.string().optional(),
  about_description: z
    .string()
    .min(100, "About must be at least 100 characters"),
  provider_type: z.string().min(1, "Provider type is required"),
  user_type: z.string().min(1, "User type is required"),
  userpic: z.instanceof(File).optional(),
});

const roles = [
  { id: "2", label: "Psychologist" },
  { id: "3", label: "Dietician" },
  { id: "4", label: "Mentor" },
  { id: "5", label: "Life Coach" },
];

const providerTypes = [
  { value: "External", label: "External" },
  { value: "Internal", label: "Internal" },
];

const userTypes = [
  { value: "Guest", label: "Guest" },
  { value: "Member", label: "Member" },
];

export default function ProfessionalOnboarding() {
  const [step, setStep] = useState(1);
  const [previewImage, setPreviewImage] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fname: "",
      lname: "",
      email: "",
      mobile_no: "",
      password: "",
      gender: "",
      role_id: "2",
      specialties: "",
      experience: "",
      qualification: "",
      degree: "",
      bio: "",
      fee_amount: "",
      discount_fee_amount: "",
      about_description: "",
      provider_type: "Internal",
      user_type: "Member",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      // const formData = new FormData();

      // // Append all fields to formData
      // Object.entries(values).forEach(([key, value]) => {
      //   if (key === "userpic" && value) {
      //     formData.append(key, value);
      //   } else if (value !== undefined && value !== null) {
      //     formData.append(key, value.toString());
      //   }
      // });

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/wellnessProvider/registerWellnessProvider`,
        values
        // {
        //   headers: {
        //     "Content-Type": "multipart/form-data",
        //   },
        // }
      );
      if (response.status === 200) {
        toast.success(
          "Registration successful! "
        );
        console.log("Registration successful:", response.data);
        // Reset form and step
        form.reset(); 
        setStep(1);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(
          "Registration error:",
          error.response?.data || error.message
        );
        toast.error(
          error.response?.data?.message ||
            "Registration failed. Please try again."
        );
      } else {
        console.error("Registration error:", error);
        toast.error("An unexpected error occurred. Please try again.");
      }
    }
  };

  const nextStep = async () => {
    const fields: Array<keyof z.infer<typeof formSchema>> =
      step === 1
        ? ["fname", "lname", "email", "mobile_no", "password", "gender"]
        : step === 2
        ? [
            "role_id",
            "specialties",
            "experience",
            "qualification",
            "degree",
            "fee_amount",
            "discount_fee_amount",
          ]
        : [];

    const isValid = await form.trigger(fields);
    if (isValid) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("userpic", file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <Toaster position="top-right" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Professional Onboarding
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Step 1: Basic Information */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="fname"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="First Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lname"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Last Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="mobile_no"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (123) 456-7890" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="••••••••"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex space-x-4"
                            >
                              <FormItem className="flex items-center space-x-2">
                                <FormControl>
                                  <RadioGroupItem value="male" />
                                </FormControl>
                                <FormLabel>Male</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-2">
                                <FormControl>
                                  <RadioGroupItem value="female" />
                                </FormControl>
                                <FormLabel>Female</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-2">
                                <FormControl>
                                  <RadioGroupItem value="other" />
                                </FormControl>
                                <FormLabel>Other</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-end">
                      <Button type="button" onClick={nextStep}>
                        Next
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Professional Details */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div>
                      <FormLabel>Profile Photo</FormLabel>
                      <div className="flex flex-wrap">
                        <div className="mt-4 flex items-center gap-4">
                          <label className="cursor-pointer inline-block">
                            <Button type="button" asChild>
                              <span>Select Photo</span>
                            </Button>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleImageChange}
                            />
                          </label>
                          <Avatar className="h-24 w-24 mb-2">
                            <AvatarImage
                              src={previewImage}
                              alt="Profile Photo"
                            />
                            <AvatarFallback>
                              {form.watch("fname")?.charAt(0) || ""}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    </div>

                    <FormField
                      control={form.control}
                      name="role_id"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Professional Role</FormLabel>
                          <FormControl>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Please Select Role" />
                              </SelectTrigger>
                              <SelectContent>
                                {roles.map((option) => (
                                  <SelectItem key={option.id} value={option.id}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="specialties"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Specialty (Comma Separated)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="CBT, Anxiety, Depression, Relationship Counselling"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="experience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Years of Experience</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="8" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="qualification"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Highest Qualification</FormLabel>
                          <FormControl>
                            <Input placeholder="Phd in Psychology" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="degree"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Degrees</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="BA, MA, PGD in Counselling, PhD in Psychology"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="fee_amount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Fee Amount</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="1000"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="discount_fee_amount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Discount Fee (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="800"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="provider_type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Provider Type</FormLabel>
                          <FormControl>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Please Select Provider Type" />
                              </SelectTrigger>
                              <SelectContent>
                                {providerTypes.map((option) => (
                                  <SelectItem
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="user_type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>User Type</FormLabel>
                          <FormControl>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Please Select User Type" />
                              </SelectTrigger>
                              <SelectContent>
                                {userTypes.map((option) => (
                                  <SelectItem
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        type="button"
                        onClick={prevStep}
                      >
                        Back
                      </Button>
                      <Button type="button" onClick={nextStep}>
                        Next
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Bio & About */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <FormField
                      control={form.control}
                      name="bio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Short Bio</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="A psychologist with over 8+ years of experience..."
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="about_description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>About You</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Hello, I am Manasi Chaudhary, a counselling psychologist..."
                              rows={6}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        type="button"
                        onClick={prevStep}
                      >
                        Back
                      </Button>
                      <Button type="submit">Complete Registration</Button>
                    </div>
                  </motion.div>
                )}
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
