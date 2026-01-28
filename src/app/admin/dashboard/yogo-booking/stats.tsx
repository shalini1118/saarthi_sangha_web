import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';
import { 
  Users, 
  CreditCard, 
  Mail, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock,
  MailCheck,
  MailWarning
} from 'lucide-react';

interface PaymentStatus {
  payment_status: string;
  count: string;
}

interface EmailStatus {
  email_sent: boolean;
  count: string;
}

interface StatsData {
  total: number;
  byPaymentStatus: PaymentStatus[];
  byEmailStatus: EmailStatus[];
}

const StatsDashboard = () => {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/event/registrations/stats`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.success) {
          setStats(data.data);
          setError(null);
        } else {
          setError(data.message || 'Failed to fetch statistics');
        }
      } catch (err) {
        setError('Failed to fetch statistics');
        console.error('Error fetching stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Helper functions
  const getPaymentCount = (status: string): number => {
    if (!stats) return 0;
    const found = stats.byPaymentStatus.find(item => item.payment_status === status);
    return found ? parseInt(found.count) : 0;
  };

  const getEmailCount = (sent: boolean): number => {
    if (!stats) return 0;
    const found = stats.byEmailStatus.find(item => item.email_sent === sent);
    return found ? parseInt(found.count) : 0;
  };

  if (error) {
    return (
      <Card className="w-full">
        <CardContent className="flex flex-col items-center justify-center p-6">
          <AlertCircle className="h-12 w-12 text-destructive mb-4" />
          <p className="text-lg text-destructive">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mt-2" />
                <Skeleton className="h-3 w-32 mt-4" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : stats && (
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Total Registrations */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>

          {/* Payment Status */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Payment Status</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span className="text-sm">Paid</span>
                  </div>
                  <span className="text-sm font-medium">{getPaymentCount('Paid')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-amber-500 mr-2" />
                    <span className="text-sm">Pending</span>
                  </div>
                  <span className="text-sm font-medium">{getPaymentCount('Pending')}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Email Status */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Email Status</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MailCheck className="h-4 w-4 text-green-500 mr-2" />
                    <span className="text-sm">Sent</span>
                  </div>
                  <span className="text-sm font-medium">{getEmailCount(true)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MailWarning className="h-4 w-4 text-amber-500 mr-2" />
                    <span className="text-sm">Not Sent</span>
                  </div>
                  <span className="text-sm font-medium">{getEmailCount(false)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Summary</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Paid Rate</span>
                  <span className="text-sm font-medium">
                    {stats.total > 0 ? Math.round((getPaymentCount('Paid') / stats.total) * 100) : 0}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Email Success Rate</span>
                  <span className="text-sm font-medium">
                    {stats.total > 0 ? Math.round((getEmailCount(true) / stats.total) * 100) : 0}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Completion Rate</span>
                  <span className="text-sm font-medium">
                    {stats.total > 0 ? Math.round((Math.min(getPaymentCount('Paid'), getEmailCount(true)) / stats.total) * 100) : 0}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default StatsDashboard;
