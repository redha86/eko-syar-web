import api, { unwrapApiResponse } from "./axios";

export interface StudentCertificate {
  id: string;
  studentId: string;
  moduleId: string;
  certificateNumber: string;
  fileUrl: string;
  generatedAt: string;
  student: {
    id: string;
    nim: string;
    user: {
      id: string;
      name: string;
      email: string;
    };
  };
  module: {
    id: string;
    title: string;
  };
}

export interface StudentCertificateListResponse {
  items: StudentCertificate[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CertificateVerificationResult {
  verificationStatus: "VALID" | "INVALID";
  message?: string;
  studentName?: string;
  moduleTitle?: string;
  packageName?: string;
  completionDate?: string;
  issueDate?: string;
  certificateStatus?: string;
}

export const getStudentCertificatesRequest = async (params?: { page?: number; limit?: number; search?: string }) => {
  const response = await api.get("/certificates", { params });
  return unwrapApiResponse<StudentCertificateListResponse>(response);
};

export const getStudentCertificateByIdRequest = async (id: string) => {
  const response = await api.get(`/certificates/${id}`);
  return unwrapApiResponse<StudentCertificate>(response);
};

export const verifyStudentCertificateRequest = async (certificateNumber: string) => {
  const response = await api.get(`/certificates/verify/${certificateNumber}`);
  return unwrapApiResponse<CertificateVerificationResult>(response);
};

export const downloadStudentCertificateRequest = async (id: string) => {
  const response = await api.get<Blob>(`/certificates/download/${id}`, {
    responseType: "blob",
  });
  return response.data;
};

export const getCertificatesRequest = (params?: any) => {
  return api.get("/certificates", { params });
};

export const getCertificateByIdRequest = (id: string | number) => {
  return api.get(`/certificates/${id}`);
};

export const verifyCertificateRequest = (certificateNumber: string) => {
  return api.get(`/certificates/verify/${certificateNumber}`);
};

export const downloadCertificateRequest = (id: string | number) => {
  return api.get(`/certificates/download/${id}`, {
    responseType: "blob",
  });
};

export const generateCertificateRequest = (data: { studentId: string; moduleId: string }) => {
  return api.post("/certificates/generate", data);
};
