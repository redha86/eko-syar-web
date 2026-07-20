import api, { unwrapApiResponse } from "./axios";

export interface StudentNotification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export interface StudentNotificationListResponse {
  items: StudentNotification[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface StudentNotificationQuery {
  page?: number;
  limit?: number;
  search?: string;
  isRead?: boolean;
}

export const getStudentNotificationsRequest = async (params?: StudentNotificationQuery) => {
  const response = await api.get("/notifications", { params });
  return unwrapApiResponse<StudentNotificationListResponse>(response);
};

export const getStudentUnreadNotificationCountRequest = async () => {
  const response = await api.get("/notifications/unread-count");
  return unwrapApiResponse<{ unreadCount: number }>(response);
};

export const markStudentNotificationAsReadRequest = async (id: string) => {
  const response = await api.patch(`/notifications/${id}/read`);
  return unwrapApiResponse<{ message: string }>(response);
};

export const markAllStudentNotificationsAsReadRequest = async () => {
  const response = await api.patch("/notifications/read-all");
  return unwrapApiResponse<{ message: string }>(response);
};

export const deleteStudentNotificationRequest = async (id: string) => {
  const response = await api.delete(`/notifications/${id}`);
  return unwrapApiResponse<{ message: string }>(response);
};

export const getNotificationsRequest = (params?: Record<string, unknown>) => {
  return api.get("/notifications", { params });
};

export const getNotificationByIdRequest = (id: string) => {
  return api.get(`/notifications/${id}`);
};

export const getUnreadNotificationCountRequest = () => {
  return api.get("/notifications/unread-count");
};

export const markNotificationAsReadRequest = (id: string) => {
  return api.patch(`/notifications/${id}/read`);
};

export const markAllNotificationsAsReadRequest = () => {
  return api.patch("/notifications/read-all");
};

export const deleteNotificationRequest = (id: string) => {
  return api.delete(`/notifications/${id}`);
};