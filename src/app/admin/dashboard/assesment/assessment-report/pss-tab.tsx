'use client';

import { useEffect, useState } from 'react';
// import { Download } from 'lucide-react';
// import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import * as XLSX from "xlsx";
import axios from 'axios';
import { BarChart } from './bar-chart';
import { PieChart } from './pie-chart';

interface UserResult {
  user_id: number;
  name_of_user: string;
  total_score: number;
}

interface ApiResponse {
  success: boolean;
  message: string;
  response: UserResult[];
}

interface StressCategory {
  range: string;
  level: string;
  count: number;
  percent: number;
  benchmark: number;
  color: string;
  textColor: string;
  description: string;
}

interface PssTabProps {
  companyId: string;
    companyType: string;

}

const CATEGORIES = [
  { 
    range: '0-7', 
    level: 'Low Perceived Stress', 
    benchmark: 35.0, 
    color: '#22c55e', 
    textColor: 'text-green-500',
    description: 'Low level of perceived stress. Handling life\'s demands effectively.'
  },
  { 
    range: '8-13', 
    level: 'Low-Moderate Perceived Stress', 
    benchmark: 25.0, 
    color: '#3b82f6', 
    textColor: 'text-blue-500',
    description: 'Low to moderate level of perceived stress. Generally managing well with occasional stress.'
  },
  { 
    range: '14-19', 
    level: 'Moderate Perceived Stress', 
    benchmark: 20.0, 
    color: '#eab308', 
    textColor: 'text-yellow-500',
    description: 'Moderate level of perceived stress. Common experience; stress management can be beneficial.'
  },
  { 
    range: '20-26', 
    level: 'Moderate-High Perceived Stress', 
    benchmark: 12.0, 
    color: '#f97316', 
    textColor: 'text-orange-500',
    description: 'Moderate to high level of perceived stress. Benefit from stress reduction strategies.'
  },
  { 
    range: '27-40', 
    level: 'High Perceived Stress', 
    benchmark: 8.0, 
    color: '#ef4444', 
    textColor: 'text-red-500',
    description: 'High level of perceived stress. May feel overwhelmed; consider stress management techniques.'
  },
];

const PssTab = ({ companyId , companyType}: PssTabProps) => {
  const [userResults, setUserResults] = useState<UserResult[]>([]);
  const [stressData, setStressData] = useState<StressCategory[]>([]);
  const [industryComparisonData, setIndustryComparisonData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.post<ApiResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/getCompanyAssessmentResult`,
          {
            assessment_id: 1,
            section_id: 4, // PSS uses section_id 4
            company_id: parseInt(companyId)
          }
        );

        const data = response.data;

        if (data.success && data.response) {
          const processedResults = data.response.map(user => ({
            ...user,
            total_score: parseInt(user.total_score.toString()) || 0
          }));
          
          setUserResults(processedResults);
          processStressData(processedResults);
        } else {
          throw new Error(data.message || 'Failed to fetch data');
        }
      } catch (error) {
        console.error('Error fetching PSS data:', error);
        if (axios.isAxiosError(error)) {
          setError(error.response?.data?.message || error.message);
        } else {
          setError('Failed to fetch data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [companyId]);

  const processStressData = (results: UserResult[]) => {
    const totalEmployees = results.length;
    
    const categoryCounts = CATEGORIES.map(cat => ({
      ...cat,
      count: 0,
      percent: 0
    }));

    results.forEach(user => {
      const score = user.total_score;
      if (score >= 0 && score <= 7) {
        categoryCounts[0].count++;
      } else if (score >= 8 && score <= 13) {
        categoryCounts[1].count++;
      } else if (score >= 14 && score <= 19) {
        categoryCounts[2].count++;
      } else if (score >= 20 && score <= 26) {
        categoryCounts[3].count++;
      } else if (score >= 27 && score <= 40) {
        categoryCounts[4].count++;
      }
    });

    const processedData = categoryCounts.map(cat => ({
      ...cat,
      percent: totalEmployees > 0 ? Number(((cat.count / totalEmployees) * 100).toFixed(1)) : 0
    }));

    setStressData(processedData);

    const comparisonData = processedData.map(item => ({
      name: item.level.replace(' Perceived Stress', '').replace('Low-Moderate', 'Low-Mod').replace('Moderate-High', 'Mod-High'),
      company: item.percent,
      industry: item.benchmark
    }));

    setIndustryComparisonData(comparisonData);
  };

  // const exportToExcel = () => {
  //   const exportData = userResults.map(user => {
  //     const score = user.total_score;
  //     let level = '';
  //     let description = '';

  //     if (score >= 27) {
  //       level = 'High Perceived Stress';
  //       description = 'High level of perceived stress. May be feeling overwhelmed by demands. Consider stress management techniques and possibly speaking with a professional.';
  //     } else if (score >= 20) {
  //       level = 'Moderate-High Perceived Stress';
  //       description = 'Moderate to high level of perceived stress. Might benefit from implementing stress reduction strategies in daily routine.';
  //     } else if (score >= 14) {
  //       level = 'Moderate Perceived Stress';
  //       description = 'Moderate level of perceived stress. This is a common experience, but practicing stress management can be beneficial.';
  //     } else if (score >= 8) {
  //       level = 'Low-Moderate Perceived Stress';
  //       description = 'Low to moderate level of perceived stress. Generally managing well but might experience occasional stress.';
  //     } else {
  //       level = 'Low Perceived Stress';
  //       description = 'Low level of perceived stress. Handling life\'s demands effectively.';
  //     }

  //     return {
  //       'Employee ID': user.user_id,
  //       'Employee Name': user.name_of_user,
  //       'PSS Score': user.total_score,
  //       'Stress Level': level,
  //       'Description': description
  //     };
  //   });

  //   const worksheet = XLSX.utils.json_to_sheet(exportData);
  //   const workbook = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(workbook, worksheet, "PSS Results");
    
  //   XLSX.writeFile(workbook, `PSS_Report_Company_${companyId}.xlsx`);
  // };


  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-3/4"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="text-center text-destructive">
              <p className="font-semibold">Error Loading Data</p>
              <p className="text-sm mt-2">{error}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const totalEmployees = userResults.length;

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold mb-2">PSS (Perceived Stress Scale) Assessment</h2>
        <p className="text-muted-foreground">
          Analysis of perceived stress levels across the organization compared to industry benchmarks.
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {stressData.map((category, index) => (
          <Card key={index} className={`border-l-4 py-1`} style={{ borderLeftColor: category.color }}>
            <CardContent className="px-2 pt-0">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">{category.level}</p>
                  <p className="text-2xl font-bold">{category.count}</p>
                  <p className="text-md  font-medium text-muted-foreground">{category.percent}% of {companyType =="school"? "students" : "employees"}</p>
                </div>
                {/* <div className={`text-xl font-semibold ${category.textColor}`}>
                  {category.range}
                </div> */}
                <div
                  className="rounded-full w-6 h-6"
                  style={{ backgroundColor: category.color }}
                ></div>

              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Export Button */}
      {/* <div className="flex justify-end">
        <Button onClick={exportToExcel} className="flex items-center gap-2">
          <Download size={18} />
          Export to Excel
        </Button>
      </div> */}

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Bar Chart - Company vs Industry */}
        <Card>
          <CardHeader>
            <CardTitle>Company vs Industry Benchmark</CardTitle>
            <CardDescription>Comparison of stress levels with industry standards</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <BarChart
                data={industryComparisonData}
                xAxisKey="name"
                dataKey="value"
                yAxisLabel="Percentage (%)"
                barProps={[
                  { dataKey: "company", name: "Company", fill: "#0088FE" },
                  { dataKey: "industry", name: "Industry Benchmark", fill: "#00C49F" }
                ]}
                height={320}
              />
            </div>
          </CardContent>
        </Card>

        {/* Pie Chart - Distribution */}
        <Card >
          <CardHeader>
            <CardTitle>Stress Level Distribution</CardTitle>
            <CardDescription>Breakdown of perceived stress levels across employees</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <PieChart
                data={stressData}
                dataKey="percent"
                nameKey="level"
                colors={stressData.map(cat => cat.color)}
                height={320}
                outerRadius={80}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <Card className='start-new-page-after-stats'>
        <CardHeader>
          <CardTitle>Detailed PSS Assessment Results</CardTitle>
          <CardDescription>Comprehensive breakdown of perceived stress assessment data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Score Range</TableHead>
                  <TableHead>Stress Level</TableHead>
                  <TableHead>Employee Count</TableHead>
                  <TableHead>Percent (%)</TableHead>
                  <TableHead>Industry Benchmark*</TableHead>
                  {/* <TableHead>Description</TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {stressData.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.range}</TableCell>
                    <TableCell className={`font-medium ${item.textColor}`}>{item.level}</TableCell>
                    <TableCell>{item.count}</TableCell>
                    <TableCell>{item.percent}%</TableCell>
                    <TableCell>{item.benchmark}%</TableCell>
                    {/* <TableCell className="text-sm">{item.description}</TableCell> */}
                  </TableRow>
                ))}
                <TableRow className="bg-muted/50">
                  <TableCell className="font-medium" colSpan={2}>Total</TableCell>
                  <TableCell>{totalEmployees}</TableCell>
                  <TableCell>100.0%</TableCell>
                  <TableCell>100.0%</TableCell>
                  <TableCell>-</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            * Industry benchmark data based on aggregate data from similar organizations
          </p>
        </CardContent>
      </Card>

  

    </div>
  );
};

export default PssTab;