"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Download } from "lucide-react";

type Webinar = {
  id: number;
  title: string;
  date: string;
  category: string;
  status: "Upcoming" | "Completed";
};

type Registration = {
  id: number;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
  isReminderSent: boolean;
};

export default function WebinarRegistrations() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [status, setStatus] = useState("Upcoming");
  const [loading, setLoading] = useState({
    webinars: false,
    registrations: false,
    export: false,
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRegister, setTotalRegister]= useState(0);
  const limit = 10;

  useEffect(() => {
    fetchWebinars(status);
  }, [status]);

  useEffect(() => {
    if (selectedWebinar) fetchRegistrations(selectedWebinar.id, page);
  }, [selectedWebinar, page]);

  const fetchWebinars = async (status: string) => {
  setLoading((prev) => ({ ...prev, webinars: true }));
  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/webinar/?status=${status}`
    );
    setWebinars(res.data.data);
    if (res.data.data.length > 0) {
      setSelectedWebinar(res.data.data[0]);
    } else {
      setSelectedWebinar(null);
      setRegistrations([]);
    }
  } catch (error) {
    const err = error as AxiosError<{ error: string }>;
    toast.error(err.response?.data?.error || "Failed to fetch webinars");
  } finally {
    setLoading((prev) => ({ ...prev, webinars: false }));
  }
};

const fetchRegistrations = async (webinarId: number, page: number) => {
  setLoading((prev) => ({ ...prev, registrations: true }));
  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/webinar/${webinarId}/registrations?page=${page}&limit=${limit}`
    );
    setRegistrations(res.data.data);
    setTotalPages(res.data.pagination.pages);
    setTotalRegister(res.data.pagination.total);
  } catch (error) {
    const err = error as AxiosError<{ error: string }>;
    toast.error(err.response?.data?.error || "Failed to fetch registrations");
  } finally {
    setLoading((prev) => ({ ...prev, registrations: false }));
  }
};

const handleExport = async () => {
  if (!selectedWebinar) return;

  setLoading((prev) => ({ ...prev, export: true }));
  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/webinar/${selectedWebinar.id}/registrations/export`,
      { responseType: "blob" }
    );
    const url = window.URL.createObjectURL(res.data);
    const a = document.createElement("a");
    a.href = url;
    a.download = `registrations-${selectedWebinar.title}-${new Date()
      .toISOString()
      .split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
    toast.success("Registrations exported successfully");
  } catch (error) {
    const err = error as AxiosError;
    toast.error(err.message || "Failed to export registrations");
  } finally {
    setLoading((prev) => ({ ...prev, export: false }));
  }
};

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Webinar Registrations</CardTitle>
                <CardDescription>
                  Manage and export webinar registrations
                </CardDescription>
              </div>
              {selectedWebinar && (
                <Button
                  onClick={handleExport}
                  disabled={loading.export || registrations.length === 0}
                >
                  {loading.export ? (
                    "Exporting..."
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" /> Export CSV
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <Tabs
                  defaultValue="Upcoming"
                  className="w-full"
                  onValueChange={(val) => {
                    setStatus(val);
                    setPage(1);
                  }}
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="Upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="Completed">Completed</TabsTrigger>
                  </TabsList>
                  <TabsContent value="Upcoming">
                    <div className="space-y-2 mt-4">
                      {loading.webinars ? (
                        <div className="flex justify-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
                        </div>
                      ) : (
                        webinars.map((webinar) => (
                          <WebinarCard
                            key={webinar.id}
                            webinar={webinar}
                            isSelected={selectedWebinar?.id === webinar.id}
                            onSelect={(webinar) => {
                              setSelectedWebinar(webinar);
                              setPage(1);
                            }}
                          />
                        ))
                      )}
                    </div>
                  </TabsContent>
                  <TabsContent value="Completed">
                    <div className="space-y-2 mt-4">
                      {loading.webinars ? (
                        <div className="flex justify-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
                        </div>
                      ) : (
                        webinars.map((webinar) => (
                          <WebinarCard
                            key={webinar.id}
                            webinar={webinar}
                            isSelected={selectedWebinar?.id === webinar.id}
                            onSelect={(webinar) => {
                              setSelectedWebinar(webinar);
                              setPage(1);
                            }}
                          />
                        ))
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
              <div className="lg:col-span-2">
                {selectedWebinar ? (
                  <>
                    <RegistrationsTable
                      registrations={registrations}
                      loading={loading.registrations}
                      webinar={selectedWebinar}
                      totalRegistartion={totalRegister}
                    />
                    <div className="flex justify-between mt-4">
                      <Button
                        variant="outline"
                        disabled={page === 1}
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                      >
                        Previous
                      </Button>
                      <span className="text-sm text-muted-foreground">
                        Page {page} of {totalPages}
                      </span>
                      <Button
                        variant="outline"
                        disabled={page === totalPages}
                        onClick={() =>
                          setPage((prev) => Math.min(prev + 1, totalPages))
                        }
                      >
                        Next
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-64">
                    <p className="text-muted-foreground">
                      Select a webinar to view registrations
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

// Webinar Card Component
function WebinarCard({
  webinar,
  isSelected,
  onSelect,
}: {
  webinar: Webinar;
  isSelected: boolean;
  onSelect: (webinar: Webinar) => void;
}) {
  return (
    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
      <Card
        className={`cursor-pointer transition-colors ${
          isSelected ? "border-primary bg-primary/5" : "hover:bg-muted/50"
        }`}
        onClick={() => onSelect(webinar)}
      >
        <CardHeader className="p-4">
          <CardTitle className="text-lg">{webinar.title}</CardTitle>
          <CardDescription>
            <div className="flex justify-between">
              <span>{new Date(webinar.date).toLocaleDateString()}</span>
              <span className="capitalize">{webinar.category}</span>
            </div>
          </CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  );
}

// Registrations Table Component
function RegistrationsTable({
  registrations,
  loading,
  webinar,
  totalRegistartion,
}: {
  registrations: Registration[];
  loading: boolean;
  webinar: Webinar;
  totalRegistartion: number;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {webinar.title} - {totalRegistartion} Registrations
        </CardTitle>
        <CardDescription>
          {new Date(webinar.date).toLocaleDateString()} • {webinar.status}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>S.No</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Registered On</TableHead>
                <TableHead>Reminder Sent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : registrations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No registrations found
                  </TableCell>
                </TableRow>
              ) : (
                registrations.map((registration, index) => (
                  <TableRow key={registration.id}>
                    <TableCell>{index+1}</TableCell>
                    <TableCell>{registration.name}</TableCell>
                    <TableCell>{registration.email}</TableCell>
                    <TableCell>{registration.phone || "-"}</TableCell>
                    <TableCell>
                      {new Date(registration.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {registration.isReminderSent ? "Yes" : "No"}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
