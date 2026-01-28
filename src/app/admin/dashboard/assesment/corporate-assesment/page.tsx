
"use client";
import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Building,
  Download,
  Search,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import AssessmentReportChartPage from "../assessment-report/[id]/page";
import {
  interpretGad7Score,
  interpretMsqScore,
  interpretPhq9Score,
  interpretPssScore,
} from "@/store/corporateAssesmentStoreApi";
import ExportCompanyAssessmentDataButton from "../../../components/ExportCompanyAssessmentData";
import StatsCards from "./StatsCards";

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

interface AssessmentUser {
  user_id: number;
  name: string;
  mobile: string;
  email: string;
  section_scores: {
    [key: string]: number;
  };
}

interface AssessmentResponse {
  success: boolean;
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: AssessmentUser[];
}

interface CompanyResponse {
  success: boolean;
  data: Company[];
}
const ITEMS_PER_PAGE = 10;
const DEBOUNCE_DELAY = 300;

const AdminDashboard = () => {
  const router = useRouter();
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [companies, setCompanies] = useState<Company[]>([]);
  const [assessmentUsers, setAssessmentUsers] = useState<AssessmentUser[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [companyType, setCompanyType] = useState("");
  
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const downloadExcel = useCallback(async (companyId: string) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/user-report/${companyId}`,
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `company_${companyId}_assessment_data.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download error:", error);
    }
  }, []);

  const handleDownload = useCallback(async () => {
    if (!selectedCompany) return;
    setLoading(true);
    await downloadExcel(selectedCompany);
    setLoading(false);
  }, [selectedCompany, downloadExcel]);

  const fetchAssessmentData = useCallback(
    async (companyId: string, page: number, search: string = "") => {
      try {
        setLoading(true);
        const response = await axios.get<AssessmentResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/getAssessmentSubmissions/${companyId}`,
          {
            params: {
              page,
              per_page: ITEMS_PER_PAGE,
              search: search || undefined,
            },
          }
        );

        if (response.data.success) {
          setAssessmentUsers(response.data.data);
          setTotalPages(response.data.total_pages || 1);
          setTotalRecords(response.data.total || response.data.data.length);
        }
      } catch (error) {
        console.error("Error fetching assessment data:", error);
        setAssessmentUsers([]);
        setTotalPages(1);
        setTotalRecords(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // const fetchStats = useCallback(async (companyId: string) => {
  //   try {
  //     const response = await axios.post(
  //       `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/getCompanyAssessmentStats`,
  //       {
  //         company_id: companyId,
  //         assessment_id: 1,
  //       }
  //     );

  //     if (response.data.success) {
  //       const data = response.data.response[0];
  //       setStats({
  //         totalEmployees: data.total_employees,
  //         assessmentsCompleted: data.total_submissions,
  //         completionRate: (
  //           (data.total_submissions / data.total_employees) *
  //           100
  //         ).toFixed(2),
  //         pendingAssessments: data.total_employees - data.total_submissions,
  //       });
  //     }
  //   } catch (error) {
  //     console.error("Error fetching stats:", error);
  //   }
  useEffect(() => {
    if (!selectedCompany) return;
    const comp = companies.find(
      (c) => c.company_id.toString() === selectedCompany
    );
    if (comp && (comp.company_type === "school" || comp.company_type === "college")) {
      setCompanyType("school");
    } else {
      setCompanyType("");
    }
  }, [selectedCompany, companies]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        const response = await axios.get<CompanyResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getAllCompanies`
        );
        if (response.data.success) {
          setCompanies(response.data.data);
          if (response.data.data.length > 0) {
            const firstCompany = response.data.data[0].company_id.toString();
            setSelectedCompany(firstCompany);
          }
        }
      } catch (error) {
        console.error("Error fetching companies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  useEffect(() => {
    if (selectedCompany) {
      fetchAssessmentData(selectedCompany, currentPage, searchTerm);
      // fetchStats(selectedCompany);
    }
  }, [selectedCompany, currentPage, fetchAssessmentData,searchTerm]);

  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      if (selectedCompany) {
        setCurrentPage(1);
        fetchAssessmentData(selectedCompany, 1, searchTerm);
      }
    }, DEBOUNCE_DELAY);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchTerm, selectedCompany, fetchAssessmentData]);

  const filteredUsers = useMemo(
    () => assessmentUsers,
    [assessmentUsers]
  );

  const handleCompanyChange = useCallback((value: string) => {
    setSelectedCompany(value);
    setCurrentPage(1);
    setSearchTerm("");
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setCurrentPage(newPage);
  }, []);

  const ScoreBadge = useCallback(
    ({
      score,
      interpretFunction,
    }: {
      score: number;
      interpretFunction: (score: number) => any;
    }) => {
      const interpretation = interpretFunction(score);
      return (
        <Badge 
          variant="outline" 
          className="flex items-center gap-1 w-fit min-w-[80px] justify-center"
        >
          <span
            className={`text-xs font-medium  ${interpretation.color}`}
             style ={{ textWrap: "balance" }}
            title={interpretation.description}
          >
            {interpretation.level}
          </span>
        </Badge>
      );
    },
    []
  );

  const renderPaginationButtons = () => {
    const maxVisiblePages = 5;
    let startPage: number;
    
    if (totalPages <= maxVisiblePages) {
      startPage = 1;
    } else if (currentPage <= 3) {
      startPage = 1;
    } else if (currentPage >= totalPages - 2) {
      startPage = totalPages - 4;
    } else {
      startPage = currentPage - 2;
    }
    
    const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);
    
    return Array.from({ length: endPage - startPage + 1 }, (_, i) => {
      const pageNum = startPage + i;
      return (
        <Button
          key={pageNum}
          variant={currentPage === pageNum ? "default" : "outline"}
          size="sm"
          onClick={() => handlePageChange(pageNum)}
          className="w-8 h-8 p-0"
        >
          {pageNum}
        </Button>
      );
    });
  };

  const skeletonRows = useMemo(() => 
    Array.from({ length: ITEMS_PER_PAGE }, (_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-4 w-32" /></TableCell>
        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
        <TableCell><Skeleton className="h-6 w-20" /></TableCell>
        <TableCell><Skeleton className="h-6 w-20" /></TableCell>
        <TableCell><Skeleton className="h-6 w-20" /></TableCell>
        <TableCell><Skeleton className="h-6 w-20" /></TableCell>
        <TableCell><Skeleton className="h-8 w-16" /></TableCell>
      </TableRow>
    )), []
  );

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className=" no-print flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Corporate Assessment Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Monitor and analyze employee assessment data
            </p>
          </div>
          <Button
            onClick={handleDownload}
            disabled={loading || !selectedCompany}
            className="bg-primary hover:bg-primary/90"
            size="sm"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            Export Data (Question&apos;s Wise)
          </Button>
        </div>
       <ExportCompanyAssessmentDataButton companyId="12" assessmentId={1} className="mb-4" />

        {/* Filters Card */}
        <Card className="no-print">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Building className="h-5 w-5 text-primary" />
              Company/ School Selection & Search
            </CardTitle>
            <CardDescription>
              Select a company/ school and search for specific employees
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
              <div className="w-full lg:w-1/3">
                <Select
                  value={selectedCompany}
                  onValueChange={handleCompanyChange}
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select company" />
                  </SelectTrigger>
                  <SelectContent>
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
              </div>
              <div className="w-full lg:w-2/3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search employees by name or email..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    disabled={loading}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading && !assessmentUsers.length && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary mr-3" />
            <span className="text-lg">Loading assessment data...</span>
          </div>
        )}

        {/* Content */}
        {!loading && selectedCompany && (
          <>
           <div className="no-print">
            <StatsCards  companyId={(selectedCompany).toString()}   assessmentId={1} />
           </div>

            {/* Chart Section */}
            <div>
              <AssessmentReportChartPage
                params={{ companyId: selectedCompany , companyType: companyType}}
              />
            </div>

            {/* Results Table */}
            <Card className="no-print">
              <CardHeader>
                <CardTitle>{companyType =="school"? "Students" : "Employees"} Assessment Results</CardTitle>
                <CardDescription>
                  {totalRecords} employee{totalRecords !== 1 ? 's' : ''} found
                  {searchTerm && ` matching "${searchTerm}"`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[250px]">{companyType =="school"? "Students" : "Employees"}</TableHead>
                        <TableHead className="w-[120px]">Contact</TableHead>
                        <TableHead className="w-[80px]">GAD-7</TableHead>
                        <TableHead className="w-[80px]">PHQ-9</TableHead>
                        <TableHead className="w-[80px]">PSS</TableHead>
                       {!['college', 'school'].includes(companies.find((company) => company.company_id.toString() === selectedCompany)?.company_type ?? '') ? <TableHead className="w-[140px]">MSQ</TableHead> : null}
                        <TableHead className="w-[80px] text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading && skeletonRows}
                      {!loading && filteredUsers.map((user) => (
                        <TableRow key={user.user_id} className="hover:bg-muted/50">
                          <TableCell>
                            <div className="flex flex-col min-w-0">
                              <div className="font-medium truncate" title={user.name}>
                                {user.name}
                              </div>
                              <div className="text-sm text-muted-foreground truncate" title={user.email}>
                                {user.email}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm font-mono">{user.mobile}</div>
                          </TableCell>
                          <TableCell>
                            <ScoreBadge
                              score={user.section_scores[1] || 0}
                              interpretFunction={interpretGad7Score}
                            />
                          </TableCell>
                          <TableCell>
                            <ScoreBadge
                              score={user.section_scores[2] || 0}
                              interpretFunction={interpretPhq9Score}
                            />
                          </TableCell>
                          <TableCell>
                            <ScoreBadge
                              score={user.section_scores[4] || 0}
                              interpretFunction={interpretPssScore}
                            />
                          </TableCell>

                            {!['college', 'school'].includes(companies.find((company) => company.company_id.toString() === selectedCompany)?.company_type ?? '') ? <TableCell>
                            <ScoreBadge
                              score={user.section_scores[3] || 0}
                              interpretFunction={interpretMsqScore}
                            />
                          </TableCell> : null}
                          {/* <TableCell>
                            <ScoreBadge
                              score={user.section_scores[3] || 0}
                              interpretFunction={interpretMsqScore}
                            />
                          </TableCell> */}
                          <TableCell className="text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                router.push(
                                  `/admin/dashboard/assesment/user-result/${user.user_id}`
                                )
                              }
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Empty State */}
                {!loading && filteredUsers.length === 0 && (
                  <div className="text-center py-12">
                    <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No employees found</h3>
                    <p className="text-muted-foreground mt-1">
                      {searchTerm 
                        ? "Try adjusting your search terms" 
                        : "No assessment data available for the selected company"
                      }
                    </p>
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-6">
                    <div className="text-sm text-muted-foreground">
                      Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
                      {Math.min(currentPage * ITEMS_PER_PAGE, totalRecords)} of{" "}
                      {totalRecords} entries
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      {renderPaginationButtons()}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {/* No Companies State */}
        {!loading && companies.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Building className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No companies available</h3>
              <p className="text-muted-foreground text-center">
                There are no companies registered in the system yet.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;