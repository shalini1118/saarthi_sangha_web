"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Building,
  School,
  Eye,
  ChevronLeft,
} from "lucide-react";
import Image from "next/image";

// Types
interface MediaItem {
  id: string;
  url: string;
  title: string;
  description?: string;
  date: string;
  type: "image" | "video";
  tags: string[];
}

interface Organization {
  id: string;
  name: string;
  logo: string;
  type: "corporate" | "school";
  imageCount: number;
}

// Mock data - Replace with API calls
const mockOrganizations: Organization[] = [
  // Corporate
  {
    id: "corp-1",
    name: "Tycho Technologies pvt ltd",
    logo: "/school/corporate1.webp",
    type: "corporate",
    imageCount: 8,
  },
  {
    id: "school-1",
    name: "Sri Sri Gyan Mandir",
    logo: "/school/school1.png",
    type: "school",
    imageCount: 10,
  },
  {
    id: "school-2",
    name: "Manisha Public School, Lalita Park, Laxmi Nagar",
    logo: "/school/school2.png",
    type: "school",
    imageCount: 4,
  },
  {
    id: "school-3",
    name: "Apollo Convent School,Delhi",
    logo: "/school/school3.png",
    type: "school",
    imageCount: 7,
  },
];

const mockMedia: Record<string, MediaItem[]> = {
  "corp-1": Array.from({ length: 8 }, (_, i) => ({
    id: `corp-1-img-${i + 1}`,
    url: `/corporate/tycho/event${i + 1}.jpg`,
    title: `Session Event ${i + 1}`,
    description: `Work Stress & Burnout: A Corporate Wellness Session by Saarthi Sangha at ${mockOrganizations[0].name} - Image ${i + 1}`,
    date: "2024-01-15",
    type: "image",
    tags: ["Mental Wellness Workshop", "Stress", "Burnout"]
  })),

  "school-1": Array.from({ length: 10 }, (_, i) => ({
    id: `school-1-img-${i + 1}`,
    url: `/school/sri-sri-gyan-mandir/event${i + 1}.jpg`,
    title: `School Activity ${i + 1}`,
    description: `Student activity at ${mockOrganizations[1].name} - Image ${i + 1}`,
    date: "2024-01-10",
    type: "image",
    tags: ["students", "activity", "education"]
  })),
  "school-2": Array.from({ length: 4 }, (_, i) => ({
    id: `school-2-img-${i + 1}`,
    url: `/school/manisha-public/event${i + 1}.jpg`,
    title: `Workshop Activity ${i + 1}`,
    description: `Mental Wellness Awareness Workshop at  ${mockOrganizations[2].name} - Image ${i + 1}`,
    date: "2024-01-20",
    type: "image",
    tags: ["students", "activity", "education"]
  })),
  "school-3": Array.from({ length: 7 }, (_, i) => ({
    id: `school-2-img-${i + 1}`,
    url: `/school/apollo-convent/event${i + 1}.jpg`,
    title: `Workshop Activity ${i + 1}`,
    description: `Mental Wellness Awareness Workshop at  ${mockOrganizations[2].name} - Image ${i + 1}`,
    date: "2024-01-29",
    type: "image",
    tags: ["students", "activity", "education"]
  })),
};

const MediaGalleryPage = () => {
  const [selectedOrganization, setSelectedOrganization] = useState<string | null>(null);
  const [corporateOrganizations, setCorporateOrganizations] = useState<Organization[]>([]);
  const [schoolOrganizations, setSchoolOrganizations] = useState<Organization[]>([]);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);

  // API call to fetch organizations
  const fetchOrganizations = async () => {
    setLoading(true);
    try {
      // Replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const corporateOrgs = mockOrganizations.filter(org => org.type === "corporate");
      const schoolOrgs = mockOrganizations.filter(org => org.type === "school");
      
      setCorporateOrganizations(corporateOrgs);
      setSchoolOrganizations(schoolOrgs);
    } catch (error) {
      console.error("Error fetching organizations:", error);
    } finally {
      setLoading(false);
    }
  };

  // API call to fetch media for selected organization
  const fetchMedia = async (orgId: string) => {
    setLoading(true);
    try {
      // Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const media = mockMedia[orgId] || [];
      setMediaItems(media);
    } catch (error) {
      console.error("Error fetching media:", error);
    } finally {
      setLoading(false);
    }
  };

  // Pagination calculations
  const totalPages = Math.ceil(mediaItems.length / itemsPerPage);
  const paginatedMedia = mediaItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    fetchOrganizations();
  }, []);

  useEffect(() => {
    if (selectedOrganization) {
      fetchMedia(selectedOrganization);
    }
  }, [selectedOrganization, currentPage]);

  const handleOrganizationSelect = (orgId: string) => {
    setSelectedOrganization(orgId);
    setCurrentPage(1);
  };

  const handleBackToOrganizations = () => {
    setSelectedOrganization(null);
    setMediaItems([]);
    setCurrentPage(1);
  };

  const OrganizationSection = ({ 
    organizations, 
    title, 
    icon: Icon,
    type 
  }: { 
    organizations: Organization[]; 
    title: string; 
    icon: React.ElementType;
    type: "corporate" | "school";
  }) => (
    <div className="mb-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-600">
            {organizations.length} {type === "corporate" ? "corporates" : "schools"} found
          </p>
        </div>
      </div>

      {/* Scrollable Organizations Grid */}
      <div className="max-h-96 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {organizations.map((org, index) => (
              <motion.div
                key={org.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card 
                  className={`cursor-pointer hover:shadow-lg transition-all duration-300 group border-2 ${
                    selectedOrganization === org.id 
                      ? "border-blue-500 bg-blue-50" 
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                  onClick={() => handleOrganizationSelect(org.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Logo */}
                      <div className="flex-shrink-0 w-25 h-25 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        <Image
                          src={org.logo}
                          className="rounded-lg p-1 h-23 w-40"
                          alt={org.name}
                          width={800}
                          height={800}  
                        />
                      </div>
                      
                      {/* Organization Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors ">
                          {org.name}
                        </h3>
                        
                        <div className="flex items-center text-xs text-gray-500">
                          <Eye className="h-3 w-3 mr-1" />
                          {org.imageCount} images
                        </div>
                      </div>

                      {/* Selection Indicator */}
                      {selectedOrganization === org.id && (
                        <div className="flex-shrink-0 w-3 h-3 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {organizations.length === 0 && (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <Icon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No {type === "corporate" ? "corporates" : "schools"} found</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white ">
        <div className="max-w-full  mx-auto px-4 sm:px-6 lg:px-28 xl:px-28 md:px:16">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Media Gallery</h1>
              <p className="text-gray-600 mt-2">Explore photos from our corporate partners and schools</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-full  mx-auto px-4 sm:px-6 lg:px-28 xl:px-28 py-8">
        {/* Content Area */}
        {!selectedOrganization ? (
          /* Organizations List - Up/Down Layout */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {loading ? (
              <div className="space-y-8">
                {/* School Skeletons */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-gray-200 rounded-lg w-10 h-10 animate-pulse"></div>
                    <div>
                      <div className="bg-gray-200 h-6 w-48 rounded animate-pulse mb-2"></div>
                      <div className="bg-gray-200 h-4 w-32 rounded animate-pulse"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Card key={i} className="animate-pulse">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="bg-gray-200 rounded-lg w-12 h-12"></div>
                            <div className="flex-1">
                              <div className="bg-gray-200 h-4 rounded mb-2"></div>
                              <div className="bg-gray-200 h-3 rounded w-16 mb-2"></div>
                              <div className="bg-gray-200 h-3 rounded w-24"></div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Corporate Skeletons */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-gray-200 rounded-lg w-10 h-10 animate-pulse"></div>
                    <div>
                      <div className="bg-gray-200 h-6 w-48 rounded animate-pulse mb-2"></div>
                      <div className="bg-gray-200 h-4 w-32 rounded animate-pulse"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Card key={i} className="animate-pulse">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="bg-gray-200 rounded-lg w-12 h-12"></div>
                            <div className="flex-1">
                              <div className="bg-gray-200 h-4 rounded mb-2"></div>
                              <div className="bg-gray-200 h-3 rounded w-16 mb-2"></div>
                              <div className="bg-gray-200 h-3 rounded w-24"></div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* School Section */}
                <OrganizationSection
                  organizations={schoolOrganizations}
                  title="Schools"
                  icon={School}
                  type="school"
                />

                {/* Corporate Section */}
                <OrganizationSection
                  organizations={corporateOrganizations}
                  title="Corporate Partners"
                  icon={Building}
                  type="corporate"
                />

                {/* No Results */}
                {corporateOrganizations.length === 0 && schoolOrganizations.length === 0 && (
                  <div className="text-center py-12">
                    <School className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      No organizations found
                    </h3>
                    <p className="text-gray-500">
                      There are no organizations available at the moment.
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        ) : (
          /* Media Gallery for Selected Organization */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Back Button and Organization Header */}
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="ghost"
                onClick={handleBackToOrganizations}
                className="mb-4"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to all organizations
              </Button>
              
              <div className="text-right">
                <h2 className="text-2xl font-bold text-gray-900">
                  {[...corporateOrganizations, ...schoolOrganizations].find(org => org.id === selectedOrganization)?.name}
                </h2>
                <p className="text-gray-600">
                  {mediaItems.length} total images
                </p>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: itemsPerPage }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-4">
                      <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                      <div className="bg-gray-200 h-4 rounded mb-2"></div>
                      <div className="bg-gray-200 h-3 rounded w-2/3"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <>
                {/* Media Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  <AnimatePresence>
                    {paginatedMedia.map((media, index) => (
                      <motion.div
                        key={media.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                          <CardContent className="p-0">
                            {/* Media Thumbnail */}
                            <div className="relative aspect-square bg-gray-100 overflow-hidden">
                              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                                <div className="text-4xl text-gray-400">
                                  {media.type === "image" ? 
                                    <Image 
                                      src={media.url} 
                                      width={500} 
                                      height={500} 
                                      alt={media.title}
                                      className="w-full h-full object-cover"
                                    /> : 
                                    <div>No Image found</div>
                                  }
                                </div>
                              </div>
                            </div>

                            {/* Media Info */}
                            <div className="p-4">
                              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                                {media.title}
                              </h3>
                              {media.description && (
                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                  {media.description}
                                </p>
                              )}
                              <div className="flex flex-wrap gap-1">
                                {media.tags.slice(0, 3).map(tag => (
                                  <Badge key={tag} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                                {media.tags.length > 3 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{media.tags.length - 3}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 mt-2">
                                {new Date(media.date).toLocaleDateString()}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                        />
                      </PaginationItem>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            isActive={page === currentPage}
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      
                      <PaginationItem>
                        <PaginationNext 
                          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                )}

                {mediaItems.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Building className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      No media found
                    </h3>
                    <p className="text-gray-500">
                      This organization doesn&apos;t have any media uploaded yet.
                    </p>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MediaGalleryPage;