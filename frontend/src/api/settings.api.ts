import api, { unwrapApiResponse } from "./axios";

export interface SystemSetting {
  settingKey: string;
  settingValue: string;
}

export interface UpdateSettingsPayload {
  appName: string;
  appVersion: string;
}

export const getSettingsRequest = async (): Promise<SystemSetting[]> => {
  const response = await api.get("/settings");
  return unwrapApiResponse<SystemSetting[]>(response);
};

export const updateSettingsRequest = async (data: UpdateSettingsPayload): Promise<SystemSetting[]> => {
  const response = await api.put("/settings", data);
  return unwrapApiResponse<SystemSetting[]>(response);
};
