
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import useAssessmentStore from "@/store/corporateAssesmentStoreApi-new";

const DownloadAnswersButton = () => {
  const { userInfo, sectionsData } = useAssessmentStore();

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text("Wellness Assessment Results", 105, 15, { align: "center" });
    
    // Add user information
    doc.setFontSize(12);
    doc.text(`Participant: ${userInfo.name}`, 20, 25);
    doc.text(`Email: ${userInfo.email}`, 20, 32);
    doc.text(`Company: ${userInfo.companyName}`, 20, 39);
    doc.text(`Employee ID: ${userInfo.employeeId}`, 20, 46);
    if (userInfo.phone) {
      doc.text(`Phone: ${userInfo.phone}`, 20, 53);
    }
    
    // Add date
    const date = new Date().toLocaleDateString();
    doc.text(`Assessment Date: ${date}`, 20, 60);
    
    let yPosition = 70;
    
    // Process each section
    sectionsData.forEach((section, sectionIndex) => {
      // Check if we need a new page
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }
      
      // Add section title
      doc.setFontSize(14);
      doc.text(section.title, 20, yPosition);
      yPosition += 10;
      
      // Prepare table data
      const tableData = section.questions.map((question, qIndex) => {
        const selectedOption = question.options.find(
          opt => opt.id === question.selectedOptionId
        );
        
        return [
          qIndex + 1,
          question.text,
          selectedOption ? selectedOption.text : "Not answered",
          selectedOption ? selectedOption.mark.toString() : "0"
        ];
      });
      
      // Add section score
      const sectionScore = section.questions.reduce((total, question) => {
        const selected = question.options.find(
          opt => opt.id === question.selectedOptionId
        );
        return total + (selected ? selected.mark : 0);
      }, 0);
      
      doc.setFontSize(10);
      doc.text(`Total Score: ${sectionScore}`, 160, yPosition - 5);
      
      // Create table
      autoTable(doc, {
        startY: yPosition,
        head: [['#', 'Question', 'Answer', 'Score']],
        body: tableData,
        theme: 'grid',
        headStyles: {
          fillColor: [66, 139, 202],
          textColor: 255,
          fontStyle: 'bold'
        },
        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: 'linebreak',
          lineWidth: 0.1
        },
        columnStyles: {
          0: { cellWidth: 10 },
          1: { cellWidth: 90 },
          2: { cellWidth: 50 },
          3: { cellWidth: 15 }
        },
        margin: { left: 20, right: 20 }
      });
      
      // Update yPosition for next section
      yPosition = (doc as any).lastAutoTable.finalY + 15;
      
      // Add page break if we're near the end
      if (sectionIndex < sectionsData.length - 1 && yPosition > 200) {
        doc.addPage();
        yPosition = 20;
      }
    });
    
    // Add summary page
    doc.addPage();
    doc.setFontSize(16);
    doc.text("Assessment Summary", 105, 20, { align: "center" });
    
    // Calculate scores and interpretations
    const sectionScores = sectionsData.map(section => {
      const score = section.questions.reduce((total, question) => {
        const selected = question.options.find(
          opt => opt.id === question.selectedOptionId
        );
        return total + (selected ? selected.mark : 0);
      }, 0);
      
      let interpretation;
      switch(section.id) {
        case 1:
          interpretation = useAssessmentStore.getState().interpretGad7Score(score);
          break;
        case 2:
          interpretation = useAssessmentStore.getState().interpretPhq9Score(score);
          break;
        // case 3: // Removed - MSQ section
        //   interpretation = useAssessmentStore.getState().interpretMsqScore(score);
        //   break;
        case 4:
          interpretation = useAssessmentStore.getState().interpretPssScore(score);
          break;
        default:
          interpretation = { level: "Unknown", description: "", color: "" };
      }
      
      return {
        title: section.title.split(":")[1]?.trim() || section.title,
        score,
        interpretation
      };
    });
    
    // Add summary table
    autoTable(doc, {
      startY: 30,
      head: [['Assessment', 'Score', 'Severity Level']],
      body: sectionScores.map(section => [
        section.title,
        section.score.toString(),
        section.interpretation.level
      ]),
      theme: 'grid',
      headStyles: {
        fillColor: [66, 139, 202],
        textColor: 255,
        fontStyle: 'bold'
      },
      styles: {
        fontSize: 10,
        cellPadding: 3
      }
    });
    
    // Add interpretations
    let summaryY = (doc as any).lastAutoTable.finalY + 15;
    doc.setFontSize(12);
    doc.text("Interpretations:", 20, summaryY);
    summaryY += 8;
    
    sectionScores.forEach(section => {
      if (summaryY > 250) {
        doc.addPage();
        summaryY = 20;
      }
      
      doc.setFontSize(10);
      doc.setFont("helvetica", 'bold');
      doc.text(`${section.title}: ${section.interpretation.level}`, 20, summaryY);
      summaryY += 5;
      
      doc.setFont("helvetica", 'normal');
      const splitText = doc.splitTextToSize(section.interpretation.description, 170);
      doc.text(splitText, 25, summaryY);
      summaryY += splitText.length * 5 + 8;
    });
    
    // Save the PDF
    doc.save(`Wellness_Assessment_${userInfo.name}_${date.replace(/\//g, '-')}.pdf`);
  };

  return (
    <Button onClick={generatePDF} className="gap-2">
      <Download className="h-4 w-4" />
      Download Answers PDF
    </Button>
  );
};

export default DownloadAnswersButton;