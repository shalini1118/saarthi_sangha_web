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
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Brain, AlertTriangle, Heart, Zap } from "lucide-react";

interface MentalHealthMetric {
  subject: string;
  score: number;
  fullMark: number;
  color: string;
  icon: React.ReactNode;
}

export const Summary = () => {
  // Dummy data for mental health metrics
  const mentalHealthData: MentalHealthMetric[] = [
    {
      subject: "Anxiety\n(GAD-7)",
      score: 18,
      fullMark: 25,
      color: "#ef4444", // red-500
      icon: <AlertTriangle className="h-4 w-4" />,
    },
    {
      subject: "Depression\n(PHQ-9)",
      score: 15,
      fullMark: 25,
      color: "#f59e0b", // amber-500
      icon: <Heart className="h-4 w-4" />,
    },
    {
      subject: "Stress\n(PSS)",
      score: 22,
      fullMark: 25,
      color: "#3b82f6", // blue-500
      icon: <Zap className="h-4 w-4" />,
    },
  ];

//   // Calculate overall score
//   const overallScore = Math.round(
//     mentalHealthData.reduce((sum, item) => sum + item.score, 0) /
//       mentalHealthData.length
//   );

  return (
    <Card className="w-full max-w-full ">
      <CardHeader className="text-center pb-4">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Brain className="h-6 w-6 text-purple-600" />
          Mental Health Assessment Overview
        </CardTitle>
        <CardDescription>
          Triangular radar visualization of mental health metrics across key
          dimensions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Radar Chart */}
          <div className="w-full lg:w-2/3 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="80%"
                data={mentalHealthData}
                margin={{ top: 10, right: 30, bottom: 10, left: 30 }}
              >
                <PolarGrid
                  gridType="polygon"
                  stroke="#e5e7eb"
                  strokeWidth={1}
                />

                {/* Custom polar angle axis with better styling */}
                <PolarAngleAxis
                  dataKey="subject"
                  tick={({ payload, x, y, textAnchor, index }) => {
                    const metric = mentalHealthData[index];
                    return (
                      <g>
                        <text
                          x={x}
                          y={y}
                          textAnchor={textAnchor}
                          fill={metric.color}
                          fontSize={12}
                          fontWeight="600"
                          className="text-xs"
                        >
                          {payload.value
                            .split("\n")
                            .map((line: string, i: number) => (
                              <tspan key={i} x={x} dy={i === 0 ? "0" : "1.2em"}>
                                {line}
                              </tspan>
                            ))}
                        </text>
                      </g>
                    );
                  }}
                />

                {/* Polar radius axis with 5 segments (0-25) */}
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 25]}
                  tickCount={6}
                  tick={{ fontSize: 10, fill: "#6b7280" }}
                  tickFormatter={(value) => value.toString()}
                />

                {/* Radar data series */}
                {mentalHealthData.map((metric) => (
                  <Radar
                    key={metric.subject}
                    name={metric.subject.split("\n")[0]}
                    dataKey="score"
                    stroke={metric.color}
                    strokeWidth={2}
                    fill={metric.color}
                    fillOpacity={0.3}
                    dot={{ fill: metric.color, strokeWidth: 2, r: 4 }}
                  />
                ))}

                <Legend
                  wrapperStyle={{
                    paddingTop: "20px",
                    fontSize: "12px",
                  }}
                  formatter={(value, entry: any) => (
                    <span style={{ color: entry.color, fontSize: "12px" }}>
                      {value}
                    </span>
                  )}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Metrics Summary */}
          <div className="w-full lg:w-1/3 space-y-4">
            {/* <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border">
              <div className="text-3xl font-bold text-purple-600">{overallScore}/25</div>
              <div className="text-sm text-purple-700 font-medium">Overall Score</div>
              <div className="text-xs text-purple-600 mt-1">Assessment Score</div>
            </div> */}

            {mentalHealthData.map((metric) => (
              <div
                key={metric.subject}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="p-2 rounded-full"
                    style={{ backgroundColor: `${metric.color}20` }}
                  >
                    <div style={{ color: metric.color }}>{metric.icon}</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {metric.subject.split("\n")[0]}
                    </div>
                    <div className="text-xs text-gray-500">
                      {metric.subject.split("\n")[1]}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="text-lg font-bold"
                    style={{ color: metric.color }}
                  >
                    {metric.score}
                  </div>
                  <div className="text-xs text-gray-500">/25</div>
                </div>
              </div>
            ))}

            {/* Score Interpretation */}
            {/* <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="text-xs text-amber-800">
                <strong>Score Range:</strong> 0-25 (5-point intervals)
                <br />
                <strong>Interpretation:</strong> Higher scores indicate greater
                symptom severity
              </div>
            </div> */}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
