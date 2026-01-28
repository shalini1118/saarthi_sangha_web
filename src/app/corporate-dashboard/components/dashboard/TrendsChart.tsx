"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ResponsiveContainer,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { TrendingUp } from "lucide-react";

/** Defines the structure for a single point in the trend chart. */
interface TrendDataPoint {
  quarter: string;
  [key: string]: number | string;
}

/** Defines the configuration for a specific assessment test. */
interface TestConfig {
  data: TrendDataPoint[];
  keys: string[];
  colors: string[];
  yDomain: [number, number];
  description: string;
}

export const TrendsChart = ({ selectedTest }: { selectedTest: string }) => {
  const trendDataByTest: Record<string, TestConfig> = {
    "Assessment 1": {
      data: [
        { quarter: "Q1 2025", Anxiety: 9.5, Depression: 7.8, Stress: 15.2 },
        { quarter: "Q2 2025", Anxiety: 8.9, Depression: 7.2, Stress: 14.3 },
        { quarter: "Q3 2025", Anxiety: 8.3, Depression: 6.6, Stress: 13.2 },
        { quarter: "Q4 2025", Anxiety: 7.7, Depression: 6.0, Stress: 12.3 },
      ],
      keys: ["Anxiety", "Depression", "Stress"],
      colors: ["#ef4444", "#f59e0b", "#3b82f6"],
      yDomain: [0, 20],
      description: "Quarterly trends for anxiety, depression, and stress levels.",
    },
    "Assessment 2": {
      data: [
        { quarter: "Q1 2025", Burnout: 12, Engagement: 65, Satisfaction: 70 },
        { quarter: "Q2 2025", Burnout: 11, Engagement: 68, Satisfaction: 72 },
        { quarter: "Q3 2025", Burnout: 10, Engagement: 70, Satisfaction: 75 },
        { quarter: "Q4 2025", Burnout: 9, Engagement: 75, Satisfaction: 78 },
      ],
      keys: ["Burnout", "Engagement", "Satisfaction"],
      colors: ["#ef4444", "#10b981", "#a855f7"],
      yDomain: [0, 100],
      description:
        "Quarterly trends for employee burnout, engagement, and satisfaction.",
    },
    "Assessment 3": {
      data: [
        { quarter: "Q1 2025", Resilience: 60, Coping: 55, Adaptability: 75 },
        { quarter: "Q2 2025", Resilience: 62, Coping: 58, Adaptability: 78 },
        { quarter: "Q3 2025", Resilience: 65, Coping: 60, Adaptability: 80 },
        { quarter: "Q4 2025", Resilience: 68, Coping: 63, Adaptability: 82 },
      ],
      keys: ["Resilience", "Coping", "Adaptability"],
      colors: ["#22c55e", "#3b82f6", "#f59e0b"],
      yDomain: [0, 100],
      description:
        "Quarterly trends for resilience, coping mechanisms, and adaptability scores.",
    },
  };

  // Default data when no test is selected or test doesn't exist
  const defaultData: TestConfig = {
    data: [
      { quarter: "Q1 2025", GAD7: 8.5, PHQ9: 7.2, PSS: 14.1, MSQ: 65 },
      { quarter: "Q2 2025", GAD7: 7.8, PHQ9: 6.8, PSS: 13.2, MSQ: 68 },
      { quarter: "Q3 2025", GAD7: 7.2, PHQ9: 6.3, PSS: 12.4, MSQ: 72 },
      { quarter: "Q4 2025", GAD7: 6.8, PHQ9: 5.9, PSS: 11.7, MSQ: 75 },
    ],
    keys: ["GAD7", "PHQ9", "PSS", "MSQ"],
    colors: ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"],
    yDomain: [0, 20],
    description: "Overall assessment trends across all metrics.",
  };

  // Get chart data or use default
  const chartData: TestConfig = selectedTest && trendDataByTest[selectedTest] 
    ? trendDataByTest[selectedTest] 
    : defaultData;

  const domainMax = chartData.yDomain[1];
  const chartTitle = selectedTest 
    ? `${selectedTest} Trends (Q1-Q4 2025)` 
    : "Overall Assessment Trends (Q1-Q4 2025)";

  return (
    <Card className="rounded-xl shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <TrendingUp className="h-5 w-5 text-indigo-600" />
          {chartTitle}
        </CardTitle>
        <CardDescription>{chartData.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData.data}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="quarter" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#d1d5db' }}
              />
              <YAxis 
                domain={[0, domainMax]} 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#d1d5db' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
                labelStyle={{ fontWeight: "bold", color: '#374151' }}
                itemStyle={{ color: '#374151' }}
              />
              <Legend 
                wrapperStyle={{ 
                  paddingTop: "10px",
                  fontSize: "12px"
                }} 
              />

              {chartData.keys.map((key, index) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={chartData.colors[index]}
                  strokeWidth={2}
                  dot={{ 
                    r: 4, 
                    stroke: chartData.colors[index],
                    strokeWidth: 2,
                    fill: 'white'
                  }}
                  activeDot={{ 
                    r: 6, 
                    stroke: chartData.colors[index],
                    strokeWidth: 2,
                    fill: 'white'
                  }}
                  name={key}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Chart Metrics Summary */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {chartData.keys.map((key, index) => (
            <div key={key} className="text-center p-3 bg-gray-50 rounded-lg">
              <div 
                className="w-3 h-3 rounded-full mx-auto mb-2"
                style={{ backgroundColor: chartData.colors[index] }}
              ></div>
              <div className="text-sm font-medium text-gray-700">{key}</div>
              <div className="text-xs text-gray-500">
                Range: 0-{domainMax}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};