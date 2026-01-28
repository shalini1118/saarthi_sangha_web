"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type StatsData = {
  totalTests: number;
  contacted: number;
  notContacted: number;
  testTypeCounts?: Array<{ test_type: string; count: number }>;
  severityDistribution?: Array<{ severity_level: string; count: number }>;
  recentActivity?: number;
};

export default function StatsCards() {
  const [stats, setStats] = useState<StatsData>({
    totalTests: 0,
    contacted: 0,
    notContacted: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/test-results/get-stats`);
      
      // Map the API response to our expected stats format
      setStats({
        totalTests: response.data.data.totalTests,
        contacted: response.data.data.contacted,
        notContacted: response.data.data.notContacted,
        // You can also access other stats if needed:
        // testTypeCounts: response.data.data.testTypeCounts,
        // severityDistribution: response.data.data.severityDistribution,
        // recentActivity: response.data.data.recentActivity
      });
    } catch (err) {
      console.error("Error fetching stats:", err);
      setError("Failed to load statistics");
      // Set default values on error
      setStats({
        totalTests: 0,
        contacted: 0,
        notContacted: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        {error}
        <Button
          variant="ghost" 
          onClick={fetchStats}
          className="ml-2"
        >
          Retry
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Total Tests Taken</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{stats.totalTests}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contacted</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-green-600">{stats.contacted}</p>
          {stats.totalTests > 0 && (
            <p className="text-sm text-muted-foreground mt-1">
              {Math.round((stats.contacted / stats.totalTests) * 100)}% of total
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Not Contacted</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-yellow-600">
            {stats.notContacted}
          </p>
          {stats.totalTests > 0 && (
            <p className="text-sm text-muted-foreground mt-1">
              {Math.round((stats.notContacted / stats.totalTests) * 100)}% of total
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}