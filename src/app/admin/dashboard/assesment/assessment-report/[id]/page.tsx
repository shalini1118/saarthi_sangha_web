import {AssessmentTabs} from "../assessment-tabs";

interface AssessmentPageProps {
  params: {
    companyId: string;
    companyType: string;
  };
}

export default function AssessmentReportChartPage({ params }: AssessmentPageProps) {
  console.log(params.companyId, "companyId");
  return (
    <div className="min-h-screen py-4">
      <div className="">
        <AssessmentTabs companyId={params.companyId} companyType={params.companyType} />
      </div>
    </div>
  );
}