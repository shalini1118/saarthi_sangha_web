// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// // import { DatePicker } from "@/components/ui/date-picker";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { Loader2, Search, Filter, Mail, Phone } from "lucide-react";

// type TestResult = {
//   test_result_id: number;
//   email: string;
//   phone: string;
//   test_name: string;
//   score: number;
//   severity_level: string;
//   contacted: boolean;
//   remarks: string;
//   createdAt: string;
// };

// export default function AdminDashboard() {
//   const router = useRouter();
//   const [testResults, setTestResults] = useState<TestResult[]>([]);
//   const [stats, setStats] = useState({
//     totalTests: 0,
//     contacted: 0,
//     notContacted: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: 10,
//     total: 0,
//     totalPages: 1,
//   });
//   const [filters, setFilters] = useState({
//     search: "",
//     contacted: "false",
//     startDate: "",
//     endDate: "",
//   });
//   const [selectedResult, setSelectedResult] = useState<TestResult | null>(null);
//   const [remarks, setRemarks] = useState("");
//   const [isDialogOpen, setIsDialogOpen] = useState(false);

//   const fetchTestResults = async () => {
//     try {
//       setLoading(true);
//       const params = new URLSearchParams({
//         page: pagination.page.toString(),
//         limit: pagination.limit.toString(),
//         ...(filters.search && { search: filters.search }),
//         ...(filters.contacted && { contacted: filters.contacted }),
//         ...(filters.startDate && { startDate: filters.startDate }),
//         ...(filters.endDate && { endDate: filters.endDate }),
//       });

//       const response = await axios.get(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/test-results/get?${params.toString()}`
//       );

//       setTestResults(response.data.data);
//       setPagination({
//         ...pagination,
//         total: response.data.pagination.total,
//         totalPages: response.data.pagination.totalPages,
//       });
//     } catch (error) {
//       console.error("Error fetching test results:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchStats = async () => {
//     try {
//       const response = await axios.get("/api/test-results/stats");
//       setStats(response.data);
//     } catch (error) {
//       console.error("Error fetching stats:", error);
//     }
//   };

//   useEffect(() => {
//     fetchTestResults();
//     fetchStats();
//   }, [pagination.page, filters]);

//   const handleContact = async () => {
//     if (!selectedResult) return;

//     try {
//       await axios.patch(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/test-results/update/${selectedResult.test_result_id}/contact`,
//         {
//           contacted: true,
//           remarks,
//         }
//       );
//       fetchTestResults();
//       fetchStats();
//       setIsDialogOpen(false);
//     } catch (error) {
//       console.error("Error updating contact status:", error);
//     }
//   };

//   const severityColor = (level: string) => {
//     switch (level) {
//       case "Severe":
//         return "bg-red-100 text-red-800";
//       case "Moderate":
//         return "bg-yellow-100 text-yellow-800";
//       case "Mild":
//         return "bg-blue-100 text-blue-800";
//       default:
//         return "bg-green-100 text-green-800";
//     }
//   };

//   return (
//     <div className="container mx-auto py-8">
//       <h1 className="text-3xl font-bold mb-8">Test Results Dashboard</h1>

//       {/* Stats Cards */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
//       >
//         <Card>
//           <CardHeader>
//             <CardTitle className="text-lg">Total Tests Taken</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-4xl font-bold">{stats.totalTests}</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle className="text-lg">Contacted</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-4xl font-bold text-green-600">{stats.contacted}</p>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle className="text-lg">Not Contacted</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-4xl font-bold text-yellow-600">
//               {stats.notContacted}
//             </p>
//           </CardContent>
//         </Card>
//       </motion.div>

//       {/* Filters */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.2 }}
//         className="bg-white p-4 rounded-lg shadow mb-8"
//       >
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           <div>
//             <Label>Search</Label>
//             <div className="relative">
//               <Input
//                 placeholder="Search by email..."
//                 value={filters.search}
//                 onChange={(e) =>
//                   setFilters({ ...filters, search: e.target.value })
//                 }
//               />
//               <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
//             </div>
//           </div>

//           <div>
//             <Label>Contact Status</Label>
//             <Select
//               value={filters.contacted}
//               onValueChange={(value) =>
//                 setFilters({ ...filters, contacted: value })
//               }
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder="All" />
//               </SelectTrigger>
//               <SelectContent>
//                 {/* <SelectItem value="all">All</SelectItem> */}
//                 <SelectItem value="false">Not Contacted</SelectItem>
//                 <SelectItem value="true">Contacted</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           <div>
//             <Label>From Date</Label>
//             {/* <Input
//               type="date"
//               selected={filters.startDate}
//               onSelect={(date:any) =>
//                 setFilters({
//                   ...filters,
//                   startDate: date?.toISOString() || "",
//                 })
//               }
//               placeholder="Select start date"
//             /> */}
//           </div>

//           <div>
//             <Label>To Date</Label>
//             {/* <DatePicker
//               selected={filters.endDate}
//               onSelect={(date:any) =>
//                 setFilters({
//                   ...filters,
//                   endDate: date?.toISOString() || "",
//                 })
//               }
//               placeholder="Select end date"
//             /> */}
//           </div>
//         </div>

//         <div className="flex justify-end mt-4">
//           <Button
//             variant="outline"
//             onClick={() =>
//               setFilters({
//                 search: "",
//                 contacted: "",
//                 startDate: "",
//                 endDate: "",
//               })
//             }
//           >
//             <Filter className="mr-2 h-4 w-4" />
//             Clear Filters
//           </Button>
//         </div>
//       </motion.div>

//       {/* Results Table */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.4 }}
//         className="bg-white rounded-lg shadow overflow-hidden"
//       >
//         {loading ? (
//           <div className="flex justify-center items-center h-64">
//             <Loader2 className="h-8 w-8 animate-spin" />
//           </div>
//         ) : (
//           <>
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>Email</TableHead>
//                   <TableHead>Test</TableHead>
//                   <TableHead>Score</TableHead>
//                   <TableHead>Severity</TableHead>
//                   <TableHead>Date</TableHead>
//                   <TableHead>Status</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {testResults.map((result) => (
//                   <TableRow key={result.test_result_id}>
//                     <TableCell className="font-medium">{result.email}</TableCell>
//                     <TableCell>{result.test_name}</TableCell>
//                     <TableCell>{result.score}</TableCell>
//                     <TableCell>
//                       <Badge className={severityColor(result.severity_level)}>
//                         {result.severity_level}
//                       </Badge>
//                     </TableCell>
//                     <TableCell>
//                      dayfns().formt(DD/MM/YYYY) {new Date(result.createdAt).toLocaleDateString()}
//                     </TableCell>
//                     <TableCell>
//                       <Badge
//                         variant={result.contacted ? "default" : "secondary"}
//                       >
//                         {result.contacted ? "Contacted" : "Not Contacted"}
//                       </Badge>
//                     </TableCell>
//                     <TableCell>
//                       <Button
//                         size="sm"
//                         variant={result.contacted ? "outline" : "default"}
//                         disabled={result.contacted}
//                         onClick={() => {
//                           setSelectedResult(result);
//                           setRemarks(result.remarks || "");
//                           setIsDialogOpen(true);
//                         }}
//                       >
//                         {result.contacted ? "Update" : "Contact"}
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>

//             {/* Pagination */}
//             <div className="flex items-center justify-between px-6 py-4 border-t">
//               <div className="text-sm text-gray-600">
//                 Showing {testResults.length} of {pagination.total} results
//               </div>
//               <div className="flex space-x-2">
//                 <Button
//                   variant="outline"
//                   disabled={pagination.page === 1}
//                   onClick={() =>
//                     setPagination({ ...pagination, page: pagination.page - 1 })
//                   }
//                 >
//                   Previous
//                 </Button>
//                 <Button
//                   variant="outline"
//                   disabled={pagination.page >= pagination.totalPages}
//                   onClick={() =>
//                     setPagination({ ...pagination, page: pagination.page + 1 })
//                   }
//                 >
//                   Next
//                 </Button>
//               </div>
//             </div>
//           </>
//         )}
//       </motion.div>

//       {/* Contact Dialog */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Contact User</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div>
//               <Label>Email</Label>
//               <div className="flex items-center">
//                 <Mail className="mr-2 h-4 w-4" />
//                 <p>{selectedResult?.email}</p>
//               </div>
//             </div>
//             {selectedResult?.phone && (
//               <div>
//                 <Label>Phone</Label>
//                 <div className="flex items-center">
//                   <Phone className="mr-2 h-4 w-4" />
//                   <p>{selectedResult.phone}</p>
//                 </div>
//               </div>
//             )}
//             <div>
//               <Label>Remarks</Label>
//               <Textarea
//                 value={remarks}
//                 onChange={(e) => setRemarks(e.target.value)}
//                 placeholder="Add any remarks about this contact..."
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button onClick={handleContact}>Mark as Contacted</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";

import { motion } from "framer-motion";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, Filter, Mail, Phone } from "lucide-react";
import StatsCards from "./stats";

type TestResult = {
  test_result_id: number;
  email: string;
  phone: string;
  test_name: string;
  score: number;
  severity_level: string;
  contacted: boolean;
  remarks: string;
  createdAt: string;
};

export default function AdminDashboard() {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [filters, setFilters] = useState({
    search: "",
    contacted: "false",
    startDate: "",
    endDate: "",
  });
  const [selectedResult, setSelectedResult] = useState<TestResult | null>(null);
  const [remarks, setRemarks] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

const fetchTestResults = useCallback(async () => {
  try {
    setLoading(true);
    const params = new URLSearchParams({
      page: pagination.page.toString(),
      limit: pagination.limit.toString(),
      ...(filters.search && { search: filters.search }),
      ...(filters.contacted && { contacted: filters.contacted }),
      ...(filters.startDate && { startDate: filters.startDate }),
      ...(filters.endDate && { endDate: filters.endDate }),
    });

    const response = await axios.get(
      `${
        process.env.NEXT_PUBLIC_API_BASE_URL
      }/api/test-results/get?${params.toString()}`
    );

    setTestResults(response.data.data);
    setPagination(prev => ({
      ...prev,
      total: response.data.pagination.total,
      totalPages: response.data.pagination.totalPages,
    }));
  } catch (error) {
    console.error("Error fetching test results:", error);
  } finally {
    setLoading(false);
  }
}, [pagination.page, pagination.limit, filters.search, filters.contacted, filters.startDate, filters.endDate]);

useEffect(() => {
  fetchTestResults();
}, [fetchTestResults]);

  const handleContact = async () => {
    if (!selectedResult) return;

    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/test-results/update/${selectedResult.test_result_id}/contact`,
        {
          contacted: true,
          remarks,
        }
      );
      fetchTestResults();
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error updating contact status:", error);
    }
  };

  const severityColor = (level: string) => {
    switch (level) {
      case "Severe":
        return "bg-red-100 text-red-800";
      case "Moderate":
        return "bg-yellow-100 text-yellow-800";
      case "Mild":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-green-100 text-green-800";
    }
  };

  const handleDateChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "startDate" | "endDate"
  ) => {
    setFilters({
      ...filters,
      [field]: e.target.value ? new Date(e.target.value).toISOString() : "",
    });
  };

  return (
    <div className="container mx-auto ">
      <h1 className="text-3xl font-bold mb-8">Assesment Results Dashboard</h1>
      {/* Stats Cards */}
     
      <StatsCards />
      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className=" p-4 rounded-lg shadow mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label>Search</Label>
            <div className="relative">
              <Input
                placeholder="Search by email..."
                value={filters.search}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value })
                }
              />
              <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div>
            <Label>Contact Status</Label>
            <Select
              value={filters.contacted}
              onValueChange={(value) =>
                setFilters({ ...filters, contacted: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="false">Not Contacted</SelectItem>
                <SelectItem value="true">Contacted</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>From Date</Label>
            <Input
              type="date"
              value={
                filters.startDate
                  ? format(new Date(filters.startDate), "yyyy-MM-dd")
                  : ""
              }
              onChange={(e) => handleDateChange(e, "startDate")}
            />
          </div>

          <div>
            <Label>To Date</Label>
            <Input
              type="date"
              value={
                filters.endDate
                  ? format(new Date(filters.endDate), "yyyy-MM-dd")
                  : ""
              }
              onChange={(e) => handleDateChange(e, "endDate")}
            />
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button
            variant="outline"
            onClick={() =>
              setFilters({
                search: "",
                contacted: "",
                startDate: "",
                endDate: "",
              })
            }
          >
            <Filter className="mr-2 h-4 w-4" />
            Clear Filters
          </Button>
        </div>
      </motion.div>

      {/* Results Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className=" rounded-lg shadow overflow-hidden"
      >
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Test</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {testResults.map((result) => (
                  <TableRow key={result.test_result_id}>
                    <TableCell className="font-medium">
                      {result.email}
                    </TableCell>
                    <TableCell>{result.test_name}</TableCell>
                    <TableCell>{result.score}</TableCell>
                    <TableCell>
                      <Badge className={severityColor(result.severity_level)}>
                        {result.severity_level}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(result.createdAt), "dd/MM/yyyy")}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={result.contacted ? "default" : "secondary"}
                      >
                        {result.contacted ? "Contacted" : "Not Contacted"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant={result.contacted ? "outline" : "default"}
                        disabled={result.contacted}
                        onClick={() => {
                          setSelectedResult(result);
                          setRemarks(result.remarks || "");
                          setIsDialogOpen(true);
                        }}
                      >
                        {result.contacted ? "Update" : "Contact"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t">
              <div className="text-sm ">
                Showing {testResults.length} of {pagination.total} results
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  disabled={pagination.page === 1}
                  onClick={() =>
                    setPagination({ ...pagination, page: pagination.page - 1 })
                  }
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() =>
                    setPagination({ ...pagination, page: pagination.page + 1 })
                  }
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </motion.div>

      {/* Contact Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Contact User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Email</Label>
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4" />
                <p>{selectedResult?.email}</p>
              </div>
            </div>
            {selectedResult?.phone && (
              <div>
                <Label>Phone</Label>
                <div className="flex items-center">
                  <Phone className="mr-2 h-4 w-4" />
                  <p>{selectedResult.phone}</p>
                </div>
              </div>
            )}
            <div>
              <Label>Remarks</Label>
              <Textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Add any remarks about this contact..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleContact}>Mark as Contacted</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
