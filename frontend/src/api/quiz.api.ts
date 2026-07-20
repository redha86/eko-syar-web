import api, { unwrapApiResponse } from "./axios";
import type { AxiosError } from "axios";

export type StudentQuizStatus = "DRAFT" | "PUBLISHED" | "CLOSED";
export type StudentQuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE";

export interface StudentQuizOption {
  id: string;
  optionLabel: string;
  optionText: string;
  isCorrect: boolean;
}

export interface StudentQuizQuestion {
  id: string;
  question: string;
  type: StudentQuestionType;
  explanation: string | null;
  orderNumber: number;
  score: number;
  options: StudentQuizOption[];
}

export interface StudentQuiz {
  id: string;
  moduleId: string;
  title: string;
  description: string | null;
  duration: number;
  passingScore: number;
  maxAttempt: number;
  status: StudentQuizStatus;
  questions: StudentQuizQuestion[];
}

export interface StudentQuizAttempt {
  id: string;
  quizId: string;
  startedAt: string;
  finishedAt: string | null;
  score: number | null;
  passed: boolean | null;
}

export interface StudentQuizHistoryItem {
  id: string;
  quizId: string;
  startedAt: string;
  finishedAt: string | null;
  score: number | null;
  passed: boolean | null;
  quiz: {
    id: string;
    title: string;
    moduleId: string;
    passingScore: number;
    module: {
      id: string;
      title: string;
    };
  };
}

export interface StudentQuizResult extends StudentQuizAttempt {
  quiz: StudentQuiz & {
    module: {
      id: string;
      title: string;
    };
  };
  answers: Array<{
    id: string;
    questionId: string;
    selectedOptionId: string | null;
    essayAnswer: string | null;
    isCorrect: boolean | null;
    score: number | null;
    question: StudentQuizQuestion;
  }>;
}

export interface StudentQuizListResponse {
  items: StudentQuiz[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface SubmitStudentQuizPayload {
  attemptId: string;
  answers: Array<{
    questionId: string;
    selectedOptionId?: string;
    essayAnswer?: string;
  }>;
}

const parseQuizErrorMessage = (error: unknown, fallback: string) => {
  const requestError = error as AxiosError<{ message?: string | string[] }>;
  const payloadMessage = requestError.response?.data?.message;
  if (Array.isArray(payloadMessage) && payloadMessage.length > 0) {
    return payloadMessage[0];
  }
  if (typeof payloadMessage === "string" && payloadMessage.trim().length > 0) {
    return payloadMessage;
  }
  if (requestError.response?.status === 400) {
    return "Anda sudah mencapai batas maksimal pengerjaan kuis.";
  }
  return fallback;
};

export const getStudentQuizzesRequest = async (params: {
  moduleId: string;
  status: "PUBLISHED";
  page?: number;
  limit?: number;
}) => {
  try {
    const response = await api.get("/quizzes", { params });
    return unwrapApiResponse<StudentQuizListResponse>(response);
  } catch (error) {
    throw new Error(parseQuizErrorMessage(error, "Daftar kuis tidak dapat dimuat."));
  }
};

export const getStudentQuizByIdRequest = async (id: string) => {
  try {
    const response = await api.get(`/quizzes/${id}`);
    return unwrapApiResponse<StudentQuiz>(response);
  } catch (error) {
    throw new Error(parseQuizErrorMessage(error, "Detail kuis tidak dapat dimuat."));
  }
};

export const startStudentQuizRequest = async (quizId: string) => {
  try {
    const response = await api.post("/student-quizzes/start", { quizId });
    return unwrapApiResponse<StudentQuizAttempt>(response);
  } catch (error) {
    throw new Error(parseQuizErrorMessage(error, "Kuis tidak dapat dimulai."));
  }
};

export const submitStudentQuizRequest = async (payload: SubmitStudentQuizPayload) => {
  try {
    const response = await api.post("/student-quizzes/submit", payload);
    return unwrapApiResponse<StudentQuizAttempt>(response);
  } catch (error) {
    throw new Error(parseQuizErrorMessage(error, "Jawaban tidak dapat dikirim."));
  }
};

export const getStudentQuizResultRequest = async (attemptId: string) => {
  try {
    const response = await api.get(`/student-quizzes/result/${attemptId}`);
    return unwrapApiResponse<StudentQuizResult>(response);
  } catch (error) {
    throw new Error(parseQuizErrorMessage(error, "Hasil kuis tidak dapat dimuat."));
  }
};

export const getStudentQuizHistoryRequest = async () => {
  try {
    const response = await api.get("/student-quizzes/history");
    return unwrapApiResponse<StudentQuizHistoryItem[]>(response);
  } catch (error) {
    throw new Error(parseQuizErrorMessage(error, "Riwayat kuis tidak dapat dimuat."));
  }
};

export const getQuizzesRequest = (params?: any) => {
  return api.get("/quizzes", { params });
};

export const getQuizByIdRequest = (id: string) => {
  return api.get(`/quizzes/${id}`);
};

export const createQuizRequest = (data: any) => {
  return api.post("/quizzes", data);
};

export const updateQuizRequest = (id: string, data: any) => {
  return api.put(`/quizzes/${id}`, data);
};

export const deleteQuizRequest = (id: string) => {
  return api.delete(`/quizzes/${id}`);
};

export const publishQuizRequest = (id: string) => {
  return api.patch(`/quizzes/${id}/publish`);
};

export const closeQuizRequest = (id: string) => {
  return api.patch(`/quizzes/${id}/close`);
};

export const createQuestionRequest = (data: any) => {
  return api.post("/questions", data);
};

export const updateQuestionRequest = (id: string, data: any) => {
  return api.put(`/questions/${id}`, data);
};

export const deleteQuestionRequest = (id: string) => {
  return api.delete(`/questions/${id}`);
};

export const startQuizRequest = (data: { quizId: string }) => {
  return startStudentQuizRequest(data.quizId);
};

export const submitQuizRequest = (data: SubmitStudentQuizPayload) => {
  return submitStudentQuizRequest(data);
};

export const getQuizHistoryRequest = () => {
  return getStudentQuizHistoryRequest();
};

export const getQuizResultRequest = (id: string) => {
  return getStudentQuizResultRequest(id);
};
