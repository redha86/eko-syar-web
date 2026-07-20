import api, { unwrapApiResponse } from "./axios";

export type StudentModuleStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface StudentModuleAttachment {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  filePath: string;
}

export interface StudentModule {
  id: string;
  title: string;
  slug: string;
  description: string;
  video: string | null;
  pdf: string | null;
  duration: number | null;
  orderNumber: number;
  status: StudentModuleStatus;
  attachments: StudentModuleAttachment[];
  quizzes?: Array<{ id: string }>;
}

export interface StudentModuleListResponse {
  items: StudentModule[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const getStudentModulesRequest = async (params?: {
  page?: number;
  limit?: number;
  search?: string;
  status?: StudentModuleStatus;
}) => {
  const response = await api.get("/modules", { params });
  return unwrapApiResponse<StudentModuleListResponse>(response);
};

export const getStudentModuleByIdRequest = async (id: string) => {
  const response = await api.get(`/modules/${id}`);
  return unwrapApiResponse<StudentModule>(response);
};

export const getCategoriesRequest = () => {
  return api.get("/module-categories");
};

export const createCategoryRequest = (data: any) => {
  return api.post("/module-categories", data);
};

export const updateCategoryRequest = (id: string, data: any) => {
  return api.put(`/module-categories/${id}`, data);
};

export const deleteCategoryRequest = (id: string) => {
  return api.delete(`/module-categories/${id}`);
};

export const getModulesRequest = (params?: any) => {
  return api.get("/modules", { params });
};

export const getModuleByIdRequest = (id: string) => {
  return api.get(`/modules/${id}`);
};

export const createModuleRequest = (data: any) => {
  return api.post("/modules", data);
};

export const updateModuleRequest = (id: string, data: any) => {
  return api.put(`/modules/${id}`, data);
};

export const deleteModuleRequest = (id: string) => {
  return api.delete(`/modules/${id}`);
};

export const publishModuleRequest = (id: string) => {
  return api.patch(`/modules/${id}/publish`);
};

export const archiveModuleRequest = (id: string) => {
  return api.patch(`/modules/${id}/archive`);
};

export const uploadModulePdfRequest = (id: string, file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post(`/modules/${id}/upload-pdf`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const uploadModuleThumbnailRequest = (id: string, file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post(`/modules/${id}/upload-thumbnail`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
