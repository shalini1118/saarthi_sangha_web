import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface UserInfo {
  userId: string;
  name: string;
  email: string;
  companyName: string;
  phone: string;
  employeeId: string;
  companyId?: string;
}

interface QuestionOption {
  id: string;
  text: string;
  mark: number;
}

interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
  selectedOptionId: string | null;
}

export interface Section {
  id: number;
  title: string;
  questions: Question[];
}

interface Interpretation {
  level: string;
  description: string;
  color: string;
  percentageScore?: number;
}

interface AssessmentState {
  userInfo: UserInfo;
  currentSectionIndex: number;
  currentQuestionPageIndex: number;
  questionsPerPage: number;
  sectionsData: Section[];
  selectedAssessmentId: string | null;

  setUserInfo: (info: Partial<UserInfo>) => void;
  setSelectedAssessment: (assessmentId: string) => void;
    setAssessmentData: (assessmentId: string, sectionsData: Section[]) => void;
  // fetchAssessmentData: (assessmentId: string) => Promise<void>;
  updateUserAnswer: (
    sectionId: number,
    questionId: string,
    selectedOptionId: string
  ) => void;
  goToNextSection: () => void;
  goToPreviousSection: () => void;
  goToResults: () => void;
  goToNextQuestionPage: () => void;
  goToPreviousQuestionPage: () => void;
  goToUserForm: () => void;
  goToSelectAssessment: () => void;
  calculateSectionScore: (sectionId: number) => number;
  calculateTotalScore: () => number;

  // Interpretation functions
  interpretGad7Score: (score: number) => Interpretation;
  interpretPhq9Score: (score: number) => Interpretation;
  interpretWho5Score: (
    score: number
  ) => Interpretation & { rawScore: number; percentageScore: number };
  interpretMsqScore: (score: number) => Interpretation;
  interpretPssScore: (score: number) => Interpretation;
}

// --- Interpretation Functions ---
export function interpretGad7Score(score: number): Interpretation {
  if (score >= 15) {
    return {
      level: "Severe Anxiety",
      description:
        "Your score suggests that you may be experiencing symptoms of severe anxiety. It is highly recommended to speak with a doctor or mental health professional to discuss your symptoms and potential treatment options.",
      color: "text-red-500", // High alert color
    };
  }
  if (score >= 10) {
    return {
      level: "Moderate Anxiety",
      description:
        "Your score indicates that you may be experiencing moderate anxiety symptoms. This can impact your daily life. Speaking with a healthcare professional could be beneficial to find effective coping strategies.",
      color: "text-orange-500", // Caution color
    };
  }
  if (score >= 5) {
    return {
      level: "Mild Anxiety",
      description:
        "Your score suggests mild anxiety. While these symptoms may not be severely disruptive, it can be helpful to monitor them and practice self-care strategies like mindfulness, exercise, and ensuring you get enough sleep.",
      color: "text-yellow-500", // Awareness color
    };
  }
  if (score >= 0) {
    return {
      level: "No Anxiety",
      description:
        "Your score suggests No anxiety. While these symptoms may not be severely disruptive, it can be helpful to monitor them and practice self-care strategies like mindfulness, exercise, and ensuring you get enough sleep.",
      color: "text-green-500", // Awareness color
    };
  }
  return {
    level: "Minimal Anxiety",
    description:
      "Your score is in the minimal anxiety range. This suggests you are likely not experiencing significant symptoms of anxiety. Continue to practice healthy habits to maintain your well-being.",
    color: "text-green-500", // Reassuring color
  };
}

 export function interpretPhq9Score(score: number): Interpretation {
  if (score >= 20) {
    return {
      level: "Severe Depression",
      description:
        "Your score indicates severe symptoms. It is very important to talk to a healthcare professional as soon as possible. Help is available and effective.",
      color: "text-red-600",
    };
  }
  if (score >= 15) {
    return {
      level: "Moderately Severe Depression",
      description:
        "Your score suggests moderately severe symptoms that likely affect your daily life. Professional help is strongly recommended to manage these symptoms.",
      color: "text-red-500",
    };
  }
  if (score >= 10) {
    return {
      level: "Moderate Depression",
      description:
        "Your score indicates moderate symptoms. It would be a good idea to discuss these feelings with a doctor or mental health professional to explore support options.",
      color: "text-yellow-500",
    };
  }
  if (score >= 5) {
    return {
      level: "Mild Depression",
      description:
        "Your score suggests mild symptoms of depression. Monitoring your mood and incorporating self-care practices can be helpful. If symptoms persist, consider talking to a professional.",
      color: "text-yellow-500",
    };
  }
  if (score >= 0) {
    return {
      level: "No Depression",
      description:
        "Your score suggests no symptoms of depression. Monitoring your mood and incorporating self-care practices can be helpful. If symptoms persist, consider talking to a professional.",
      color: "text-green-500",
    };
  }
  // This covers scores from 0-4
  return {
    level: "Minimal Depression",
    description:
      "Your score is in the minimal range, which suggests you are unlikely to be experiencing significant depressive symptoms. Continue to engage in healthy habits.",
    color: "text-green-500",
  };
}


 export function interpretMsqScore(score: number): Interpretation {
  // MSQ scoring interpretation (20 questions, each 0-4, total 0-80)
  const percentageScore = Math.round((score / 80) * 100);

  if (score >= 65) {
    return {
      level: "High ",
      description:
        "Your score indicates high job satisfaction. You seem to be content with various aspects of your work environment and responsibilities.",
      color: "text-green-500",
      percentageScore,
    };
  } else if (score >= 45) {
    return {
      level: "Moderate ",
      description:
        "Your score suggests moderate job satisfaction. While generally satisfied, there may be some areas of your work experience that could be improved.",
      color: "text-blue-500",
      percentageScore,
    };
  } else if (score >= 30) {
    return {
      level: "Low ",
      description:
        "Your score indicates low job satisfaction. You may be experiencing dissatisfaction with several aspects of your work environment or responsibilities.",
      color: "text-yellow-500",
      percentageScore,
    };
  } else {
    return {
      level: "Very Low ",
      description:
        "Your score suggests very low job satisfaction. It might be helpful to identify specific areas of concern and consider discussing them with a supervisor or HR representative.",
      color: "text-red-500",
      percentageScore,
    };
  }
}

export function interpretPssScore(score: number): Interpretation {
  // PSS scoring interpretation (0-40 scale)
  if (score >= 27) {
    return {
      level: "High Perceived Stress",
      description:
        "Your score suggests a high level of perceived stress. You may be feeling overwhelmed by the demands in your life. Consider stress management techniques and possibly speaking with a professional.",
      color: "text-red-500",
    };
  } else if (score >= 20) {
    return {
      level: "Moderate-High Perceived Stress",
      description:
        "Your score indicates a moderate to high level of perceived stress. You might benefit from implementing stress reduction strategies in your daily routine.",
      color: "text-yellow-500",
    };
  } else if (score >= 14) {
    return {
      level: "Moderate Perceived Stress",
      description:
        "Your score suggests a moderate level of perceived stress. This is a common experience, but practicing stress management can be beneficial.",
      color: "text-yellow-500",
    };
  } else if (score >= 8) {
    return {
      level: "Low-Moderate Perceived Stress",
      description:
        "Your score indicates a low to moderate level of perceived stress. You're generally managing well but might experience occasional stress.",
      color: "text-blue-500",
    };
  } else {
    return {
      level: "Low Perceived Stress",
      description:
        "Your score suggests a low level of perceived stress. You seem to be handling life's demands effectively.",
      color: "text-green-500",
    };
  }
}
 export function interpretWho5Score(
  score: number
): Interpretation & { rawScore: number; percentageScore: number } {
  console.log("Interpreting WHO-5 score:", score);
  const percentageScore = Math.round((score / 25) * 100); // Convert to percentage (0-100 scale)

  if (score <= 12) {
    return {
      rawScore: score,
      percentageScore,
      level: "Poor Well-Being",
      description:
        "Your score indicates significant distress and poor well-being. This suggests likely clinical depression. We strongly recommend consulting a mental health professional for further evaluation and support.",
      color: "text-red-500",
    };
  } else if (score >= 13 && score <= 17) {
    return {
      rawScore: score,
      percentageScore,
      level: "Mild Well-Being Issues",
      description:
        "Your score suggests some difficulties with well-being. While not severe, you may benefit from self-care strategies or speaking with a healthcare provider about your mental health.",
      color: "text-yellow-500",
    };
  } else if (score >= 18 && score <= 24) {
    return {
      rawScore: score,
      percentageScore,
      level: "Moderate Well-Being",
      description:
        "Your well-being is generally good, though there may be occasional challenges. Consider mindfulness practices or activities that boost your mood to maintain your mental health.",
      color: "text-blue-500",
    };
  } else {
    return {
      rawScore: score,
      percentageScore,
      level: "Excellent Well-Being",
      description:
        "Your score indicates optimal emotional well-being. You're managing life's challenges well. Continue the positive habits that support your mental health.",
      color: "text-green-500",
    };
  }
}

// Helper function to convert API response to our format
export const transformApiDataToSections = (apiData: any): Section[] => {
  return apiData.map((section: any) => {
    const questions: Question[] = section.questions.map((q: any) => {
      const options: QuestionOption[] = [
        { id: `${q.question_id}_1`, text: q.option1, mark: q.mark1 },
        { id: `${q.question_id}_2`, text: q.option2, mark: q.mark2 },
        { id: `${q.question_id}_3`, text: q.option3, mark: q.mark3 },
        { id: `${q.question_id}_4`, text: q.option4, mark: q.mark4 },
      ];

      return {
        id: `q_${q.question_id}`,
        text: q.question,
        options,
        selectedOptionId: null,
      };
    });

    return {
      id: section.section_id,
      title: section.section_name,
      questions,
    };
  });
};

// --- Zustand Store ---
const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set, get) => ({
      userInfo: {
        userId: "",
        name: "",
        email: "",
        companyName: "",
        phone: "",
        employeeId: "",
        companyId: ""
      },

      currentSectionIndex: -1,
      currentQuestionPageIndex: 0,
      questionsPerPage: 3,
      sectionsData: [],
      selectedAssessmentId: null,

      setUserInfo: (info) =>
        set((state) => ({ userInfo: { ...state.userInfo, ...info } })),

    
      // setAssessmentData: (assessmentId: string, sectionsData: Section[]) => {
      //   set({
      //     sectionsData,
      //     currentQuestionPageIndex: 0,
      //     currentSectionIndex: 2, // jump after user form + selection
      //     selectedAssessmentId: assessmentId,
      //   });
      // },
      setSelectedAssessment: (assessmentId) =>
        set({ selectedAssessmentId: assessmentId }),

      // This is the action to call AFTER fetching data from the API
      setAssessmentData: (assessmentId: string, sectionsData: Section[]) => {
        set({
          sectionsData,
          currentQuestionPageIndex: 0,
          currentSectionIndex: 2, // This moves us from 'AssessmentSelection' (index 1) to the first actual assessment section (index 2)
          selectedAssessmentId: assessmentId,
        });
      },
      // fetchAssessmentData: async (assessmentId: string) => {
      //   try {
      //     const response = await fetch(
      //       "http://localhost:3001/api/assessment/getAssessment",
      //       {
      //         method: "POST",
      //         headers: { "Content-Type": "application/json" },
      //         body: JSON.stringify({ assessment_id: assessmentId }),
      //       }
      //     );

      //     if (!response.ok) throw new Error("Failed to fetch assessment data");

      //     const data = await response.json();

      //     if (data.success && data.response) {
      //       const sectionsData = transformApiDataToSections(data.response);

      //       set({
      //         sectionsData,
      //         currentQuestionPageIndex: 0,
      //         currentSectionIndex: 2, // ✅ Jump directly to first section (after Info + UserForm + Selection)
      //         selectedAssessmentId: assessmentId,
      //       });
      //     } else {
      //       throw new Error(data.message || "Failed to fetch assessment data");
      //     }
      //   } catch (error) {
      //     console.error("Error fetching assessment data:", error);
      //     throw error;
      //   }
      // },

      // Interpretation functions
      interpretGad7Score,
      interpretPhq9Score,
      interpretWho5Score,
      interpretMsqScore,
      interpretPssScore,

      initializeAssessment: () => {
        // This function is now deprecated since we fetch from API
        // Keeping it for backward compatibility but it won't do anything
        console.warn(
          "initializeAssessment is deprecated. Use fetchAssessmentData instead."
        );
      },

      updateUserAnswer: (sectionId, questionId, selectedOptionId) => {
        set((state) => ({
          sectionsData: state.sectionsData.map((section) =>
            section.id === sectionId
              ? {
                  ...section,
                  questions: section.questions.map((question) =>
                    question.id === questionId
                      ? { ...question, selectedOptionId: selectedOptionId }
                      : question
                  ),
                }
              : section
          ),
        }));
      },

      goToNextSection: () => {
        set((state) => ({
          currentSectionIndex: state.currentSectionIndex + 1,
          currentQuestionPageIndex: 0,
        }));
      },
      goToPreviousSection: () => {
        set((state) => ({
          currentSectionIndex: Math.max(-1, state.currentSectionIndex - 1),
          currentQuestionPageIndex: 0,
        }));
      },
      goToResults: () =>
        set({ currentSectionIndex: 6, currentQuestionPageIndex: 0 }),
      goToUserForm: () =>
        set({ currentSectionIndex: 0, currentQuestionPageIndex: 0 }),
      goToSelectAssessment: () =>
        set({ currentSectionIndex: 1, currentQuestionPageIndex: 0 }),

      goToNextQuestionPage: () =>
        set((state) => ({
          currentQuestionPageIndex: state.currentQuestionPageIndex + 1,
        })),
      goToPreviousQuestionPage: () =>
        set((state) => ({
          currentQuestionPageIndex: Math.max(
            0,
            state.currentQuestionPageIndex - 1
          ),
        })),

      calculateSectionScore: (sectionId) => {
        const state = get();
        const section = state.sectionsData.find((s) => s.id === sectionId);
        if (!section) return 0;

        return section.questions.reduce((total, question) => {
          const selected = question.options.find(
            (opt) => opt.id === question.selectedOptionId
          );
          return total + (selected ? selected.mark : 0);
        }, 0);
      },

      calculateTotalScore: () => {
        const state = get();
        return state.sectionsData.reduce((total, section) => {
          return total + get().calculateSectionScore(section.id);
        }, 0);
      },
    }),
    {
      name: "corporate-assessment-storage",
      storage: createJSONStorage(() => sessionStorage),
      // Explicitly define what to persist to avoid issues
      partialize: (state) => ({
        userInfo: state.userInfo,
        currentSectionIndex: state.currentSectionIndex,
        currentQuestionPageIndex: state.currentQuestionPageIndex,
        sectionsData: state.sectionsData,
        selectedAssessmentId: state.selectedAssessmentId,
        questionsPerPage: state.questionsPerPage,
      }),
    }
  )
);

export default useAssessmentStore;
