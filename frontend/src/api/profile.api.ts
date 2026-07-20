import api, { unwrapApiResponse } from "./axios";

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  studentProfile?: {
    id: string;
    nim: string;
    semester: number;
    packageId?: string | null;
  };
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
  phone?: string;
}

export interface ChangeProfilePasswordPayload {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const getStudentProfileRequest = async () => {
  const response = await api.get("/profile");
  return unwrapApiResponse<StudentProfile>(response);
};

export const updateStudentProfileRequest = async (data: UpdateProfilePayload) => {
  const response = await api.put("/profile", data);
  return unwrapApiResponse<StudentProfile>(response);
};

export const changeStudentProfilePasswordRequest = async (data: ChangeProfilePasswordPayload) => {
  const response = await api.patch("/profile/password", data);
  return unwrapApiResponse<{ message: string }>(response);
};

export const updateStudentAvatarRequest = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.patch("/profile/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrapApiResponse<StudentProfile>(response);
};

export const getProfileRequest = () => {
  return api.get("/profile");
};

export const updateProfileRequest = (data: any) => {
  return api.put("/profile", data);
};

export const changePasswordRequest = (data: any) => {
  return api.patch("/profile/password", data);
};

export const updateAvatarRequest = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.patch("/profile/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
