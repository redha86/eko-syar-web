import api, { unwrapApiResponse } from "./axios";

export interface StudentPackageModule {
  module: {
    id: string;
    title: string;
    orderNumber: number;
  };
}

export interface StudentPackage {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | string;
  durationDays: number;
  isActive: boolean;
  modules: StudentPackageModule[];
}

export interface StudentPackageListResponse {
  items: StudentPackage[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const getStudentPackagesRequest = async () => {
  const response = await api.get("/packages", { params: { isActive: true, limit: 100 } });
  return unwrapApiResponse<StudentPackageListResponse>(response);
};

export const getStudentPackageByIdRequest = async (id: string) => {
  const response = await api.get(`/packages/${id}`);
  return unwrapApiResponse<StudentPackage>(response);
};

export const getPackagesRequest = (params?: any) => {
  return api.get("/packages", { params });
};

export const getPackageByIdRequest = (id: string) => {
  return api.get(`/packages/${id}`);
};

export const createPackageRequest = (data: any) => {
  return api.post("/packages", data);
};

export const updatePackageRequest = (id: string, data: any) => {
  return api.put(`/packages/${id}`, data);
};

export const deletePackageRequest = (id: string) => {
  return api.delete(`/packages/${id}`);
};
