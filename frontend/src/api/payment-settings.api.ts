import api, { unwrapApiResponse } from "./axios";

export interface PaymentSetting {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  qrisImage: string | null;
  updatedAt: string;
}

export interface UpdatePaymentSettingPayload {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export const getPaymentSettingsRequest = async () => {
  const response = await api.get("/payment-settings");
  return unwrapApiResponse<PaymentSetting | null>(response);
};

export const updatePaymentSettingsRequest = async (payload: UpdatePaymentSettingPayload) => {
  const response = await api.put("/payment-settings", payload);
  return unwrapApiResponse<PaymentSetting>(response);
};

export const uploadQrisPaymentSettingsRequest = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post("/payment-settings/upload-qris", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrapApiResponse<PaymentSetting>(response);
};
