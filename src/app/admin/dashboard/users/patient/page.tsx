"use client";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import {
  Edit,
  Eye,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface UserProfile {
  firstName: string;
  lastName: string;
  profileImageKey: string;
}

interface User {
  user_id: number;
  name_of_user: string;
  email: string;
  mobile_no: string;
  is_active: boolean;
  user_type: string;
  registration_no: string;
  created_date: string;
  profile: UserProfile;
}

interface ApiResponse {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  totalPages: number;
  currentPage: number;
  users: User[];
}

type UserTypeFilter = "All" | "CompanyAdmin" | "Patient";

interface PaginationState {
  page: number;
  limit: number;
  totalPages: number;
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
}

const USER_TYPE_ROLE_MAP: Record<UserTypeFilter, number> = {
  All: 1,
  CompanyAdmin: 5,
  Patient: 1
};

const DEBOUNCE_DELAY = 300;

export default function UsersListPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [userTypeFilter, setUserTypeFilter] = useState<UserTypeFilter>("All");
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
  });

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      
      const roleId = USER_TYPE_ROLE_MAP[userTypeFilter];
      
      const response = await axios.get<ApiResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/get-all`,
        {
          params: {
            page: pagination.page,
            userType: userTypeFilter,
            limit: pagination.limit,
            search: searchTerm,
            role: roleId,
          },
        }
      );

      setPagination(prev => ({
        ...prev,
        totalPages: response.data.totalPages,
        totalUsers: response.data.totalUsers,
        activeUsers: response.data.activeUsers,
        inactiveUsers: response.data.inactiveUsers,
      }));
      
      setUsers(response.data.users);
    } catch (error) {
      toast.error("Failed to fetch users");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, pagination.limit, pagination.page, userTypeFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setPagination(prev => ({ ...prev, page: 1 }));
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm]);

  const toggleUserStatus = async (userId: number, currentStatus: boolean) => {
    try {
      const response = await axios.patch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}/status`,
        { is_active: !currentStatus }
      );

      toast.success(response.data.message);
      fetchUsers();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update user status");
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  const handleUserTypeChange = (value: UserTypeFilter) => {
    setUserTypeFilter(value);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleViewProfile = (userId: number) => {
    router.push(`/admin/dashboard/users/patient/${userId}`);
  };

  const handleEditProfile = (userId: number) => {
    router.push(`/admin/dashboard/users/patient/${userId}/edit`);
  };

  const renderUserAvatar = (user: User) => {
    if (user.profile?.profileImageKey) {
      return (
        <Image
          width={40}
          height={40}
          className="h-10 w-10 rounded-full object-cover"
          src={`/${user.profile.profileImageKey}`}
          alt={`${user.profile.firstName} ${user.profile.lastName}`}
        />
      );
    }
    
    return (
      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
        <span className="text-sm font-medium">
          {user.profile?.firstName?.charAt(0) || ""}
          {user.profile?.lastName?.charAt(0) || ""}
        </span>
      </div>
    );
  };

  const renderPaginationButtons = () => {
    const maxVisiblePages = 5;
    let startPage: number;
    
    if (pagination.totalPages <= maxVisiblePages) {
      startPage = 1;
    } else if (pagination.page <= 3) {
      startPage = 1;
    } else if (pagination.page >= pagination.totalPages - 2) {
      startPage = pagination.totalPages - 4;
    } else {
      startPage = pagination.page - 2;
    }
    
    const endPage = Math.min(startPage + maxVisiblePages - 1, pagination.totalPages);
    
    return Array.from({ length: endPage - startPage + 1 }, (_, i) => {
      const pageNum = startPage + i;
      return (
        <Button
          key={pageNum}
          variant={pagination.page === pageNum ? "default" : "outline"}
          size="sm"
          onClick={() => handlePageChange(pageNum)}
        >
          {pageNum}
        </Button>
      );
    });
  };

  return (
    <div className="container mx-auto px-4 py-2">
      <Toaster position="top-right" />
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-bold mb-6">Patient Management</h1>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Select value={userTypeFilter} onValueChange={handleUserTypeChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a user type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              {/* <SelectItem value="Employee">Employee</SelectItem> */}
              <SelectItem value="CompanyAdmin">Company Admin</SelectItem>
              <SelectItem value="Patient">Patient</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search Phone / Email"
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Patients
              </CardTitle>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4 text-muted-foreground"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pagination.totalUsers}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Patients
              </CardTitle>
              <Check className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pagination.activeUsers}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Inactive Patients
              </CardTitle>
              <X className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {pagination.inactiveUsers}
              </div>
            </CardContent>
          </Card>
        </div>

        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <motion.tr
                    key={user.user_id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <TableCell>{user.registration_no}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {renderUserAvatar(user)}
                        <div>
                          <div className="font-medium">
                            {user.profile?.firstName} {user.profile?.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {user.name_of_user}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.mobile_no}</TableCell>
                    <TableCell>
                      <Badge
                        variant={user.is_active ? "default" : "destructive"}
                        className="cursor-pointer"
                        onClick={() => toggleUserStatus(user.user_id, user.is_active)}
                      >
                        {user.is_active ? (
                          <>
                            <Check className="h-3 w-3 mr-1" /> Active
                          </>
                        ) : (
                          <>
                            <X className="h-3 w-3 mr-1" /> Inactive
                          </>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleViewProfile(user.user_id)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>View Profile</p>
                          </TooltipContent>
                        </Tooltip>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleEditProfile(user.user_id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium">
              {(pagination.page - 1) * pagination.limit + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium">
              {Math.min(pagination.page * pagination.limit, pagination.totalUsers)}
            </span>{" "}
            of <span className="font-medium">{pagination.totalUsers}</span> patients
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            {renderPaginationButtons()}
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}