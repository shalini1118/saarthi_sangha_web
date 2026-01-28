import axios from "axios";
import { JoinUsTableClient } from "./data-table";
import { columns } from "./columns";
import type { JoinUsApiResponse } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Mail, MessageSquare } from "lucide-react";
import type { Metadata } from "next";

async function getSubmissions(page: number = 1): Promise<JoinUsApiResponse['data']> {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/joinus/get`, {
      params: { limit: 10, page },
      headers: { 'Cache-Control': 'no-cache' }
    });
    if (res.data && res.data.success) {
      return res.data.data;
    }
    throw new Error("API did not return a successful response.");
  } catch (error) {
    console.error("Failed to fetch 'Join Us' submissions:", error);
    return { joinUs: [], page: 1, limit: 10, total: 0, totalPages: 1 };
  }
}

export const metadata: Metadata = {
  title: "Join Us Submissions",
  description: "Manage join us submissions",
};

interface PageProps {
  params: { [key: string]: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function AdminJoinUsPage({ searchParams }: PageProps) {
  const pageParam = searchParams.page;
  const currentPage = typeof pageParam === 'string' ? 
    Number(pageParam) || 1 : 
    1;
  
  const submissionData = await getSubmissions(currentPage);
  const newSubmissions = submissionData.joinUs.filter(s => s.status === 'New').length;

  return (
        <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Join Us Submissions</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Submissions (This Page)</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{submissionData.joinUs.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New (This Page)</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{newSubmissions}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Overall</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{submissionData.total}</div></CardContent>
        </Card>
      </div>

  
      <JoinUsTableClient columns={columns} initialData={submissionData} />
    </div>
  );
}