'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  SortingState,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { JoinUsSubmission, JoinUsApiResponse } from '@/lib/types';

interface DataTableProps {
  columns: ColumnDef<JoinUsSubmission>[];
  initialData: JoinUsApiResponse['data'];
}

export function JoinUsTableClient({ columns, initialData }: DataTableProps) {
  const router = useRouter();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isRespondDialogOpen, setIsRespondDialogOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<JoinUsSubmission | null>(null);
  const [adminNotes, setAdminNotes] = useState('');

  const viewSubmission = (submission: JoinUsSubmission) => {
    setSelectedSubmission(submission);
    setIsViewDialogOpen(true);
  };

  const respondToSubmission = (submission: JoinUsSubmission) => {
    setSelectedSubmission(submission);
    setAdminNotes(submission.adminNotes || '');
    setIsRespondDialogOpen(true);
  };

  const handleRespondSubmit = async () => {
    if (!selectedSubmission) return;
    
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/joinus/update/${selectedSubmission.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          joinUsId: selectedSubmission.id,
          adminNotes: adminNotes,
          isContacted: true,
        })
      });
      setIsRespondDialogOpen(false);
      router.refresh();
    } catch (error) {
      console.error('Error responding to submission:', error);
    }
  };

  const deleteSubmission = async (submissionId: number) => {
    if (!confirm("Are you sure you want to delete this submission permanently?")) return;
    
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/joinus/delete/${submissionId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ joinUsId: submissionId })
      });
      router.refresh();
    } catch (error) {
      console.error('Error deleting submission:', error);
    }
  };

  const table = useReactTable({
    data: initialData.joinUs,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    meta: { 
      viewSubmission, 
      respondToSubmission, 
      deleteSubmission,
      viewContact: () => {},
      respondToContact: () => {},
      deleteContact: () => {},
    }
  });

  return (
    <>
      <Input
        placeholder="Filter by name, email, or reason..."
        value={globalFilter}
        onChange={(e) => setGlobalFilter(e.target.value)}
        className="max-w-sm mb-4"
      />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(hg => (
              <TableRow key={hg.id}>{hg.headers.map(h => (
                <TableHead key={h.id}>{h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}</TableHead>
              ))}</TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id}>{row.getVisibleCells().map(cell => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}</TableRow>
              ))
            ) : (
              <TableRow><TableCell colSpan={columns.length} className="h-24 text-center">No submissions found.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <span className="text-sm text-muted-foreground">Page {initialData.page} of {initialData.totalPages}</span>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => router.push(`/admin/join-us?page=${initialData.page - 1}`)} 
          disabled={initialData.page <= 1}
        >
          Previous
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => router.push(`/admin/join-us?page=${initialData.page + 1}`)} 
          disabled={initialData.page >= initialData.totalPages}
        >
          Next
        </Button>
      </div>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedSubmission?.name}</DialogTitle>
            <DialogDescription>{selectedSubmission?.reason}</DialogDescription>
          </DialogHeader>
            <div
            className="py-4 whitespace-pre-wrap max-h-64 overflow-auto"
            >
            {selectedSubmission?.message}
            </div>
        </DialogContent>
      </Dialog>
      
      {/* Respond Dialog */}
      <Dialog open={isRespondDialogOpen} onOpenChange={setIsRespondDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Respond to {selectedSubmission?.name}</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <Label htmlFor="adminNotes">Add Notes / Remarks</Label>
            <Textarea 
              id="adminNotes" 
              value={adminNotes} 
              onChange={(e) => setAdminNotes(e.target.value)} 
              placeholder="e.g., Followed up via email on..." 
            />
          </div>
          <DialogFooter>
            <Button onClick={handleRespondSubmit}>Mark as Contacted & Save Notes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}