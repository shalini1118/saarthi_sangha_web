'use client';

import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface BarChartProps {
  data: any[];
  dataKey: string;
  xAxisKey: string;
  barProps: { dataKey: string; name: string; fill: string }[];
  title?: string;
  description?: string;
  height?: number;
  yAxisLabel?: string;
}

export function BarChart({ 
  data, 
  xAxisKey, 
  barProps, 
  title, 
  description, 
  height = 320, 
  yAxisLabel 
}: BarChartProps) {
  return (
    <div className="w-full">
      {(title || description) && (
        <div className="mb-4">
          {title && <h3 className="text-lg font-semibold ">{title}</h3>}
          {description && <p className="text-sm text-foreground-muted">{description}</p>}
        </div>
      )}
      <div style={{ height: `${height}px` }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            {yAxisLabel && <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />}
            <Tooltip formatter={(value) => [`${value}%`, '']} />
            <Legend />
            {barProps.map((bar, index) => (
              <Bar key={index} dataKey={bar.dataKey} name={bar.name} fill={bar.fill} />
            ))}
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}