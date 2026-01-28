import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Custom tooltip for the RadarChart
const CustomRadarTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-4 border rounded-lg shadow-md text-sm">
        <p className="font-bold text-gray-800 mb-1">
          {data.subject || "Assessment"}
        </p>
        <p>
          Your Score:{" "}
          <span className="font-semibold" style={{ color: data.fill }}>
            {data.score}
          </span>{" "}
          <span className="text-gray-500">/{data.max}</span>
        </p>
        <p>
          Severity:{" "}
          <span className="font-semibold" style={{ color: data.fill }}>
            {data.severity}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

interface AssessmentRadarChartProps {
  data: Array<{
    subject: string;
    score: number;
    max: number;
    severity: string;
    fill: string;
  }>;
}

const AssessmentRadarChart = ({ data }: AssessmentRadarChartProps) => {
  // Find the overall maximum score across all sections for scaling
  const overallMaxScore = Math.max(...data.map(item => item.max));

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-gray-50 pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          Assessment Results Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              cx="50%"
              cy="50%"
              outerRadius="80%"
              data={data}
            >
              <PolarGrid stroke="#e0e0e0" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "#666", fontSize: 12 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, overallMaxScore]}
                tickCount={6}
                stroke="#e0e0e0"
              />
              <Tooltip content={<CustomRadarTooltip />} />
              {/* Create a separate Radar for each data point with its own color */}
              {data.map((item, index) => (
                <Radar
                  key={index}
                  name={item.subject}
                  dataKey="score"
                  stroke={item.fill}
                  fill={item.fill}
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
              ))}
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Severity Legend */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium mb-3">Severity Levels:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
              <span className="text-sm">Minimal/Good</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
              <span className="text-sm">Mild</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
              <span className="text-sm">Moderate</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
              <span className="text-sm">Severe/High</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AssessmentRadarChart;