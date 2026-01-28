'use client'
import AssessmentReportChartPage from "@/app/admin/dashboard/assesment/assessment-report/[id]/page";
import { useAuthStore } from "@/store/userAuthStore";
import React from "react";
const RiskDistributionTrends = () => {
  const  {user}=useAuthStore();


  return (
    <div>
      <div>
        <AssessmentReportChartPage params={{ companyId:  String(user?.company_id), companyType:  String(user?.company_type)}} />
      </div>
    </div>
  );
};

export default RiskDistributionTrends;
