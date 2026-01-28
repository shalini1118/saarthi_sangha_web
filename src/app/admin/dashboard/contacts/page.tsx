import axios from "axios";
import { ContactTableClient } from "./data-table";
import { columns } from "./columns";
import type { ContactsApiResponse } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Inbox, MailCheck, Users } from "lucide-react";

async function getContacts(page: number = 1): Promise<ContactsApiResponse['data']> {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/contact/get`, {
      params: { limit: 15, page },
      headers: { 'Cache-Control': 'no-cache' }
    });
    if (res.data && res.data.success) {
      return res.data.data;
    }
    throw new Error("API did not return a successful response.");
  } catch (error) {
    console.error("Failed to fetch contacts:", error);
    return { contacts: [], page: 1, limit: 15, total: 0, totalPages: 1 };
  }
}

export default async function AdminContactsPage({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  params, // Keep params but don't need to prefix with _
  searchParams
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const currentPage = Number(searchParams?.page) || 1;
  const contactData = await getContacts(currentPage);
  const newInquiries = contactData.contacts.filter(c => !c.IsContacted).length;
  const responded = contactData.contacts.length - newInquiries;

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Contact Form Inquiries</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Inquiries</CardTitle><Inbox className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{contactData.total}</div></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">New (This Page)</CardTitle><Users className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{newInquiries}</div></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Responded (This Page)</CardTitle><MailCheck className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{responded}</div></CardContent></Card>
      </div>

      <ContactTableClient columns={columns} initialData={contactData} />
    </div>
  );
}