"use client";
import React, { useState, useEffect } from "react";
import UserResultDetailPage from "@/app/admin/dashboard/assesment/user-result/[id]/page";
import axios from "axios";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import toast, { Toaster } from "react-hot-toast";
import { useAuthStore } from "@/store/userAuthStore";

const CorporateAssessmentPage = () => {
  const userId = useParams().id;
  const {user}= useAuthStore();
  const [isAssessmentCompleted, setIsAssessmentCompleted] = useState(true);
  const [loading, setLoading] = useState(false);
const [company, setCompany] = useState({
    name: "NO COMPANY NAME FOUND!",
    city: "",
    address: "",
    country: "",
  });

  

  useEffect(() => {

    if (user?.company_id) {

      axios
        .get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/company/getCompanyById?company_id=${user?.company_id}`
        )
        .then((res) => {
         
          setCompany({
            name: res.data.data.company_name || "",
            city: res.data.data.city || "",
            address: res.data.data.address || "",
            country: res.data.data.country || "",
          });
            
        })
        .catch(() => {
          setCompany({ name: "", city: "", address: "", country: "" });
        });
    } else {
      setCompany({ name: "", city: "", address: "", country: "" });
    }
  }, [user?.company_id]);

  useEffect(() => {
    const fetchUserResult = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/assessment/user-result/${userId}`
        );
        if (response.status === 200) {
          setIsAssessmentCompleted(true);
        }
        // setUserResult(response.data);
      } catch (err: any) {
        console.error("Error fetching user results:", err);
        if (
          err.response &&
          err.response.status === 404 &&
          err.response.data.message === "No submission found for this user"
        ) {
          setIsAssessmentCompleted(false);
        }
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserResult();
    }
  }, [userId]);
  const handleLinkCopy = () => {
    const assessmentLink = `https://saarthisangha.com/corporate-assesment/${user?.company_id}?company=${company.name.split(" ").join("_")}`;
    navigator.clipboard.writeText(assessmentLink).then(() => {
      toast.success("Link copied to clipboard!");
    });
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      {!isAssessmentCompleted ? (
        <>
          {/* <Assessment /> */}
            <div>
            <div className="p-8 text-left rounded-lg shadow-md border-amber-50">
              <h2 className="text-2xl font-semibold  mb-4">Assessment Not Completed</h2>
              <p className=" text-base mb-4">
              Please complete your assessment using the link
              </p>
              <Button onClick={handleLinkCopy}>Copy Link</Button>
            </div>
          </div>
        </>
      ) : (
        <UserResultDetailPage />
      )}
      <Toaster />
    </div>
  );
};

export default CorporateAssessmentPage;
