export type PaymentStatus = "PENDING" | "APPROVED" | "REJECTED" | "REFUNDED";

export interface TransactionStudentUser {
  id: string;
  name: string;
  email: string;
}

export interface TransactionStudent {
  id: string;
  userId: string;
  user: TransactionStudentUser;
}

export interface TransactionPackage {
  id: string;
  name: string;
  price: number;
  description?: string;
  period?: string;
}

export interface Transaction {
  id: string;
  studentId: string;
  packageId: string;
  invoiceNumber: string;
  amount: number;
  paymentProof: string | null;
  status: PaymentStatus;
  notes: string | null;
  paidAt: string | null;
  approvedAt: string | null;
  rejectedAt: string | null;
  createdAt: string;
  updatedAt: string;
  student?: TransactionStudent;
  package?: TransactionPackage;
}

export interface TransactionMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TransactionListResponse {
  items: Transaction[];
  meta: TransactionMeta;
}

export interface TransactionQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: PaymentStatus;
  sort?: string;
  order?: "asc" | "desc";
}
