"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Edit,
  Mail,
  Phone,
  User,
  Calendar,
  BadgeInfo,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

interface User {
  user_id: number;
  registration_no: string;
  name_of_user: string;
  mobile_no: string;
  email: string;
  is_active: boolean;
  user_type: string;
  created_date: string;
  role: {
    role_name: string;
  };
  profile: {
    firstName: string;
    lastName: string;
    gender: string;
    ageRange: string;
    dateOfBirth: string;
    profileImageKey: string;
  };
}

export default function UserProfilePage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id;
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      const fetchUserProfile = async () => {
        try {
          setLoading(true);
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}`
          );
          setUser(response.data);
        } catch (error) {
          toast.error("Failed to fetch user profile");
          console.error("Error fetching user:", error);
          router.push("/admin/users");
        } finally {
          setLoading(false);
        }
      };
      fetchUserProfile();
    }
  }, [userId, router]);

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
            Back to Patients
          </Button>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Profile Card Skeleton */}
            <Card className="w-full md:w-1/3">
              <CardHeader>
                <Skeleton className="h-8 w-24" />
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4">
                <Skeleton className="h-32 w-32 rounded-full" />
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
                <div className="w-full space-y-4 mt-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </CardContent>
            </Card>

            {/* Details Card Skeleton */}
            <Card className="w-full md:w-2/3">
              <CardHeader>
                <Skeleton className="h-8 w-24" />
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="outline"
          className="w-fit"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Patients
        </Button>
        <div className="mt-8 text-center">
          <p className="text-lg">User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-8">
        <div className="flex justify-between items-center">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Patients
          </Button>
          <Button
            onClick={() =>
              router.push(`/admin/dashboard/users/patient/${userId}/edit`)
            }
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Profile Card */}
          <Card className="w-full md:w-1/3">
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              {user.profile?.profileImageKey ? (
                <Image
                  width={32}
                  height={32}
                  className="h-32 w-32 rounded-full object-cover border"
                  src={`/${user.profile.profileImageKey}`}
                  alt={`${user.profile.firstName} ${user.profile.lastName}`}
                />
              ) : (
                <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center border">
                  <span className="text-4xl font-medium">
                    {user.profile?.firstName?.charAt(0) || ""}
                    {user.profile?.lastName?.charAt(0) || ""}
                  </span>
                </div>
              )}

              <h2 className="text-xl font-semibold">
                {user.profile?.firstName} {user.profile?.lastName}
              </h2>

              <Badge variant={user.is_active ? "default" : "destructive"}>
                {user.is_active ? "Active" : "Inactive"}
              </Badge>

              <div className="w-full space-y-4 mt-4">
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {user.role?.role_name || "Patient"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <BadgeInfo className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{user.registration_no}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {user.email || "Not provided"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{user.mobile_no}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    Joined: {new Date(user.created_date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Details Card */}
          <Card className="w-full md:w-2/3">
            <CardHeader>
              <CardTitle>Patient Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  First Name
                </h3>
                <p className="font-medium">
                  {user.profile?.firstName || "Not provided"}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Last Name
                </h3>
                <p className="font-medium">
                  {user.profile?.lastName || "Not provided"}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Gender
                </h3>
                <p className="font-medium capitalize">
                  {user.profile?.gender || "Not provided"}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Age Range
                </h3>
                <p className="font-medium">
                  {user.profile?.ageRange || "Not provided"}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Date of Birth
                </h3>
                <p className="font-medium">
                  {user.profile?.dateOfBirth
                    ? new Date(user.profile.dateOfBirth).toLocaleDateString()
                    : "Not provided"}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Account Type
                </h3>
                <p className="font-medium capitalize">{user.user_type}</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Account Status
                </h3>
                <Badge variant={user.is_active ? "default" : "destructive"}>
                  {user.is_active ? "Active" : "Inactive"}
                </Badge>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Registered On
                </h3>
                <p className="font-medium">
                  {new Date(user.created_date).toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
