// // pages/companies/index.js
// "use client";
// import { useState, useEffect, useCallback } from "react";
// import { motion } from "framer-motion";
// import {
//   Copy,
//   Search,
//   Filter,
//   Building,
//   ChevronDown,
//   AlertCircle,
// } from "lucide-react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Card, CardContent } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Pagination,
//   PaginationContent,
//   PaginationItem,
//   PaginationLink,
//   PaginationNext,
//   PaginationPrevious,
// } from "@/components/ui/pagination";
// import toast, { Toaster } from "react-hot-toast";

// interface Company {
//   company_id: string;
//   company_name: string;
//   company_type?: string;
//   industry?: string;
//   contact_person_name?: string;
//   contact_person_email?: string;
//   city?: string;
//   country?: string;
//   is_active: boolean;
//   contact_no:string;
// }

// const CompaniesPage = () => {
//   const [companies, setCompanies] = useState<Company[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [page, setPage] = useState(1);
//   const [limit, setLimit] = useState(10);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filters, setFilters] = useState({
//     company_type: "",
//     industry: "",
//     is_active: "",
//   });
//   const [showFilters, setShowFilters] = useState(false);
  
//   // Create a debounced search term to avoid too many API calls
//   const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  
 
//   useEffect(() => {
//     const handler = setTimeout(() => {
//       setDebouncedSearchTerm(searchTerm);
//     }, 500);

//     return () => clearTimeout(handler);
//   }, [searchTerm]);

//   //  Wrap fetchCompanies in useCallback so it’s stable
//   const fetchCompanies = useCallback(async () => {
//     try {
//       setLoading(true);

//       const params = new URLSearchParams({
//         page: page.toString(),
//         limit: limit.toString(),
//       });

//       if (debouncedSearchTerm) params.append("search", debouncedSearchTerm);
//       if (filters.company_type) params.append("company_type", filters.company_type);
//       if (filters.industry) params.append("industry", filters.industry);
//       if (filters.is_active) params.append("is_active", filters.is_active);

//       console.log("Fetching with params:", params.toString());

//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getAllCompanies?${params}`
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch companies");
//       }

//       const data = await response.json();
//       setCompanies(data.data || []);
//       setTotalPages(data.pagination?.totalPages || 1);
//       setTotalCount(data.pagination?.total || 0);
//     } catch (err) {
//       const errorMessage =
//         err instanceof Error ? err.message : "An unknown error occurred";
//       setError(errorMessage);
//       toast.error("Failed to fetch companies");
//       console.error("Fetch error:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, [page, limit, debouncedSearchTerm, filters]); //  stable deps

//   //  Safe effect (no warning, no infinite loop)
//   useEffect(() => {
//     fetchCompanies();
//   }, [fetchCompanies]);


//   const handleCopyUrl = (companyId: string, company_name:string) => {
//     const url = `https://saarthisangha.com/corporate-assesment/${companyId}?company=${encodeURIComponent(company_name)}`;
//     navigator.clipboard.writeText(url);
//     toast.success("Company URL has been copied to clipboard");
//   };
//   const handleCopyUrlNew = (companyId: string, company_name:string) => {
//     const url = `https://saarthisangha.com/corporate-assesment-new/${companyId}?company=${encodeURIComponent(company_name)}`;
//     navigator.clipboard.writeText(url);
//     toast.success("Company URL has been copied to clipboard");
//   };

//   const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchTerm(e.target.value);
//     setPage(1);
//   };

//   const handleFilterChange = (key: string, value: string) => {
//     setFilters((prev) => ({ ...prev, [key]: value }));
//     setPage(1);
//   };

//   const clearFilters = () => {
//     setFilters({
//       company_type: "",
//       industry: "",
//       is_active: "",
//     });
//     setSearchTerm("");
//   };

//   const nextPage = () => {
//     if (page < totalPages) setPage(page + 1);
//   };

//   const prevPage = () => {
//     if (page > 1) setPage(page - 1);
//   };

//   // Generate page numbers for pagination
//   const getPageNumbers = () => {
//     const pages = [];
//     const maxVisiblePages = 5;
    
//     if (totalPages <= maxVisiblePages) {
//       // If total pages is less than max visible, show all
//       for (let i = 1; i <= totalPages; i++) {
//         pages.push(i);
//       }
//     } else {
//       // Always include first page
//       pages.push(1);
      
//       // Calculate start and end of visible page range
//       let startPage = Math.max(2, page - 1);
//       let endPage = Math.min(totalPages - 1, page + 1);
      
//       // Adjust if we're near the beginning
//       if (page <= 3) {
//         endPage = 4;
//       }
      
//       // Adjust if we're near the end
//       if (page >= totalPages - 2) {
//         startPage = totalPages - 3;
//       }
      
//       // Add ellipsis after first page if needed
//       if (startPage > 2) {
//         pages.push('...');
//       }
      
//       // Add middle pages
//       for (let i = startPage; i <= endPage; i++) {
//         pages.push(i);
//       }
      
//       // Add ellipsis before last page if needed
//       if (endPage < totalPages - 1) {
//         pages.push('...');
//       }
      
//       // Always include last page
//       pages.push(totalPages);
//     }
    
//     return pages;
//   };

//   if (error) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="text-center">
//           <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
//           <h3 className="mt-4 text-lg font-medium">Failed to load companies</h3>
//           <p className="mt-2 text-sm text-gray-500">{error}</p>
//           <Button onClick={fetchCompanies} className="mt-4">
//             Try Again
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold  flex items-center">
//           <Building className="mr-3 h-8 w-8" />
//           Companies Directory
//         </h1>
//         <p className="text-muted mt-2">
//           Browse through {totalCount} companies in our database
//         </p>
//       </div>

//       {/* Search and Filter Section */}
//       <Card className="mb-6">
//         <CardContent className="pt-6">
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//             <div className="relative flex-1">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2  h-5 w-5" />
//               <Input
//                 type="text"
//                 placeholder="Search companies, contacts, or locations..."
//                 className="pl-10"
//                 value={searchTerm}
//                 onChange={handleSearch}
//               />
//             </div>

//             <Button
//               variant="outline"
//               onClick={() => setShowFilters(!showFilters)}
//               className="flex items-center gap-2"
//             >
//               <Filter className="h-5 w-5" />
//               Filters
//               <ChevronDown
//                 className={`h-4 w-4 transition-transform ${
//                   showFilters ? "rotate-180" : ""
//                 }`}
//               />
//             </Button>
//           </div>

//           {/* Expanded Filters */}
//           {showFilters && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4"
//             >
//               <div>
//                 <label className="block text-sm font-medium  mb-1">
//                   Company Type
//                 </label>
//                 <Select
//                   value={filters.company_type}
//                   onValueChange={(value) =>
//                     handleFilterChange("company_type", value)
//                   }
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="All Types" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="All">All Types</SelectItem>
//                     <SelectItem value="Startup">Startup</SelectItem>
//                     <SelectItem value="SME">SME</SelectItem>
//                     <SelectItem value="Enterprise">Enterprise</SelectItem>
//                     <SelectItem value="Non-Profit">Non-Profit</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium  mb-1">
//                   Industry
//                 </label>
//                 <Select
//                   value={filters.industry}
//                   onValueChange={(value) =>
//                     handleFilterChange("industry", value)
//                   }
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="All Industries" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="ALL">All Industries</SelectItem>
//                     <SelectItem value="Technology">Technology</SelectItem>
//                     <SelectItem value="Healthcare">Healthcare</SelectItem>
//                     <SelectItem value="Finance">Finance</SelectItem>
//                     <SelectItem value="Education">Education</SelectItem>
//                     <SelectItem value="Manufacturing">Manufacturing</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-1">
//                   Status
//                 </label>
//                 <Select
//                   value={filters.is_active}
//                   onValueChange={(value) =>
//                     handleFilterChange("is_active", value)
//                   }
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="All Status" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="ALL">All Status</SelectItem>
//                     <SelectItem value="true">Active</SelectItem>
//                     <SelectItem value="false">Inactive</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="md:col-span-3 flex justify-end">
//                 <Button variant="ghost" onClick={clearFilters}>
//                   Clear Filters
//                 </Button>
//               </div>
//             </motion.div>
//           )}
//         </CardContent>
//       </Card>

//       {/* Results Count and Limit Selector */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
//         <p className=" text-sm">
//           Showing {(page - 1) * limit + 1} to{" "}
//           {Math.min(page * limit, totalCount)} of {totalCount} companies
//         </p>

//         <div className="flex items-center gap-2">
//           <span className="text-sm ">Rows per page:</span>
//           <Select
//             value={limit.toString()}
//             onValueChange={(value) => setLimit(Number(value))}
//           >
//             <SelectTrigger className="w-20">
//               <SelectValue placeholder="10" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="5">5</SelectItem>
//               <SelectItem value="10">10</SelectItem>
//               <SelectItem value="25">25</SelectItem>
//               <SelectItem value="50">50</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//       </div>

//       {/* Companies Table */}
//       <Card>
//         <CardContent className="p-0">
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 "></div>
//             </div>
//           ) : companies.length === 0 ? (
//             <div className="text-center py-16">
//               <Building className="mx-auto h-12 w-12 " />
//               <h3 className="mt-4 text-lg font-medium ">
//                 No companies found
//               </h3>
//               <p className="mt-2 text-sm ">
//                 Try adjusting your search or filter to find what you&apos;re looking
//                 for.
//               </p>
//               <Button onClick={clearFilters} className="mt-4">
//                 Clear All Filters
//               </Button>
//             </div>
//           ) : (
//             <>
//               {/* Desktop Table */}
//               <div className="hidden md:block">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Company Name</TableHead>
//                       <TableHead>Type</TableHead>
//                       <TableHead>Contact</TableHead>
//                       <TableHead>Location</TableHead>
//                       <TableHead>Status</TableHead>
//                       <TableHead className="text-right">Assessment Url </TableHead>
//                       <TableHead className="text-right">Url without MSQ  </TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {companies.map((company) => (
//                       <TableRow key={company.company_id}>
//                         <TableCell className="font-medium">
//                           {company.company_name}
//                         </TableCell>
//                         <TableCell>{company.company_type || "-"}</TableCell>
//                         <TableCell>
//                           <div>
//                             <div>{company.contact_person_name || "-"}</div>
//                             <div className=" text-sm">
//                               {company.contact_person_email || "-"}
//                             </div>
//                             <div className=" text-sm">
//                               {company.contact_no || "-"}
//                             </div>
//                           </div>
//                         </TableCell>
//                         <TableCell>
//                           {company.city && `${company.city}, `}
//                           {company.country || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <Badge
//                             variant={
//                               company.is_active ? "default" : "secondary"
//                             }
//                             className={
//                               company.is_active
//                                 ? "bg-green-100 text-green-800"
//                                 : "bg-red-100 text-red-800"
//                             }
//                           >
//                             {company.is_active ? "Active" : "Inactive"}
//                           </Badge>
//                         </TableCell>
//                         <TableCell className="text-right">
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleCopyUrl(company.company_id, company.company_name.split(" ").join("_"))}
//                             className="flex items-center gap-1 ml-auto"
//                           >
//                             <Copy className="h-4 w-4" />
//                             Copy URL
//                           </Button>
//                         </TableCell>
//                         <TableCell className="text-right">
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => handleCopyUrlNew(company.company_id, company.company_name.split(" ").join("_"))}
//                             className="flex items-center gap-1 ml-auto"
//                           >
//                             <Copy className="h-4 w-4" />
//                             Copy URL
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>

//               {/* Mobile Cards */}
//               <div className="md:hidden">
//                 {companies.map((company) => (
//                   <Card key={company.company_id} className="mb-4">
//                     <CardContent className="pt-6">
//                       <div className="flex justify-between items-start">
//                         <div>
//                           <h3 className="font-semibold text-lg" style={{ wordWrap: 'break-word'}}>
//                             {company.company_name}
//                           </h3>
//                           <p className="text-sm ">
//                             {company.company_type || "-"}
//                           </p>
//                         </div>
//                         <Badge
//                           variant={company.is_active ? "default" : "secondary"}
//                           className={
//                             company.is_active
//                               ? "bg-green-100 text-green-800"
//                               : "bg-red-100 text-red-800"
//                           }
//                         >
//                           {company.is_active ? "Active" : "Inactive"}
//                         </Badge>
//                       </div>

//                       <div className="mt-4 space-y-2">
//                         <div>
//                           <p className="text-sm font-medium">Contact</p>
//                           <p className="text-sm">
//                             {company.contact_person_name || "-"}
//                           </p>
//                           <p className="text-sm text-gray-500">
//                             {company.contact_person_email || "-"}
//                           </p>
//                         </div>

//                         <div>
//                           <p className="text-sm font-medium">Location</p>
//                           <p className="text-sm">
//                             {company.city && `${company.city}, `}
//                             {company.country || "-"}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="mt-4">
//                         <Button
//                           variant="outline"
//                           size="sm"
//                           onClick={() => handleCopyUrl(company.company_id, company.company_name)}
//                           className="w-full flex items-center gap-1"
//                         >
//                           <Copy className="h-4 w-4" />
//                           Copy URL
//                         </Button>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </>
//           )}

//           {/* Pagination */}
//           {companies.length > 0 && totalPages > 1 && (
//             <div className="px-6 py-4 border-t">
//               <Pagination>
//                 <PaginationContent>
//                   <PaginationItem>
//                     <PaginationPrevious
//                       onClick={prevPage}
//                       className={
//                         page === 1 ? "pointer-events-none opacity-50" : ""
//                       }
//                     />
//                   </PaginationItem>

//                   {getPageNumbers().map((pageNumber, index) => (
//                     <PaginationItem key={index}>
//                       {pageNumber === '...' ? (
//                         <span className="px-4 py-2">...</span>
//                       ) : (
//                         <PaginationLink
//                           isActive={page === pageNumber}
//                           onClick={() => setPage(Number(pageNumber))}
//                         >
//                           {pageNumber}
//                         </PaginationLink>
//                       )}
//                     </PaginationItem>
//                   ))}

//                   <PaginationItem>
//                     <PaginationNext
//                       onClick={nextPage}
//                       className={
//                         page === totalPages
//                           ? "pointer-events-none opacity-50"
//                           : ""
//                       }
//                     />
//                   </PaginationItem>
//                 </PaginationContent>
//               </Pagination>

//               <div className="text-sm text-gray-600 text-center mt-2">
//                 Page {page} of {totalPages}
//               </div>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//       <Toaster />
//     </div>
//   );
// };

// export default CompaniesPage;

"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Copy,
  Search,
  Filter,
  Building,
  ChevronDown,
  AlertCircle,
  Link,
  Loader2,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import toast, { Toaster } from "react-hot-toast";

interface Company {
  company_id: string;
  company_name: string;
  company_type?: string;
  industry?: string;
  contact_person_name?: string;
  contact_person_email?: string;
  city?: string;
  country?: string;
  is_active: boolean;
  contact_no: string;
}

interface TestSelection {
  MSQ: boolean;
  GAD7: boolean;
  PSS: boolean;
  PHQ9: boolean;
}

interface GeneratedLink {
  genericUrl: string;
  customUrl: string;
}

const DEFAULT_TESTS: TestSelection = {
  MSQ: true,
  GAD7: true,
  PSS: true,
  PHQ9: true
};

// Custom hook for debounce
const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

// Helper function for pagination numbers
const getPageNumbers = (currentPage: number, totalPages: number) => {
  const pages: (number | string)[] = [];
  const maxVisiblePages = 5;
  
  if (totalPages <= maxVisiblePages) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    
    let startPage = Math.max(2, currentPage - 1);
    let endPage = Math.min(totalPages - 1, currentPage + 1);
    
    if (currentPage <= 3) endPage = 4;
    if (currentPage >= totalPages - 2) startPage = totalPages - 3;
    
    if (startPage > 2) pages.push('...');
    for (let i = startPage; i <= endPage; i++) pages.push(i);
    if (endPage < totalPages - 1) pages.push('...');
    
    pages.push(totalPages);
  }
  
  return pages;
};

const CompaniesPage = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    company_type: "",
    industry: "",
    is_active: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTests, setSelectedTests] = useState<TestSelection>(DEFAULT_TESTS);
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [generatingLink, setGeneratingLink] = useState(false);
  const [generatedLinks, setGeneratedLinks] = useState<GeneratedLink | null>(null);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const fetchCompanies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      if (debouncedSearchTerm) params.append("search", debouncedSearchTerm);
      if (filters.company_type) params.append("company_type", filters.company_type);
      if (filters.industry) params.append("industry", filters.industry);
      if (filters.is_active) params.append("is_active", filters.is_active);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getAllCompanies?${params}`
      );

      if (!response.ok) throw new Error("Failed to fetch companies");

      const data = await response.json();
      setCompanies(data.data || []);
      setTotalPages(data.pagination?.totalPages || 1);
      setTotalCount(data.pagination?.total || 0);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      toast.error("Failed to fetch companies");
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearchTerm, filters]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const generateGenericUrl = useCallback((companyId: string, companyName: string) => {
    const encodedName = encodeURIComponent(companyName.replace(/\s+/g, "_"));
    return `https://saarthisangha.com/corporate-assesment/${companyId}?company=${encodedName}`;
  }, []);

  const generateCustomUrl = useCallback(async (companyId: string, companyName: string, tests: TestSelection) => {
    try {
      setGeneratingLink(true);
      
      const selectedTestParams = Object.entries(tests)
        .filter(([isSelected]) => isSelected)
        .map(([test]) => test.toLowerCase())
        .join(",");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/generate-link`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            company_id: companyId,
            company_name: companyName,
            tests: selectedTestParams,
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to generate custom link");

      const data = await response.json();
      return data.url || generateGenericUrl(companyId, companyName);
    } catch (error) {
      console.error("Error generating custom link:", error);
      toast.error("Failed to generate custom link");
      return generateGenericUrl(companyId, companyName);
    } finally {
      setGeneratingLink(false);
    }
  }, [generateGenericUrl]);

  const handleOpenLinkDialog = (company: Company) => {
    setSelectedCompany(company);
    setSelectedTests(DEFAULT_TESTS);
    setGeneratedLinks(null);
    setLinkDialogOpen(true);
  };

  const handleGenerateLinks = async () => {
    if (!selectedCompany) return;

    const genericUrl = generateGenericUrl(selectedCompany.company_id, selectedCompany.company_name);
    const customUrl = await generateCustomUrl(selectedCompany.company_id, selectedCompany.company_name, selectedTests);
    
    setGeneratedLinks({
      genericUrl,
      customUrl
    });
  };

  const handleCopyUrl = (url: string, type: string) => {
    navigator.clipboard.writeText(url);
    toast.success(`${type} URL copied to clipboard!`);
  };

  const handleTestToggle = (test: keyof TestSelection) => {
    setSelectedTests(prev => ({
      ...prev,
      [test]: !prev[test]
    }));
  };

  const handleSelectAllTests = (selectAll: boolean) => {
    setSelectedTests({
      MSQ: selectAll,
      GAD7: selectAll,
      PSS: selectAll,
      PHQ9: selectAll
    });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ company_type: "", industry: "", is_active: "" });
    setSearchTerm("");
    setPage(1);
  };

  const pageNumbers = useMemo(() => getPageNumbers(page, totalPages), [page, totalPages]);
  const selectedTestsCount = useMemo(() => 
    Object.values(selectedTests).filter(Boolean).length, 
    [selectedTests]
  );

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Failed to load companies</h3>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={fetchCompanies}>Try Again</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Building className="h-8 w-8" />
          Companies Directory
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage {totalCount} companies and their assessment links
        </p>
      </div>

      {/* Search and Filter Section */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search companies, contacts, or locations..."
                className="pl-10"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>

            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </Button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div className="space-y-2">
                <Label>Company Type</Label>
                <Select value={filters.company_type} onValueChange={(value) => handleFilterChange("company_type", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Types</SelectItem>
                    <SelectItem value="Startup">Startup</SelectItem>
                    <SelectItem value="SME">SME</SelectItem>
                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                    <SelectItem value="Non-Profit">Non-Profit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Industry</Label>
                <Select value={filters.industry} onValueChange={(value) => handleFilterChange("industry", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Industries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Industries</SelectItem>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Healthcare">Healthcare</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={filters.is_active} onValueChange={(value) => handleFilterChange("is_active", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Status</SelectItem>
                    <SelectItem value="true">Active</SelectItem>
                    <SelectItem value="false">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-3 flex justify-end">
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
        <p className="text-sm text-muted-foreground">
          Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalCount)} of {totalCount} companies
        </p>

        <div className="flex items-center gap-2">
          <Label htmlFor="limit-select" className="text-sm text-muted-foreground">
            Rows:
          </Label>
          <Select value={limit.toString()} onValueChange={(value) => setLimit(Number(value))}>
            <SelectTrigger id="limit-select" className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 25, 50].map(size => (
                <SelectItem key={size} value={size.toString()}>{size}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Companies Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
            </div>
          ) : companies.length === 0 ? (
            <div className="text-center py-16">
              <Building className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No companies found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or filter criteria
              </p>
              <Button onClick={clearFilters}>Clear All Filters</Button>
            </div>
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Assessment Links</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {companies.map((company) => (
                      <TableRow key={company.company_id}>
                        <TableCell className="font-medium">{company.company_name}</TableCell>
                        <TableCell>{company.company_type || "-"}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{company.contact_person_name || "-"}</div>
                            <div className="text-sm text-muted-foreground">{company.contact_person_email || "-"}</div>
                            <div className="text-sm text-muted-foreground">{company.contact_no || "-"}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {[company.city, company.country].filter(Boolean).join(", ") || "-"}
                        </TableCell>
                        <TableCell>
                          <Badge variant={company.is_active ? "default" : "secondary"}>
                            {company.is_active ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Dialog open={linkDialogOpen} onOpenChange={setLinkDialogOpen}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleOpenLinkDialog(company)}
                                className="flex items-center gap-2"
                              >
                                <Link className="h-4 w-4" />
                                Generate Links
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Generate Assessment Links</DialogTitle>
                                <DialogDescription>
                                  Select tests to include and generate custom assessment URL for {selectedCompany?.company_name}
                                </DialogDescription>
                              </DialogHeader>
                              
                              <div className="space-y-6 py-4">
                                {/* Test Selection */}
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <Label className="text-base">Select Assessment Tests</Label>
                                    <div className="flex items-center gap-2">
                                      <Label htmlFor="select-all" className="text-sm">Select All</Label>
                                      <Checkbox
                                        id="select-all"
                                        checked={selectedTestsCount === 4}
                                        onCheckedChange={(checked) => handleSelectAllTests(checked as boolean)}
                                      />
                                    </div>
                                  </div>
                                  
                                  <div className="grid grid-cols-2 gap-4">
                                    {Object.entries(selectedTests).map(([test, isSelected]) => (
                                      <div key={test} className="flex items-center space-x-3 p-3 border rounded-lg">
                                        <Checkbox
                                          id={test}
                                          checked={isSelected}
                                          onCheckedChange={() => handleTestToggle(test as keyof TestSelection)}
                                        />
                                        <Label htmlFor={test} className="font-medium cursor-pointer">
                                          {test}
                                        </Label>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Generated Links */}
                                {generatedLinks && (
                                  <div className="space-y-4">
                                    <div className="p-4 bg-muted rounded-lg">
                                      <Label className="text-sm font-medium mb-2 block">Generic URL (All Tests)</Label>
                                      <div className="flex gap-2">
                                        <code className="flex-1 text-xs break-all bg-background p-2 rounded border">
                                          {generatedLinks.genericUrl}
                                        </code>
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          onClick={() => handleCopyUrl(generatedLinks.genericUrl, "Generic")}
                                        >
                                          <Copy className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>

                                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                      <Label className="text-sm font-medium mb-2 block text-blue-700">
                                        Custom URL ({selectedTestsCount} Selected Tests)
                                      </Label>
                                      <div className="flex gap-2">
                                        <code className="flex-1 text-xs break-all bg-blue-100 p-2 rounded border border-blue-300">
                                          {generatedLinks.customUrl}
                                        </code>
                                        <Button
                                          size="sm"
                                          onClick={() => handleCopyUrl(generatedLinks.customUrl, "Custom")}
                                        >
                                          <Copy className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>

                              <DialogFooter>
                                <Button
                                  onClick={handleGenerateLinks}
                                  disabled={generatingLink || selectedTestsCount === 0}
                                  className="flex items-center gap-2"
                                >
                                  {generatingLink && <Loader2 className="h-4 w-4 animate-spin" />}
                                  {generatingLink ? "Generating..." : "Generate Links"}
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4 p-4">
                {companies.map((company) => (
                  <Card key={company.company_id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{company.company_name}</h3>
                          <p className="text-muted-foreground">{company.company_type || "-"}</p>
                        </div>
                        <Badge variant={company.is_active ? "default" : "secondary"}>
                          {company.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <p className="font-medium text-sm">Contact</p>
                          <p className="text-sm">{company.contact_person_name || "-"}</p>
                          <p className="text-sm text-muted-foreground">{company.contact_person_email || "-"}</p>
                          <p className="text-sm text-muted-foreground">{company.contact_no || "-"}</p>
                        </div>

                        <div>
                          <p className="font-medium text-sm">Location</p>
                          <p className="text-sm">
                            {[company.city, company.country].filter(Boolean).join(", ") || "-"}
                          </p>
                        </div>
                      </div>

                      <Button 
                        className="w-full mt-4" 
                        size="sm"
                        onClick={() => handleOpenLinkDialog(company)}
                      >
                        <Link className="h-4 w-4 mr-2" />
                        Generate Assessment Links
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {/* Pagination */}
          {companies.length > 0 && totalPages > 1 && (
            <div className="px-6 py-4 border-t">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      className={page === 1 ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>

                  {pageNumbers.map((pageNumber, index) => (
                    <PaginationItem key={index}>
                      {pageNumber === '...' ? (
                        <span className="px-4 py-2">...</span>
                      ) : (
                        <PaginationLink
                          isActive={page === pageNumber}
                          onClick={() => setPage(Number(pageNumber))}
                        >
                          {pageNumber}
                        </PaginationLink>
                      )}
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      className={page === totalPages ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </CardContent>
      </Card>
      <Toaster />
    </div>
  );
};

export default CompaniesPage;