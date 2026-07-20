import api, { unwrapApiResponse } from "./axios";

export interface StudentActivityLog {
  id: string;
  action: string;
  entity: string;
  entityId: string | null;
  createdAt: string;
}

export interface StudentActivityListResponse {
  items: StudentActivityLog[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const getStudentActivitiesRequest = async (params?: { page?: number; limit?: number }) => {
  const response = await api.get("/activity-logs", { params });
  return unwrapApiResponse<StudentActivityListResponse>(response);
};