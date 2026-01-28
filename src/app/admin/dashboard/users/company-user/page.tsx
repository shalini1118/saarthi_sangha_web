"use client";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  Search,
  ChevronLeft,
  ChevronRight,
  // Eye,
  // Edit,
  Mail,
  Phone,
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
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { useRouter } from "next/navigation";

interface User {
  user_id: number;
  name_of_user: string;
  email: string;
  mobile_no: string;
  is_active: boolean;
}

interface Company {
  company_id: number;
  company_name: string;
  industry: string;
}

interface CompanyEmployee {
  emp_id: number;
  company_emp_id: string;
  created_date: string;
  user: User;
  company: Company;
}

interface ApiResponse {
  success: boolean;
  data: CompanyEmployee[];
  total: number;
  page: number;
  totalPages: number;
}

interface CompanyOption {
  company_id: number;
  company_name: string;
}

interface Company {
  company_id: number;
  company_name: string;
  company_type: string;
  industry: string;
  employee_range: string;
  contact_person_name: string;
  contact_person_email: string;
  address: string;
  city: string;
  country: string;
  contact_no: string;
  user_id: number;
  is_active: boolean;
  created_date: string;
}

interface CompanyResponse {
  success: boolean;
  data: Company[];
}
export default function CompanyEmployeesPage() {
  // const router = useRouter();
  const [employees, setEmployees] = useState<CompanyEmployee[]>([]);
  const [companies, setCompanies] = useState<CompanyOption[]>([]);

  const [selectedCompany, setSelectedCompany] = useState<string>("All");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        const response = await axios.get<CompanyResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getAllCompanies`
        );
        if (response.data.success) {
          setCompanies(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching companies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get<ApiResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getCompanyEmployees`,
        {
          params: {
            company_id: selectedCompany,
            page: pagination.page,
            limit: pagination.limit,
            search: searchTerm,
          },
        }
      );

      if (response.data.success) {
        setEmployees(response.data.data);
        setPagination((prev) => ({
          ...prev,
          total: response.data.total,
          totalPages: response.data.totalPages,
        }));
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit, searchTerm, selectedCompany]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setPagination((prev) => ({ ...prev, page: 1 }));
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, selectedCompany]);

  const handleCompanyChange = (companyId: string) => {
    setSelectedCompany(String(companyId));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, page: newPage }));
    }
  };

  const stats = {
    total: pagination.total,
    active: employees.filter((emp) => emp.user.is_active).length,
    inactive: employees.filter((emp) => !emp.user.is_active).length,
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

    const endPage = Math.min(
      startPage + maxVisiblePages - 1,
      pagination.totalPages
    );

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
  // const handleViewProfile = (userId: number) => {
  //   router.push(`/admin/dashboard/users/patient/${userId}`);
  // };

  // const handleEditProfile = (userId: number) => {
  //   router.push(`/admin/dashboard/users/patient/${userId}/edit`);
  // };

  return (
    <div className="container mx-auto px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Employee Management
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage and view all company employees
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Select
            value={selectedCompany.toString()}
            onValueChange={handleCompanyChange}
            defaultValue="All"
          >
            <SelectTrigger className="w-full md:w-[280px]">
              <SelectValue placeholder="Select company" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All" defaultValue={"All"}>
                All Companies
              </SelectItem>
              {companies.map((company) => (
                <SelectItem
                  key={company.company_id}
                  value={company.company_id.toString()}
                >
                  {company.company_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or phone..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Employees
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">
                Across all departments
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Employees
              </CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.active}</div>
              <p className="text-xs text-muted-foreground">Currently active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Inactive Employees
              </CardTitle>
              <UserX className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.inactive}</div>
              <p className="text-xs text-muted-foreground">
                Not currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Current Company
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold truncate">
                {companies.find((c) => c.company_id === Number(selectedCompany))
                  ?.company_name || "All Companies"}
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {employees[0]?.company.industry || "Industry"}
              </p>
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
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Company ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  {/* <TableHead className="text-right">Actions</TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((employee) => (
                  <motion.tr
                    key={employee.emp_id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TableCell className="font-medium">
                      {employee.company_emp_id}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">
                          {employee.user.name_of_user}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          ID: {employee.user.user_id}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center gap-2">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{employee.user.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">
                            {employee.user.mobile_no}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">
                          {employee.company.company_name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {employee.company.industry}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          employee.user.is_active ? "default" : "secondary"
                        }
                        className={
                          employee.user.is_active
                            ? "bg-green-100 text-green-800 hover:bg-green-100"
                            : ""
                        }
                      >
                        {employee.user.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(employee.created_date).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {/* <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleViewProfile(employee.emp_id)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>View Profile</p>
                          </TooltipContent>
                        </Tooltip> */}

                        {/* <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleEditProfile(employee.user_id)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Edit Employee</p>
                          </TooltipContent>
                        </Tooltip> */}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {!loading && employees.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium">No employees found</h3>
            <p className="text-muted-foreground mt-2">
              {searchTerm
                ? "Try adjusting your search terms"
                : "No employees available for the selected company"}
            </p>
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
              {Math.min(pagination.page * pagination.limit, pagination.total)}
            </span>{" "}
            of <span className="font-medium">{pagination.total}</span> employees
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
