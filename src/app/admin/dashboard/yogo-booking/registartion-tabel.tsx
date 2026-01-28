"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Eye, Search } from "lucide-react";

interface GatewayResponse {
  orderId: string;
  state: string;
  amount: number;
  payableAmount: number;
  paymentDetails: {
    transactionId: string;
    paymentMode: string;
    timestamp: number;
    amount: number;
    rail?: {
      type: string;
      utr?: string;
      upiTransactionId?: string;
    };
  }[];
}

// Updated interface for Registration to correctly type the parsed objects
interface Registration {
  registration_id: number;
  event_registration_no: string;
  user_registration_no: string;
  registrant_name: string;
  registrant_email: string;
  registrant_phone: string;
  payment_status: string;
  email_sent: boolean;
  created_date: string;
  modified_date: string;
  // These are stored as strings in the database but will be parsed here
  payment_gateway: string;
  gateway_response: string;
  // Added for convenience after parsing
  parsed_gateway_response?: GatewayResponse;
}

interface ApiResponse {
  success: boolean;
  data: Registration[];
  pagination: {
    current: number;
    total: number;
    count: number;
    limit: number;
  };
}

const RegistrationTable = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Registration | null>(null);
  const [pagination, setPagination] = useState<{
    current: number;
    total: number;
    count: number;
    limit: number;
  } | null>(null);
  const fetchRegistrations = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get<ApiResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/event/registrations`,
        { params: { search, page, limit: 10 } }
      );
      if (res.data.success) {
        // Parse the JSON strings from the API response
        const parsedData = res.data.data.map((reg) => {
          try {
            const parsedResponse = JSON.parse(
              reg.gateway_response
            ) as GatewayResponse;
            return {
              ...reg,
              parsed_gateway_response: parsedResponse,
            };
          } catch (error) {
            console.error(
              "Failed to parse gateway_response for registration ID:",
              reg.registration_id,
              error
            );
            return reg;
          }
        });
        setRegistrations(parsedData);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      console.error("Error fetching registrations", err);
    } finally {
      setLoading(false);
    }
  }, [search, page]); // dependencies here are safe ✅

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]); // no warning now ✅

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <CardTitle className="text-xl font-semibold">
          {" "}
          Yoga Session Registrations
        </CardTitle>
        <div className="flex items-center gap-2 w-full sm:w-72">
          <Input
            placeholder="Search by name/email/phone"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="outline" onClick={() => fetchRegistrations()}>
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Email Sent</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.length > 0 ? (
                  registrations.map((reg) => (
                    <TableRow key={reg.registration_id}>
                      <TableCell>{reg.registration_id}</TableCell>
                      <TableCell>{reg.registrant_name}</TableCell>
                      <TableCell>{reg.registrant_email}</TableCell>
                      <TableCell>{reg.registrant_phone}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            reg.payment_status === "Paid"
                              ? "bg-green-100 text-green-600"
                              : "bg-amber-100 text-amber-600"
                          }`}
                        >
                          {reg.payment_status}
                        </span>
                      </TableCell>
                      <TableCell>
                        {reg.email_sent ? (
                          <span className="text-green-600">Yes</span>
                        ) : (
                          <span className="text-red-600">No</span>
                        )}
                      </TableCell>
                      <TableCell className="flex gap-2">
                        {/* View Details Dialog */}
                        <Dialog
                          onOpenChange={(open) => !open && setSelected(null)}
                        >
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelected(reg)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          {selected && (
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>
                                  Registration #{selected.event_registration_no}
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-2 text-sm">
                                <p>
                                  <strong>Name:</strong>{" "}
                                  {selected.registrant_name}
                                </p>
                                <p>
                                  <strong>Email:</strong>{" "}
                                  {selected.registrant_email}
                                </p>
                                <p>
                                  <strong>Phone:</strong>{" "}
                                  {selected.registrant_phone}
                                </p>
                                <p>
                                  <strong>Payment Status:</strong>{" "}
                                  {selected.payment_status}
                                </p>
                                <p>
                                  <strong>Email Sent:</strong>{" "}
                                  {selected.email_sent ? "Yes" : "No"}
                                </p>
                                <p>
                                  <strong>Created:</strong>{" "}
                                  {new Date(
                                    selected.created_date
                                  ).toLocaleString()}
                                </p>
                                <p>
                                  <strong>Modified:</strong>{" "}
                                  {new Date(
                                    selected.modified_date
                                  ).toLocaleString()}
                                </p>
                                {selected.parsed_gateway_response && (
                                  <>
                                    <p>
                                      <strong>Gateway State:</strong>{" "}
                                      {selected.parsed_gateway_response.state}
                                    </p>
                                    <p>
                                      <strong>Amount Paid:</strong> INR{" "}
                                      {(
                                        selected.parsed_gateway_response
                                          .amount / 100
                                      ).toFixed(2)}
                                    </p>
                                    <p>
                                      <strong>UTR (Transaction ID):</strong>{" "}
                                      {selected.parsed_gateway_response
                                        .paymentDetails?.[0]?.rail?.utr ||
                                        "N/A"}
                                    </p>
                                  </>
                                )}
                              </div>
                            </DialogContent>
                          )}
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-4">
                      No registrations found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {pagination && (
              <div className="flex justify-between items-center mt-4">
                <p className="text-sm text-muted-foreground">
                  Page {pagination.current} of {pagination.total} (Total{" "}
                  {pagination.count})
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.current <= 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Prev
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.current >= pagination.total}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
};

export default RegistrationTable;
