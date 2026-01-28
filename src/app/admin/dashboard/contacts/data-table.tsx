"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  SortingState,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";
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
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Contact, ContactsApiResponse } from "@/lib/types";

interface DataTableProps {
  columns: ColumnDef<Contact>[];
  initialData: ContactsApiResponse["data"];
}

export function ContactTableClient({ columns, initialData }: DataTableProps) {
  const router = useRouter();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isRespondDialogOpen, setIsRespondDialogOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [remarks, setRemarks] = useState("");

  const viewContact = (contact: Contact) => {
    setSelectedContact(contact);
    setIsViewDialogOpen(true);
  };

  const respondToContact = (contact: Contact) => {
    setSelectedContact(contact);
    setRemarks(contact.Remarks || "");
    setIsRespondDialogOpen(true);
  };

  const handleRespondSubmit = async () => {
    if (!selectedContact) return;
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/contact/respond`,
        {
          contactId: selectedContact.ContactId,
          remarks: remarks,
          isContacted: 1, // API expects 1 for true
        }
      );
      setIsRespondDialogOpen(false);
      router.refresh(); // Re-fetch data from the server
    } catch (error) {
      console.error("Failed to respond to contact", error);
      alert("Error: Could not update status.");
    }
  };

  const deleteContact = async (contactId: number) => {
    if (
      !confirm(
        "Are you sure you want to delete this contact inquiry? This action cannot be undone."
      )
    )
      return;
    try {
      
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/contact/delete`,
        {
          data: { contactId: String(contactId) },
        }
      );
      router.refresh();
    } catch (error) {
      console.error("Failed to delete contact", error);
      alert("Error: Could not delete inquiry.");
    }
  };

  const table = useReactTable({
  data: initialData.contacts,
  columns,
  state: { sorting, globalFilter },
  onSortingChange: setSorting,
  onGlobalFilterChange: setGlobalFilter,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  meta: {
    viewContact,
    respondToContact,
    deleteContact,
    // Provide no-op implementations for required but unused submission methods
    viewSubmission: () => {},
    respondToSubmission: () => {},
    deleteSubmission: async () => {},
  },
});
  return (
    <>
      <Input
        placeholder="Filter by name, email, etc..."
        value={globalFilter}
        onChange={(e) => setGlobalFilter(e.target.value)}
        className="max-w-sm mb-4"
      />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead key={h.id}>
                    {h.isPlaceholder
                      ? null
                      : flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No contact inquiries found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <span className="text-sm text-muted-foreground">
          Page {initialData.page} of {initialData.totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            router.push(`/admin/contacts?page=${initialData.page - 1}`)
          }
          disabled={initialData.page <= 1}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            router.push(`/admin/contacts?page=${initialData.page + 1}`)
          }
          disabled={initialData.page >= initialData.totalPages}
        >
          Next
        </Button>
      </div>

      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedContact?.Name}</DialogTitle>
            <DialogDescription>
              {selectedContact?.Email} | {selectedContact?.Phone}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 whitespace-pre-wrap">
            {selectedContact?.Message}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isRespondDialogOpen} onOpenChange={setIsRespondDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Respond to {selectedContact?.Name}</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <Label htmlFor="remarks">Add Remarks / Notes</Label>
            <Textarea
              id="remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g., Called on phone, sent follow-up email..."
            />
          </div>
          <DialogFooter>
            <Button onClick={handleRespondSubmit}>
              Mark as Responded & Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
