
import { create } from "zustand"; // Import StateCreator for typing the store
import { persist, createJSONStorage } from "zustand/middleware"; // Import persist and createJSONStorage

interface UserInfo {
  userId:string;
  name: string;
  email: string;
  companyName: string;
  phone: string;
  employeeId: string;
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
  color: string; // Add a color for visual feedback
  percentageScore?: number; // Optional for scores that can be converted to percentage
}

interface AssessmentState {
  userInfo: UserInfo;
  currentSectionIndex: number; // -1: Info Page, 0: Form, 1-4: Sections, 5: Results
  currentQuestionPageIndex: number;
  questionsPerPage: number;
  sectionsData: Section[];

  setUserInfo: (info: Partial<UserInfo>) => void;
  initializeAssessment: () => void;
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
  goToUserForm: () => void; // New action to go from InfoPage to UserForm
  goToSelectAssessment: () => void; // New action to go from InfoPage to SelectAssessment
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
function interpretGad7Score(score: number): Interpretation {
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

function interpretPhq9Score(score: number): Interpretation {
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
      color: "text-orange-500",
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

function interpretWho5Score(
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
  }  else {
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

function interpretMsqScore(score: number): Interpretation {
  // MSQ scoring interpretation (20 questions, each 0-4, total 0-80)
  const percentageScore = Math.round((score / 80) * 100);

  if (score >= 65) {
    return {
      level: "High Job Satisfaction",
      description:
        "Your score indicates high job satisfaction. You seem to be content with various aspects of your work environment and responsibilities.",
      color: "text-green-500",
      percentageScore,
    };
  } else if (score >= 45) {
    return {
      level: "Moderate Job Satisfaction",
      description:
        "Your score suggests moderate job satisfaction. While generally satisfied, there may be some areas of your work experience that could be improved.",
      color: "text-blue-500",
      percentageScore,
    };
  } else if (score >= 30) {
    return {
      level: "Low Job Satisfaction",
      description:
        "Your score indicates low job satisfaction. You may be experiencing dissatisfaction with several aspects of your work environment or responsibilities.",
      color: "text-yellow-500",
      percentageScore,
    };
  } else {
    return {
      level: "Very Low Job Satisfaction",
      description:
        "Your score suggests very low job satisfaction. It might be helpful to identify specific areas of concern and consider discussing them with a supervisor or HR representative.",
      color: "text-red-500",
      percentageScore,
    };
  }
}

function interpretPssScore(score: number): Interpretation {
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
      color: "text-orange-500",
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

// --- Zustand Store (store/assessmentStore.ts) ---
const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set, get) => ({
      userInfo: {
        userId:"",
        name: "",
        email: "",
        companyName: "",
        phone: "",
        employeeId: "",
      },
      setUserInfo: (info) =>
        set((state) => ({ userInfo: { ...state.userInfo, ...info } })),

      currentSectionIndex: -1, // Start at -1 for the Info Page
      currentQuestionPageIndex: 0,
      questionsPerPage: 3,

      sectionsData: [],

      // Interpretation functions
      interpretGad7Score,
      interpretPhq9Score,
      interpretWho5Score,
      interpretMsqScore,
      interpretPssScore,

      initializeAssessment: () => {
        const gad7Questions: Question[] = [
          {
            id: "gad7_1",
            text: "Feeling nervous, anxious, or on edge",
            options: [
              { id: "na_gad7_1", text: "Not at all", mark: 0 },
              { id: "sd_gad7_1", text: "Several days", mark: 1 },
              { id: "mh_gad7_1", text: "More than half the days", mark: 2 },
              { id: "ne_gad7_1", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "gad7_2",
            text: "Not being able to stop or control worrying",
            options: [
              { id: "na_gad7_2", text: "Not at all", mark: 0 },
              { id: "sd_gad7_2", text: "Several days", mark: 1 },
              { id: "mh_gad7_2", text: "More than half the days", mark: 2 },
              { id: "ne_gad7_2", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "gad7_3",
            text: "Worrying too much about different things",
            options: [
              { id: "na_gad7_3", text: "Not at all", mark: 0 },
              { id: "sd_gad7_3", text: "Several days", mark: 1 },
              { id: "mh_gad7_3", text: "More than half the days", mark: 2 },
              { id: "ne_gad7_3", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "gad7_4",
            text: "Trouble relaxing",
            options: [
              { id: "na_gad7_4", text: "Not at all", mark: 0 },
              { id: "sd_gad7_4", text: "Several days", mark: 1 },
              { id: "mh_gad7_4", text: "More than half the days", mark: 2 },
              { id: "ne_gad7_4", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "gad7_5",
            text: "Being so restless that it is hard to sit still",
            options: [
              { id: "na_gad7_5", text: "Not at all", mark: 0 },
              { id: "sd_gad7_5", text: "Several days", mark: 1 },
              { id: "mh_gad7_5", text: "More than half the days", mark: 2 },
              { id: "ne_gad7_5", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "gad7_6",
            text: "Becoming easily annoyed or irritated",
            options: [
              { id: "na_gad7_6", text: "Not at all", mark: 0 },
              { id: "sd_gad7_6", text: "Several days", mark: 1 },
              { id: "mh_gad7_6", text: "More than half the days", mark: 2 },
              { id: "ne_gad7_6", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "gad7_7",
            text: "Feeling afraid as if something awful might happen",
            options: [
              { id: "na_gad7_7", text: "Not at all", mark: 0 },
              { id: "sd_gad7_7", text: "Several days", mark: 1 },
              { id: "mh_gad7_7", text: "More than half the days", mark: 2 },
              { id: "ne_gad7_7", text: "Nearly every day", mark: 3 },
            ],
          },
        ].map((q) => ({ ...q, selectedOptionId: null }));

        const phq9Questions: Question[] = [
          {
            id: "phq9_1",
            text: "Little interest or pleasure in doing things",
            options: [
              { id: "na_phq9_1", text: "Not at all", mark: 0 },
              { id: "sd_phq9_1", text: "Several days", mark: 1 },
              { id: "mh_phq9_1", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_1", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_2",
            text: "Feeling down, depressed, or hopeless",
            options: [
              { id: "na_phq9_2", text: "Not at all", mark: 0 },
              { id: "sd_phq9_2", text: "Several days", mark: 1 },
              { id: "mh_phq9_2", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_2", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_3",
            text: "Trouble falling or staying asleep, or sleeping too much",
            options: [
              { id: "na_phq9_3", text: "Not at all", mark: 0 },
              { id: "sd_phq9_3", text: "Several days", mark: 1 },
              { id: "mh_phq9_3", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_3", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_4",
            text: "Feeling tired or having little energy",
            options: [
              { id: "na_phq9_4", text: "Not at all", mark: 0 },
              { id: "sd_phq9_4", text: "Several days", mark: 1 },
              { id: "mh_phq9_4", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_4", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_5",
            text: "Poor appetite or overeating",
            options: [
              { id: "na_phq9_5", text: "Not at all", mark: 0 },
              { id: "sd_phq9_5", text: "Several days", mark: 1 },
              { id: "mh_phq9_5", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_5", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_6",
            text: "Feeling bad about yourself, or that you are a failure or have let yourself or your family down",
            options: [
              { id: "na_phq9_6", text: "Not at all", mark: 0 },
              { id: "sd_phq9_6", text: "Several days", mark: 1 },
              { id: "mh_phq9_6", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_6", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_7",
            text: "Trouble concentrating on things, such as reading the newspaper or watching television",
            options: [
              { id: "na_phq9_7", text: "Not at all", mark: 0 },
              { id: "sd_phq9_7", text: "Several days", mark: 1 },
              { id: "mh_phq9_7", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_7", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_8",
            text: "Moving or speaking so slowly that other people could have noticed? Or the opposite being so fidgety or restless that you have been moving around a lot more than usual",
            options: [
              { id: "na_phq9_8", text: "Not at all", mark: 0 },
              { id: "sd_phq9_8", text: "Several days", mark: 1 },
              { id: "mh_phq9_8", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_8", text: "Nearly every day", mark: 3 },
            ],
          },
          {
            id: "phq9_9",
            text: "Thoughts that you would be better off dead or of hurting yourself in some way",
            options: [
              { id: "na_phq9_9", text: "Not at all", mark: 0 },
              { id: "sd_phq9_9", text: "Several days", mark: 1 },
              { id: "mh_phq9_9", text: "More than half the days", mark: 2 },
              { id: "ne_phq9_9", text: "Nearly every day", mark: 3 },
            ],
          },
        ].map((q) => ({ ...q, selectedOptionId: null }));

        const msqQuestions: Question[] = [
          { id: "msq_1", text: "Being able to keep busy all the time" },
          { id: "msq_2", text: "The chance to work alone on the job" },
          {
            id: "msq_3",
            text: "The chance to do different things from time to time",
          },
          { id: "msq_4", text: 'The chance to be "somebody" in the community' },
          { id: "msq_5", text: "The way my boss handles his/her workers" },
          {
            id: "msq_6",
            text: "The competence of my supervisor in making decisions",
          },
          {
            id: "msq_7",
            text: "Being able to do things that don't go against my conscience",
          },
          {
            id: "msq_8",
            text: "The way my job provides for steady employment",
          },
          { id: "msq_9", text: "The chance to do things for other people" },
          { id: "msq_10", text: "The chance to tell people what to do" },
          {
            id: "msq_11",
            text: "The chance to do something that makes use of my abilities",
          },
          {
            id: "msq_12",
            text: "The way company policies are put into practice",
          },
          { id: "msq_13", text: "My pay and the amount of work I do" },
          { id: "msq_14", text: "The chances for advancement on this job" },
          { id: "msq_15", text: "The freedom to use my own judgment" },
          {
            id: "msq_16",
            text: "The chance to try my own methods of doing the job",
          },
          { id: "msq_17", text: "The working conditions" },
          {
            id: "msq_18",
            text: "The way my co-workers get along with each other",
          },
          { id: "msq_19", text: "The praise I get for doing a good job" },
          {
            id: "msq_20",
            text: "The feeling of accomplishment I get from the job",
          },
        ].map((q) => ({
          ...q,
          options: [
            { id: `${q.id}_vs`, text: "Very Satisfied", mark: 4 },
            { id: `${q.id}_s`, text: "Satisfied", mark: 3 },
            { id: `${q.id}_n`, text: "Neither Satisfied nor Dissatisfied", mark: 2 },
            { id: `${q.id}_ds`, text: "Dissatisfied", mark: 1 },
            { id: `${q.id}_vds`, text: "Very Dissatisfied", mark: 0 },
          ],
          selectedOptionId: null,
        }));

        const pssQuestions: Question[] = [
          {
            id: "pss_1",
            text: "In the last month, how often have you been upset because of something that happened unexpectedly?",
            options: [
              { id: "pss_1_0", text: "Never", mark: 0 },
              { id: "pss_1_1", text: "Almost Never", mark: 1 },
              { id: "pss_1_2", text: "Sometimes", mark: 2 },
              { id: "pss_1_3", text: "Fairly Often", mark: 3 },
              { id: "pss_1_4", text: "Very Often", mark: 4 },
            ],
          },
          {
            id: "pss_2",
            text: "In the last month, how often have you felt that you were unable to control the important things in your life?",
            options: [
              { id: "pss_2_0", text: "Never", mark: 0 },
              { id: "pss_2_1", text: "Almost Never", mark: 1 },
              { id: "pss_2_2", text: "Sometimes", mark: 2 },
              { id: "pss_2_3", text: "Fairly Often", mark: 3 },
              { id: "pss_2_4", text: "Very Often", mark: 4 },
            ],
          },
          {
            id: "pss_3",
            text: "In the last month, how often have you felt nervous and stressed?",
            options: [
              { id: "pss_3_0", text: "Never", mark: 0 },
              { id: "pss_3_1", text: "Almost Never", mark: 1 },
              { id: "pss_3_2", text: "Sometimes", mark: 2 },
              { id: "pss_3_3", text: "Fairly Often", mark: 3 },
              { id: "pss_3_4", text: "Very Often", mark: 4 },
            ],
          },
          {
            id: "pss_4",
            text: "In the last month, how often have you felt confident about your ability to handle your personal problems?",
            options: [
              { id: "pss_4_0", text: "Never", mark: 4 },
              { id: "pss_4_1", text: "Almost Never", mark: 3 },
              { id: "pss_4_2", text: "Sometimes", mark: 2 },
              { id: "pss_4_3", text: "Fairly Often", mark: 1 },
              { id: "pss_4_4", text: "Very Often", mark: 0 },
            ],
          }, // Reversed score
          {
            id: "pss_5",
            text: "In the last month, how often have you felt that things were going your way?",
            options: [
              { id: "pss_5_0", text: "Never", mark: 4 },
              { id: "pss_5_1", text: "Almost Never", mark: 3 },
              { id: "pss_5_2", text: "Sometimes", mark: 2 },
              { id: "pss_5_3", text: "Fairly Often", mark: 1 },
              { id: "pss_5_4", text: "Very Often", mark: 0 },
            ],
          }, // Reversed score
          {
            id: "pss_6",
            text: "In the last month, how often have you found that you could not cope with all the things that you had to do?",
            options: [
              { id: "pss_6_0", text: "Never", mark: 0 },
              { id: "pss_6_1", text: "Almost Never", mark: 1 },
              { id: "pss_6_2", text: "Sometimes", mark: 2 },
              { id: "pss_6_3", text: "Fairly Often", mark: 3 },
              { id: "pss_6_4", text: "Very Often", mark: 4 },
            ],
          },
          {
            id: "pss_7",
            text: "In the last month, how often have you been able to control irritations in your life?",
            options: [
              { id: "pss_7_0", text: "Never", mark: 4 },
              { id: "pss_7_1", text: "Almost Never", mark: 3 },
              { id: "pss_7_2", text: "Sometimes", mark: 2 },
              { id: "pss_7_3", text: "Fairly Often", mark: 1 },
              { id: "pss_7_4", text: "Very Often", mark: 0 },
            ],
          }, // Reversed score
          {
            id: "pss_8",
            text: "In the last month, how often have you felt that you were on top of things?",
            options: [
              { id: "pss_8_0", text: "Never", mark: 4 },
              { id: "pss_8_1", text: "Almost Never", mark: 3 },
              { id: "pss_8_2", text: "Sometimes", mark: 2 },
              { id: "pss_8_3", text: "Fairly Often", mark: 1 },
              { id: "pss_8_4", text: "Very Often", mark: 0 },
            ],
          }, // Reversed score
          {
            id: "pss_9",
            text: "In the last month, how often have you been angered because of things that happened that were outside of your control?",
            options: [
              { id: "pss_9_0", text: "Never", mark: 0 },
              { id: "pss_9_1", text: "Almost Never", mark: 1 },
              { id: "pss_9_2", text: "Sometimes", mark: 2 },
              { id: "pss_9_3", text: "Fairly Often", mark: 3 },
              { id: "pss_9_4", text: "Very Often", mark: 4 },
            ],
          },
          {
            id: "pss_10",
            text: "In the last month, how often have you felt difficulties were piling up so high that you could not overcome them?",
            options: [
              { id: "pss_10_0", text: "Never", mark: 0 },
              { id: "pss_10_1", text: "Almost Never", mark: 1 },
              { id: "pss_10_2", text: "Sometimes", mark: 2 },
              { id: "pss_10_3", text: "Fairly Often", mark: 3 },
              { id: "pss_10_4", text: "Very Often", mark: 4 },
            ],
          },
        ].map((q) => ({ ...q, selectedOptionId: null }));

        const initialSections: Section[] = [
          {
            id: 1,
            title: "Section 1: Generalized Anxiety Disorder Screener (GAD-7)",
            questions: gad7Questions,
          },
          {
            id: 2,
            title: "Section 2: Patient Health Questionnaire-9 (PHQ-9)",
            questions: phq9Questions,
          },
          {
            id: 3,
            title: "Section 3: Employee  Satisfaction Questionnaire (MSQ)",
            questions: msqQuestions,
          },
          {
            id: 4,
            title: "Section 4: Perceived Stress Scale (PSS)",
            questions: pssQuestions,
          },
        ];
        set({ sectionsData: initialSections, currentQuestionPageIndex: 0 });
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
          currentQuestionPageIndex: 0, // Reset question page index when moving to a new section
        }));
      },
      goToPreviousSection: () => {
        set((state) => ({
          currentSectionIndex: Math.max(-1, state.currentSectionIndex - 1), // Allow going back to Info Page
          currentQuestionPageIndex: 0, // Reset question page index when moving to a new section
        }));
      },
      goToResults: () =>
        set({ currentSectionIndex: 6, currentQuestionPageIndex: 0 }),
      goToUserForm: () =>
        set({ currentSectionIndex: 0, currentQuestionPageIndex: 0 }),
      goToSelectAssessment: () =>
        set({ currentSectionIndex: 1, currentQuestionPageIndex: 0 }),

      // New pagination actions for questions within a section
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
      name: "corporate-assessment-storage", // unique name for your storage key
      storage: createJSONStorage(() => sessionStorage), // use localStorage
      // You can also specify which parts of the state to persist/omit
      // partialize: (state) => ({
      //   userInfo: state.userInfo,
      //   currentSectionIndex: state.currentSectionIndex,
      //   currentQuestionPageIndex: state.currentQuestionPageIndex,
      //   sectionsData: state.sectionsData,
      // }),
    }
  )
);
export default useAssessmentStore;
