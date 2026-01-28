// src/store/assessmentStore.ts
import { create } from "zustand";
import { gad7Questions, Question } from "@/lib/anxietyQuestions";
import { phq9Questions } from "@/lib/depressionQuestions";
import { who5Questions } from "@/lib/wellBeingQuestions";

// Using a Record is better for storing answers by question ID
type Answers = Record<number, number>;

interface AssessmentState {
  questions: Question[];
  answers: Answers;
  currentPage: number;
  questionsPerPage: number;
  status: "idle" | "in-progress" | "completed";
  from?: "website" | "dashboard";
  startAnxietyAssessment: () => void;
  startDepressionAssessment: () => void;

  startWellBeingAssessment: () => void;
  setAnswer: (questionId: number, answerValue: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  finishAssessment: () => void;
  setFrom: (from: "website" | "dashboard") => void;
  reset: () => void;
}

export const useAssessmentStore = create<AssessmentState>((set) => ({
  questions: [],
  answers: {},
  currentPage: 0,
  questionsPerPage: 3,
  status: "idle",
  from: "website",

  startAnxietyAssessment: () => {
    set({
      questions: gad7Questions,
      answers: {},
      currentPage: 0,
      status: "in-progress",
    });
  },
  startDepressionAssessment: () => {
    set({
      questions: phq9Questions,
      answers: {},
      currentPage: 0,
      status: "in-progress",
    });
  },
  startWellBeingAssessment: () => {
    set({
      questions: who5Questions,
      answers: {},
      currentPage: 0,
      status: "in-progress",
      questionsPerPage: 3, // This test is short, show all on one page
    });
  },
  setAnswer: (questionId, answerValue) => {
    set((state) => ({
      answers: {
        ...state.answers,
        [questionId]: answerValue,
      },
    }));
  },

  nextPage: () => {
    set((state) => ({ currentPage: state.currentPage + 1 }));
  },

  prevPage: () => {
    set((state) => ({ currentPage: state.currentPage - 1 }));
  },

  finishAssessment: () => {
    set({ status: "completed" });
  },
  setFrom: (from: "website" | "dashboard") => {
    set({ from });
  },
  reset: () => {
    set({
      questions: [],
      answers: {},
      currentPage: 0,
      status: "idle",
    });
  },
}));
