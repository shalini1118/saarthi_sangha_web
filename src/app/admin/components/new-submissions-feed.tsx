// src/app/admin/components/new-submissions-feed.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';


export interface RecentSubmission {
  id: string;
  name: string;
  reason: 'Contact' | 'Join as Mentor';
  submittedAt: Date;
}

interface NewSubmissionsFeedProps {
  submissions: RecentSubmission[];
}

export function NewSubmissionsFeed({ submissions }: NewSubmissionsFeedProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>New Inquiries</CardTitle>
          <CardDescription>Latest submissions from your forms.</CardDescription>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/submissions">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {submissions.map((sub) => (
            <div key={sub.id} className="grid grid-cols-[25px_1fr_auto] items-start gap-4">
              <span className="flex h-2 w-2 translate-y-1 rounded-full bg-sky-500" />
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">
                  {sub.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  <Badge variant="secondary">{sub.reason}</Badge>
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                {formatDistanceToNow(sub.submittedAt, { addSuffix: true })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}