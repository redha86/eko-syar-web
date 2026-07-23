import api, { unwrapApiResponse } from "./axios";

export interface LeaderboardItem {
  rank: number;
  id: string;
  name: string;
  email: string;
  packageName: string;
  completedQuizzes: number;
  completedModules: number;
  totalModules: number;
  certificates: number;
  points: number;
}

export interface LeaderboardResponse {
  success: boolean;
  items: LeaderboardItem[];
}

export const getLeaderboardRequest = async () => {
  const response = await api.get("/leaderboard");
  return unwrapApiResponse<LeaderboardResponse>(response);
};