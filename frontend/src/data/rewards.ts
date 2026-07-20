export interface Reward {
  id: number;
  title: string;
  description: string;
  icon: string;
  progress: number;
}

export const rewards: Reward[] = [
  {
    id: 1,
    title: "Quiz Master",
    description: "Selesaikan 20 Quiz",
    icon: "🏆",
    progress: 100,
  },
  {
    id: 2,
    title: "Fast Learner",
    description: "Selesaikan 30 Materi",
    icon: "📚",
    progress: 75,
  },
  {
    id: 3,
    title: "Perfect Score",
    description: "Nilai 100 sebanyak 10 kali",
    icon: "⭐",
    progress: 60,
  },
  {
    id: 4,
    title: "Streak 30 Hari",
    description: "Belajar selama 30 hari berturut-turut",
    icon: "🔥",
    progress: 30,
  },
];