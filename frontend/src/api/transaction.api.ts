import api, { unwrapApiResponse } from "./axios";
import type {
  Transaction,
  TransactionListResponse,
  TransactionQueryParams,
} from "@/types/transaction";

export const getTransactions = async (
  params?: TransactionQueryParams
): Promise<TransactionListResponse> => {
  const response = await api.get("/transactions", { params });
  return unwrapApiResponse<TransactionListResponse>(response);
};

export const getTransactionById = async (
  id: string
): Promise<Transaction> => {
  const response = await api.get(`/transactions/${id}`);
  return unwrapApiResponse<Transaction>(response);
};

export const createTransaction = async (data: {
  packageId: string;
}): Promise<Transaction> => {
  const response = await api.post("/transactions", data);
  return unwrapApiResponse<Transaction>(response);
};

export const uploadPaymentProof = async (
  id: string,
  file: File
): Promise<Transaction> => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post(`/transactions/${id}/upload-proof`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrapApiResponse<Transaction>(response);
};

export const approveTransaction = async (
  id: string,
  data?: { notes?: string }
): Promise<Transaction> => {
  const response = await api.patch(`/transactions/${id}/approve`, data || {});
  return unwrapApiResponse<Transaction>(response);
};

export const rejectTransaction = async (
  id: string,
  data?: { notes?: string }
): Promise<Transaction> => {
  const response = await api.patch(`/transactions/${id}/reject`, data || {});
  return unwrapApiResponse<Transaction>(response);
};
