'use client';

import { useState } from 'react';
import { Download, FileText, Table } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import axios from 'axios';

interface ExportDataButtonProps {
  companyId: string;
  assessmentId: number;
  className?: string;
}

const ExportCompanyAssessmentDataButton = ({ companyId, assessmentId, className }: ExportDataButtonProps) => {
  const [loading, setLoading] = useState(false);
  const [exportType, setExportType] = useState<'pdf' | 'excel' | null>(null);

  const handleExport = async (format: 'pdf' | 'excel') => {
    try {
      setLoading(true);
      setExportType(format);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/export/company-assessment?format=${format}`,
        {
          company_id: parseInt(companyId),
          assessment_id: assessmentId
        },
        {
          responseType: format === 'pdf' ? 'blob' : 'arraybuffer',
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );

      // Create blob from response
      const blob = new Blob(
        [response.data],
        { 
          type: format === 'pdf' 
            ? 'application/pdf' 
            : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
      );

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `company_assessment_${companyId}_${assessmentId}_${timestamp}.${format === 'pdf' ? 'pdf' : 'xlsx'}`;
      
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Error exporting data:', error);
      alert('Failed to export data. Please try again.');
    } finally {
      setLoading(false);
      setExportType(null);
    }
  };

  const handleQuickExport = async () => {
    // Default to Excel for quick export
    await handleExport('excel');
  };

  return (
    <div className={`flex gap-2 ${className} no-print`}>
      {/* Quick Export Button (Excel by default) */}
      <Button
        onClick={handleQuickExport}
        disabled={loading}
        className="flex items-center gap-2"
        variant="outline"
      >
        <Download size={18} />
        {loading && exportType === 'excel' ? 'Exporting...' : 'Quick Export (All Assessment Data )'}
      </Button>

      {/* Dropdown for format selection */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            disabled={loading}
            className="flex items-center gap-2"
          >
            <Download size={18} />
            Export As
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem 
            onClick={() => handleExport('excel')}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <Table size={16} />
            Excel (.xlsx)
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => handleExport('pdf')}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <FileText size={16} />
            PDF (.pdf)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ExportCompanyAssessmentDataButton;