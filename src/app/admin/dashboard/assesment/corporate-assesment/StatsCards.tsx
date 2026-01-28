'use client';

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Users,
  FileText,
  CheckCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface StatsData {
  totalEmployees: number;
  assessmentsCompleted: number;
  completionRate: string;
  pendingAssessments: number;
}

interface StatsCardsProps {
  companyId: string;
  assessmentId: number;
  className?: string;
  autoRefresh?: boolean;
  refreshInterval?: number;
}

const StatsCards: React.FC<StatsCardsProps> = ({ 
  companyId,
  assessmentId,
  className = "",
  autoRefresh = false,
  refreshInterval = 30000,
}) => {
  const [stats, setStats] = useState<StatsData>({
    totalEmployees: 0,
    assessmentsCompleted: 0,
    completionRate: "0",
    pendingAssessments: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = useCallback(async (isRefreshing = false) => {
    try {
      if (isRefreshing) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/getCompanyAssessmentStats`,
        {
          company_id: parseInt(companyId),
          assessment_id: assessmentId,
        }
      );

      if (response.data.success) {
        const data = response.data.response[0];
        const newStats: StatsData = {
          totalEmployees: data.total_employees || 0,
          assessmentsCompleted: data.total_submissions || 0,
          completionRate: data.total_employees 
            ? ((data.total_submissions / data.total_employees) * 100).toFixed(1)
            : "0",
          pendingAssessments: (data.total_employees || 0) - (data.total_submissions || 0),
        };

        setStats(newStats);
      } else {
        throw new Error(response.data.message || 'Failed to fetch stats');
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
      setError(err instanceof Error ? err.message : 'Failed to load statistics');
      
      setStats({
        totalEmployees: 0,
        assessmentsCompleted: 0,
        completionRate: "0",
        pendingAssessments: 0,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [companyId, assessmentId]);

  // Fetch data on component mount
  useEffect(() => {
    if (companyId && assessmentId) {
      fetchStats();
    }
  }, [companyId, assessmentId, fetchStats]);

  // Auto-refresh functionality
  useEffect(() => {
    if (!autoRefresh || !companyId || !assessmentId) return;

    const interval = setInterval(() => {
      fetchStats(true);
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, companyId, assessmentId, fetchStats]);

  const handleRefresh = () => {
    fetchStats(true);
  };

  const mainStats = [
    {
      title: "Total ",
      value: stats.totalEmployees,
      description: "Registered in system",
      icon: Users,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Assessments Completed",
      value: stats.assessmentsCompleted,
      description: "Total submissions",
      icon: FileText,
      iconColor: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      title: "Completion Rate",
      value: `${stats.completionRate}%`,
      description: "Assessment participation",
      icon: CheckCircle,
      iconColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Pending Assessments",
      value: stats.pendingAssessments,
      description: "Awaiting completion",
      icon: AlertCircle,
      iconColor: "text-amber-500",
      bgColor: "bg-amber-50",
    },
  ];

  const StatsCardSkeleton = () => (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <div className="h-4 w-24 bg-muted rounded animate-pulse" />
        <div className="h-4 w-4 bg-muted rounded animate-pulse" />
      </CardHeader>
      <CardContent>
        <div className="h-8 w-16 bg-muted rounded animate-pulse mb-2" />
        <div className="h-3 w-32 bg-muted rounded animate-pulse" />
      </CardContent>
    </Card>
  );

  const StatsCard = ({
    title,
    value,
    description,
    icon: Icon,
    iconColor,
    bgColor,
  }: {
    title: string;
    value: string | number;
    description: string;
    icon: React.ElementType;
    iconColor: string;
    bgColor: string;
  }) => (
    <Card className="relative overflow-hidden transition-all duration-200 hover:shadow-md group gap-0 p-1">
      <div className={`absolute top-0 right-0 w-16 h-16 ${bgColor} rounded-full -translate-y-8 translate-x-8 opacity-50 group-hover:opacity-70 transition-opacity`} />
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-md font-medium text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );

  const ErrorCard = () => (
    <Card className="col-span-full">
      <CardContent className="flex flex-col items-center justify-center py-8">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h3 className="text-lg font-medium mb-2">Failed to Load Stats</h3>
        <p className="text-muted-foreground text-center mb-4">{error}</p>
        <Button onClick={handleRefresh} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      </CardContent>
    </Card>
  );

  if (error && !loading) {
    return (
      <div className={className}>
        <ErrorCard />
      </div>
    );
  }

  if (loading && !refreshing) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
        {Array.from({ length: 4 }).map((_, i) => (
          <StatsCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-6 px-2 pt-2 ${className}`}>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Assessment Statistics</h2>
          <p className="text-sm text-muted-foreground">
            Real-time overview of employee assessments
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 stats">
        {mainStats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            iconColor={stat.iconColor}
            bgColor={stat.bgColor}
          />
        ))}
      </div>

      {autoRefresh && (
        <div className="text-xs text-muted-foreground text-center">
          Auto-refreshing every {refreshInterval / 1000} seconds
        </div>
      )}
    </div>
  );
};

export default StatsCards;