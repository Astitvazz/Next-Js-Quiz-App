import { create } from "zustand"

const useQuizStore = create((set) => ({
  difficulty: "Easy",
  questions: [],
  currentQuestionIndex: 0,
  answerList: [],
  score: 0,

  // actions (setters)
  setDifficulty: (difficulty) => set({ difficulty }),
  setQuestions: (questions) => set({ questions }),
  setCurrentQuestionIndex: (index) => set({ currentQuestionIndex: index }),
  setAnswerList: (list) => set({ answerList: list }),
  setScore: (score) => set({ score }),
}))

export default useQuizStore