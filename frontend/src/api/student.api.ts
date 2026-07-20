import api from "./axios";

export const getStudentsRequest = (params?: any) => {
  return api.get("/students", { params });
};

export const getStudentByIdRequest = (id: string) => {
  return api.get(`/students/${id}`);
};

export const createStudentRequest = (data: FormData) => {
  return api.post("/students", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateStudentRequest = (id: string, data: FormData) => {
  return api.put(`/students/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const changeStudentPasswordRequest = (id: string, data: any) => {
  return api.patch(`/students/${id}/password`, data);
};

export const deleteStudentRequest = (id: string) => {
  return api.delete(`/students/${id}`);
};

export const exportStudentsRequest = (format: 'xlsx' | 'csv' | 'pdf') => {
  return api.get("/students/export", {
    params: { format },
    responseType: "blob",
  });
};

export const importStudentsRequest = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post("/students/import", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
