"use client"

import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import { MoreHorizontal, ArrowUpDown } from "lucide-react"
import type { Contact } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { RowData } from "@tanstack/react-table"


declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface TableMeta<TData extends RowData> {
    viewContact: (contact: Contact) => void
    respondToContact: (contact: Contact) => void
    deleteContact: (contactId: number) => void
  }
}

export const columns: ColumnDef<Contact>[] = [
  {
    accessorKey: "Name",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Name <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  { accessorKey: "Email", header: "Email" },
  {
    accessorKey: "Message",
    header: "Message",
    cell: ({ row }) => <p className="max-w-[300px] truncate">{row.original.Message}</p>
  },
  {
    accessorKey: "IsContacted",
    header: "Status",
    cell: ({ row }) => {
      return row.original.IsContacted ? (
        <Badge variant="secondary">Responded</Badge>
      ) : (
        <Badge className="animate-pulse">New Inquiry</Badge>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: "Received",
    cell: ({ row }) => format(new Date(row.original.createdAt), "dd MMM, yyyy"),
  },
  {
    id: "actions",
    cell: ({ row, table }) => {
      const contact = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => table.options.meta?.viewContact(contact)}>View Full Message</DropdownMenuItem>
            {!contact.IsContacted && (
              <DropdownMenuItem onClick={() => table.options.meta?.respondToContact(contact)}>Mark as Responded</DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={() => table.options.meta?.deleteContact(contact.ContactId)}>Delete Inquiry</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];