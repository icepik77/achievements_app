import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

/* ---------------------------------- */
/* Types */
/* ---------------------------------- */

export type AchievementStatus = "Locked" | "In Progress" | "Unlocked";
export type CategoryStatus = "Locked" | "Unlocked";

export type Category = {
  id: number;
  name: string;
  description: string;
  xp: number;
  status: CategoryStatus;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  categoryId: number;
  status: AchievementStatus;
  xp: number;
  completedAt?: string;
  repeatable?: boolean;
};

export type FilterType = "All" | "Locked" | "Unlocked" | "In Progress";

type AchievementsContextValue = {
  achievements: Achievement[];
  categories: Category[];
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  filteredAchievements: Achievement[];
};

/* ---------------------------------- */
/* Context */
/* ---------------------------------- */

const AchievementsContext =
  createContext<AchievementsContextValue | null>(null);

/* ---------------------------------- */
/* Mock Data */
/* ---------------------------------- */

const INITIAL_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Fitness",
    description: "Physical activity and health achievements",
    xp: 150,
    status: "Unlocked",
  },
  {
    id: 2,
    name: "Habits",
    description: "Daily routines and consistency",
    xp: 30,
    status: "Unlocked",
  },
  {
    id: 3,
    name: "Mindfulness",
    description: "Mental health and self-awareness",
    xp: 0,
    status: "Unlocked",
  },
  {
    id: 4,
    name: "Learning",
    description: "Knowledge, skills and self-development",
    xp: 0,
    status: "Unlocked",
  },
  {
    id: 5,
    name: "Productivity",
    description: "Focus, planning and efficiency",
    xp: 0,
    status: "Unlocked",
  },
  {
    id: 6,
    name: "Social",
    description: "Communication, networking and relationships",
    xp: 0,
    status: "Unlocked",
  },
  {
    id: 7,
    name: "Finance",
    description: "Money management and financial literacy",
    xp: 0,
    status: "Unlocked",
  },
  {
    id: 8,
    name: "Lifestyle",
    description: "Daily life, comfort and personal growth",
    xp: 0,
    status: "Unlocked",
  },
];

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  /* ---------------- FITNESS ---------------- */

  {
    id: "f1",
    title: "First 5km Run",
    description: "Run 5 kilometers without stopping.",
    categoryId: 1,
    status: "Unlocked",
    xp: 100,
    completedAt: "2025-01-02",
  },
  {
    id: "f2",
    title: "10 Push-ups",
    description: "Do 10 push-ups in one set.",
    categoryId: 1,
    status: "Unlocked",
    xp: 50,
  },
  {
    id: "f3",
    title: "50 Push-ups",
    description: "Do 50 push-ups in one workout.",
    categoryId: 1,
    status: "Locked",
    xp: 150,
  },
  {
    id: "f4",
    title: "10km Run",
    description: "Run 10 kilometers.",
    categoryId: 1,
    status: "Locked",
    xp: 250,
  },
  {
    id: "f5",
    title: "7-Day Workout Streak",
    description: "Train 7 days in a row.",
    categoryId: 1,
    status: "In Progress",
    xp: 120,
  },

  /* ---------------- HABITS ---------------- */

  {
    id: "h1",
    title: "Morning Stretch",
    description: "Stretch for 10 minutes in the morning.",
    categoryId: 2,
    status: "Unlocked",
    xp: 30,
    repeatable: true,
  },
  {
    id: "h2",
    title: "Early Bird",
    description: "Wake up before 7am for 5 days.",
    categoryId: 2,
    status: "In Progress",
    xp: 80,
  },
  {
    id: "h3",
    title: "Hydration Hero",
    description: "Drink 2L of water for 7 days.",
    categoryId: 2,
    status: "Locked",
    xp: 100,
  },
  {
    id: "h4",
    title: "No Sugar Day",
    description: "Spend a full day without sugar.",
    categoryId: 2,
    status: "Locked",
    xp: 40,
    repeatable: true,
  },
  {
    id: "h5",
    title: "21-Day Habit Streak",
    description: "Maintain any habit for 21 days.",
    categoryId: 2,
    status: "Locked",
    xp: 300,
  },

  /* ---------------- MINDFULNESS ---------------- */

  {
    id: "m1",
    title: "First Meditation",
    description: "Meditate for 5 minutes.",
    categoryId: 3,
    status: "Unlocked",
    xp: 40,
  },
  {
    id: "m2",
    title: "7-Day Meditation Streak",
    description: "Meditate 7 days in a row.",
    categoryId: 3,
    status: "In Progress",
    xp: 150,
  },
  {
    id: "m3",
    title: "Gratitude Journal",
    description: "Write 10 gratitude entries.",
    categoryId: 3,
    status: "Locked",
    xp: 120,
  },
  {
    id: "m4",
    title: "Mindful Walk",
    description: "Take a 20-minute mindful walk.",
    categoryId: 3,
    status: "Locked",
    xp: 60,
  },

  /* ---------------- LEARNING ---------------- */

  {
    id: "l1",
    title: "First Online Course",
    description: "Finish one full online course.",
    categoryId: 4,
    status: "Unlocked",
    xp: 150,
  },
  {
    id: "l2",
    title: "Bookworm",
    description: "Read 100 pages.",
    categoryId: 4,
    status: "In Progress",
    xp: 80,
  },
  {
    id: "l3",
    title: "Skill Builder",
    description: "Practice a new skill for 10 hours.",
    categoryId: 4,
    status: "Locked",
    xp: 200,
  },
  {
    id: "l4",
    title: "30-Day Learning Streak",
    description: "Study something every day for 30 days.",
    categoryId: 4,
    status: "Locked",
    xp: 400,
  },

  /* ---------------- PRODUCTIVITY ---------------- */

  {
    id: "p1",
    title: "Task Master",
    description: "Complete 10 tasks in one day.",
    categoryId: 5,
    status: "Unlocked",
    xp: 80,
  },
  {
    id: "p2",
    title: "Deep Focus",
    description: "Do 2 hours of deep focused work.",
    categoryId: 5,
    status: "In Progress",
    xp: 120,
  },
  {
    id: "p3",
    title: "Inbox Zero",
    description: "Clear your email inbox completely.",
    categoryId: 5,
    status: "Locked",
    xp: 70,
  },
  {
    id: "p4",
    title: "Weekly Planning",
    description: "Plan your week 4 times.",
    categoryId: 5,
    status: "Locked",
    xp: 150,
  },

  /* ---------------- SOCIAL ---------------- */

  {
    id: "s1",
    title: "First Connection",
    description: "Meet a new person.",
    categoryId: 6,
    status: "Unlocked",
    xp: 50,
  },
  {
    id: "s2",
    title: "Networking Pro",
    description: "Attend 3 networking events.",
    categoryId: 6,
    status: "In Progress",
    xp: 150,
  },
  {
    id: "s3",
    title: "Social Butterfly",
    description: "Talk to 50 new people.",
    categoryId: 6,
    status: "Locked",
    xp: 300,
  },

  /* ---------------- FINANCE ---------------- */

  {
    id: "fi1",
    title: "First Budget",
    description: "Create your first monthly budget.",
    categoryId: 7,
    status: "Unlocked",
    xp: 120,
  },
  {
    id: "fi2",
    title: "Emergency Fund",
    description: "Save €500.",
    categoryId: 7,
    status: "In Progress",
    xp: 250,
  },
  {
    id: "fi3",
    title: "No-Spend Day",
    description: "Spend nothing for 24 hours.",
    categoryId: 7,
    status: "Locked",
    xp: 60,
    repeatable: true,
  },
  {
    id: "fi4",
    title: "Investment Starter",
    description: "Make your first investment.",
    categoryId: 7,
    status: "Locked",
    xp: 200,
  },

  /* ---------------- LIFESTYLE ---------------- */

  {
    id: "ls1",
    title: "Declutter",
    description: "Clean and organize one room.",
    categoryId: 8,
    status: "Unlocked",
    xp: 70,
  },
  {
    id: "ls2",
    title: "Digital Detox",
    description: "Spend a full day without social media.",
    categoryId: 8,
    status: "In Progress",
    xp: 120,
  },
  {
    id: "ls3",
    title: "Healthy Sleep",
    description: "Sleep 8 hours for 7 days.",
    categoryId: 8,
    status: "Locked",
    xp: 200,
  },
  {
    id: "ls4",
    title: "Life Upgrade",
    description: "Complete 10 lifestyle improvements.",
    categoryId: 8,
    status: "Locked",
    xp: 350,
  },
];

/* ---------------------------------- */
/* Provider */
/* ---------------------------------- */

export function AchievementsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [achievements] =
    useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [categories] =
    useState<Category[]>(INITIAL_CATEGORIES);
  const [filter, setFilter] =
    useState<FilterType>("All");

  const filteredAchievements = useMemo(() => {
    if (filter === "All") return achievements;
    return achievements.filter((a) => a.status === filter);
  }, [achievements, filter]);

  return (
    <AchievementsContext.Provider
      value={{
        achievements,
        categories,
        filter,
        setFilter,
        filteredAchievements,
      }}
    >
      {children}
    </AchievementsContext.Provider>
  );
}

/* ---------------------------------- */
/* Hook */
/* ---------------------------------- */

export function useAchievements() {
  const context = useContext(AchievementsContext);

  if (!context) {
    throw new Error(
      "useAchievements must be used inside AchievementsProvider"
    );
  }

  return context;
}
