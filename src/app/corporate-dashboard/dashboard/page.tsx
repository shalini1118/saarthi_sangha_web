'use client'
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Users,
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  FileText,
  TrendingUp,
} from "lucide-react";
import {
  interpretGad7Score,
  interpretMsqScore,
  interpretPhq9Score,
  interpretPssScore,
} from "@/store/corporateAssesmentStoreApi";
import { useAuthStore } from "@/store/userAuthStore";
import { TrendsChart } from "../components/dashboard/TrendsChart";

// Temporary placeholder for TrendsChart - replace with your actual component
const TrendsChartSection = ({ selectedTest }: { selectedTest: string }) => (
  <Card>
    <CardHeader>
      <CardTitle>Assessment Trends</CardTitle>
      <CardDescription>
        View trends and analytics for employee assessments
      </CardDescription>
    </CardHeader>
    <CardContent>  
        <TrendsChart selectedTest={selectedTest} />
    </CardContent>
  </Card>
);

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

interface StatsData {
  totalEmployees: number;
  assessmentsCompleted: number;
  completionRate: string;
  pendingAssessments: number;
}

const ITEMS_PER_PAGE = 10;

const AssessmentDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [assessmentUsers, setAssessmentUsers] = useState<AssessmentUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [stats, setStats] = useState<StatsData>({
    totalEmployees: 0,
    assessmentsCompleted: 0,
    completionRate: "0",
    pendingAssessments: 0,
  });
  const [activeTab, setActiveTab] = useState("employee-assessments");
  const companyId = user?.company_id?.toString();

  const fetchData = useCallback(async () => {
    if (!companyId) return;
    try {
      setLoading(true);
      const [assessmentResponse, statsResponse] = await Promise.all([
        axios.get<AssessmentResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/getAssessmentSubmissions/${companyId}`,
          {
            params: {
              page: currentPage,
              per_page: ITEMS_PER_PAGE,
            },
          }
        ),
        axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/getCompanyAssessmentStats`,
          {
            company_id: companyId,
            assessment_id: 1,
          }
        ),
      ]);

      if (assessmentResponse.data.success) {
        setAssessmentUsers(assessmentResponse.data.data);
        setTotalPages(assessmentResponse.data.total_pages || 1);
        setTotalRecords(
          assessmentResponse.data.total || assessmentResponse.data.data.length
        );
      }

      if (statsResponse.data.success) {
        const data = statsResponse.data.response[0];
        setStats({
          totalEmployees: data.total_employees,
          assessmentsCompleted: data.total_submissions,
          completionRate: (
            (data.total_submissions / data.total_employees) *
            100
          ).toFixed(1),
          pendingAssessments: data.total_employees - data.total_submissions,
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setAssessmentUsers([]);
      setTotalPages(1);
      setTotalRecords(0);
    } finally {
      setLoading(false);
    }
  }, [companyId, currentPage]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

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
          className="flex items-center justify-center min-w-[80px]"
        >
          <span
            className={`text-xs font-medium text-center ${interpretation.color}`}
            title={interpretation.description}  style ={{ textWrap: "balance" }}
          >
            {interpretation.level}
          </span>
        </Badge>
      );
    },
    []
  );

  const StatsCard = useCallback(
    ({
      title,
      value,
      description,
      icon: Icon,
      iconColor,
    }: {
      title: string;
      value: string | number;
      description: string;
      icon: React.ElementType;
      iconColor: string;
    }) => (
      <Card className="relative overflow-hidden transition-all duration-200 hover:shadow-md">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <Icon className={`h-4 w-4 ${iconColor}`} />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </CardContent>
      </Card>
    ),
    []
  );

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const getVisiblePages = () => {
      const pages = [];
      const maxVisible = 5;
      let start = Math.max(1, currentPage - 2);
      const end = Math.min(totalPages, start + maxVisible - 1);

      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      return pages;
    };

    return (
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-muted-foreground">
          Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
          {Math.min(currentPage * ITEMS_PER_PAGE, totalRecords)} of{" "}
          {totalRecords} entries
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {getVisiblePages().map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => handlePageChange(page)}
              className="h-8 w-8 p-0 text-xs"
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  };

  const skeletonRows = useMemo(
    () =>
      Array.from({ length: ITEMS_PER_PAGE }, (_, i) => (
        <TableRow key={i}>
          <TableCell>
            <Skeleton className="h-4 w-32" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-4 w-24" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-6 w-20 mx-auto" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-6 w-20 mx-auto" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-6 w-20 mx-auto" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-6 w-20 mx-auto" />
          </TableCell>
        </TableRow>
      )),
    []
  );

  if (!companyId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Company Not Found</h3>
            <p className="text-muted-foreground text-center">
              Unable to load company assessment data.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Assessment Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Employee mental health and job satisfaction assessments
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Employees"
            value={stats.totalEmployees}
            description="Registered in system"
            icon={Users}
            iconColor="text-blue-500"
          />
          <StatsCard
            title="Assessments Completed"
            value={stats.assessmentsCompleted}
            description="Total submissions"
            icon={FileText}
            iconColor="text-green-500"
          />
          <StatsCard
            title="Completion Rate"
            value={`${stats.completionRate}%`}
            description="Assessment participation"
            icon={CheckCircle}
            iconColor="text-purple-500"
          />
          <StatsCard
            title="Pending Assessments"
            value={stats.pendingAssessments}
            description="Awaiting completion"
            icon={AlertCircle}
            iconColor="text-amber-500"
          />
        </div>

        {/* Main Content Tabs */}
        <Tabs 
          defaultValue="employee-assessments" 
          className="w-full"
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <TabsList className="grid w-full grid-cols-2 p-1 rounded-lg bg-muted/50">
            <TabsTrigger
              value="employee-assessments"
              className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Users className="h-4 w-4" />
              Employee Assessments ({stats.assessmentsCompleted})
            </TabsTrigger>
            <TabsTrigger
              value="trends"
              className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <TrendingUp className="h-4 w-4" />
              Trends & Analytics
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Employee Assessments */}
          <TabsContent value="employee-assessments" className="mt-6 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Assessment Results</CardTitle>
                <CardDescription>
                  {totalRecords} employee{totalRecords !== 1 ? "s" : ""}{" "}
                  completed assessments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[280px]">Employee</TableHead>
                        <TableHead className="w-[130px]">Contact</TableHead>
                        <TableHead className="w-[90px] text-center">
                          GAD-7
                        </TableHead>
                        <TableHead className="w-[90px] text-center">
                          PHQ-9
                        </TableHead>
                        <TableHead className="w-[90px] text-center">
                          PSS
                        </TableHead>
                        <TableHead className="w-[110px] text-center">
                          MSQ
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        skeletonRows
                      ) : assessmentUsers.length > 0 ? (
                        assessmentUsers.map((user) => (
                          <TableRow
                            key={user.user_id}
                            className="hover:bg-muted/50"
                          >
                            <TableCell>
                              <div className="flex flex-col">
                                <div
                                  className="font-medium truncate"
                                  title={user.name}
                                >
                                  {user.name}
                                </div>
                                <div
                                  className="text-sm text-muted-foreground truncate"
                                  title={user.email}
                                >
                                  {user.email}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm font-mono">
                                {user.mobile}
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              <ScoreBadge
                                score={user.section_scores[1] || 0}
                                interpretFunction={interpretGad7Score}
                              />
                            </TableCell>
                            <TableCell className="text-center">
                              <ScoreBadge
                                score={user.section_scores[2] || 0}
                                interpretFunction={interpretPhq9Score}
                              />
                            </TableCell>
                            <TableCell className="text-center">
                              <ScoreBadge
                                score={user.section_scores[4] || 0}
                                interpretFunction={interpretPssScore}
                              />
                            </TableCell>
                            <TableCell className="text-center">
                              <ScoreBadge
                                score={user.section_scores[3] || 0}
                                interpretFunction={interpretMsqScore}
                              />
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-12">
                            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium mb-2">
                              No Assessment Data
                            </h3>
                            <p className="text-muted-foreground">
                              No employees have completed assessments yet.
                            </p>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
                {renderPagination()}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Trends & Analytics */}
          <TabsContent value="trends" className="mt-6">
            <TrendsChartSection selectedTest="1" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AssessmentDashboard;