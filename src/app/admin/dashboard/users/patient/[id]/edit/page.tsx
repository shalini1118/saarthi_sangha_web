"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Save,
  User,
  VenusAndMars,
  Cake,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  gender: string;
  ageRange: string;
  dateOfBirth: string;
  profileImageKey: string;
}

interface User {
  user_id: number;
  name_of_user: string;
  profile: UserProfile;
}

export default function EditUserProfilePage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  // const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile>({
    id: Number(userId),
    firstName: "",
    lastName: "",
    gender: "",
    ageRange: "",
    dateOfBirth: "",
    profileImageKey: "",
  });

  const ageRanges = ["0-12", "13-17", "18-29", "30-49", "50+"];
  const genders = ["male", "female", "other", "prefer_not_to_say"];

  useEffect(() => {
    if (userId) {
      const fetchUserProfile = async () => {
        try {
          setLoading(true);
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}`
          );
          setProfile({
            id: response.data.user_id,
            firstName: response.data.profile?.firstName || "",
            lastName: response.data.profile?.lastName || "",
            gender: response.data.profile?.gender || "",
            ageRange: response.data.profile?.ageRange || "",
            dateOfBirth: response.data.profile?.dateOfBirth || "",
            profileImageKey: response.data.profile?.profileImageKey || "",
          });
        } catch (error) {
          toast.error("Failed to fetch user profile");
          console.error("Error fetching user:", error);
          router.push("/admin/users");
        } finally {
          setLoading(false);
        }
      };

      fetchUserProfile(); // Actually call the function
    }
  }, [userId, router]); // Added router to dependencies
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/update-profile`,
        profile
      );

      toast.success(response.data.message);
      router.push(`/admin/dashboard/users/patient/${userId}`);
    } catch (error) {
      toast.error("Failed to update profile");
      console.error("Error updating profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    // Implement your image upload logic here
    // This would typically upload to S3 or your storage solution
    // and return the profileImageKey
    const file = e.target.files?.[0];
    if (file) {
      // Simulate upload
      toast.loading("Uploading image...");
      setTimeout(() => {
        toast.dismiss();
        toast.success("Image uploaded successfully");
        setProfile({
          ...profile,
          profileImageKey: `profiles/${file.name}`,
        });
      }, 1500);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          <Button
            variant="outline"
            className="w-fit"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Profile
          </Button>

          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-48" />
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ))}
              <div className="md:col-span-2 flex justify-end gap-2">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-8">
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={() => router.push(`/admin/dashboard/users/patient`)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Button>
          <h1 className="text-2xl font-bold">Edit Patient Profile</h1>
          <div></div> {/* Spacer */}
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Profile Image Upload */}
              <div className="md:col-span-2 flex flex-col items-center gap-4">
                <div className="relative">
                  {profile.profileImageKey ? (
                    <Image
                      height={32}
                      width={32}
                      className="h-32 w-32 rounded-full object-cover border"
                      src={`/${profile.profileImageKey}`}
                      alt={`${profile.firstName} ${profile.lastName}`}
                    />
                  ) : (
                    <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center border">
                      <User className="h-16 w-16 text-muted-foreground" />
                    </div>
                  )}
                  <Label
                    htmlFor="profileImage"
                    className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground p-2 rounded-full cursor-pointer hover:bg-primary/90"
                  >
                    <Upload className="h-4 w-4" />
                    <input
                      id="profileImage"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </Label>
                </div>
              </div>

              {/* First Name */}
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={profile.firstName}
                  onChange={(e) =>
                    setProfile({ ...profile, firstName: e.target.value })
                  }
                  placeholder="Enter first name"
                />
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={profile.lastName}
                  onChange={(e) =>
                    setProfile({ ...profile, lastName: e.target.value })
                  }
                  placeholder="Enter last name"
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label htmlFor="gender">
                  <div className="flex items-center gap-2">
                    <VenusAndMars className="h-4 w-4" />
                    Gender
                  </div>
                </Label>
                <Select
                  value={profile.gender}
                  onValueChange={(value) =>
                    setProfile({ ...profile, gender: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    {genders.map((gender) => (
                      <SelectItem key={gender} value={gender}>
                        {gender
                          .split("_")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Age Range */}
              <div className="space-y-2">
                <Label htmlFor="ageRange">Age Range</Label>
                <Select
                  value={profile.ageRange}
                  onValueChange={(value) =>
                    setProfile({ ...profile, ageRange: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select age range" />
                  </SelectTrigger>
                  <SelectContent>
                    {ageRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">
                  <div className="flex items-center gap-2">
                    <Cake className="h-4 w-4" />
                    Date of Birth
                  </div>
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={profile.dateOfBirth}
                  onChange={(e) =>
                    setProfile({ ...profile, dateOfBirth: e.target.value })
                  }
                />
              </div>

              {/* Form Actions */}
              <div className="md:col-span-2 flex justify-end gap-2">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => router.push(`/admin/users/${userId}`)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
