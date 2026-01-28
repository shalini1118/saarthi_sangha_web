"use client";

import { ColumnDef } from "@tanstack/react-table";

export type Payment = {
  id: string;
  name?: string;
  date?: string; // ISO date string
  email: string;
  time: string;
  phone: string;
  meetingLink: string;
};

export const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "id",
    header: "Booking ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },

  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "meetingLink",
    header: "Meeting Link",
  },
  {
    accessorKey: "time",
    header: "Time",
  },
  {
    header: "Actions",
    cell: ({ row }) => {
      const data = row.original;
      return (
        <div className="flex items-center gap-2">
          <a href={data.meetingLink} target="_blank"></a>
        </div>
      );
    },
  },
];
