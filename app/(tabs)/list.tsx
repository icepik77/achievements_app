import { ListCard } from "@/components/ui/ListCard";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAchievements } from "../context/AchievementsContext";

/* ---------------------------------- */
/* Types */
/* ---------------------------------- */

type SortType = "alphabet" | "progress" | "xp";

/* ---------------------------------- */
/* Screen */
/* ---------------------------------- */

export default function AchievementsScreen() {
  const { achievements, categories } = useAchievements();
  const [sort, setSort] = useState<SortType>("progress");
  const router = useRouter();

  const collections = useMemo(() => {
    return categories.map((category) => {
      const categoryAchievements = achievements.filter(
        (a) => a.categoryId === category.id
      );

      const completed = categoryAchievements.filter(
        (a) => a.status === "Unlocked"
      ).length;

      return {
        ...category,
        total: categoryAchievements.length,
        completed,
        progress:
          categoryAchievements.length === 0
            ? 0
            : completed / categoryAchievements.length,
      };
    });
  }, [achievements, categories]);

  const sorted = useMemo(() => {
    const copy = [...collections];

    if (sort === "alphabet") {
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "xp") {
      return copy.sort((a, b) => b.xp - a.xp);
    }

    return copy.sort((a, b) => b.progress - a.progress);
  }, [collections, sort]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Achievements</Text>

      {/* SORT */}
      <View style={styles.sortRow}>
        <SortButton
          label="Progress"
          active={sort === "progress"}
          onPress={() => setSort("progress")}
        />
        <SortButton
          label="XP"
          active={sort === "xp"}
          onPress={() => setSort("xp")}
        />
        <SortButton
          label="A–Z"
          active={sort === "alphabet"}
          onPress={() => setSort("alphabet")}
        />
      </View>

      {sorted.map((category) => (
        <ListCard
          key={category.id}
          title={category.name}
          description={category.description}
          completed={category.completed}
          total={category.total}
          difficulty={getDifficulty(category.total)}
          estimatedTime={getEstimatedTime(category.total)}
          onPress={() => {
            router.push({
              pathname: "/achievements/[categoryId]",
              params: { categoryId: String(category.id) },
            });
          }}
        />
      ))}
    </ScrollView>
  );
}

/* ---------------------------------- */
/* Helpers */
/* ---------------------------------- */

function getDifficulty(total: number): "Easy" | "Medium" | "Hard" {
  if (total <= 5) return "Easy";
  if (total <= 15) return "Medium";
  return "Hard";
}

function getEstimatedTime(total: number) {
  if (total <= 5) return "1–2 weeks";
  if (total <= 15) return "1–3 months";
  return "6–12 months";
}

/* ---------------------------------- */
/* UI Components */
/* ---------------------------------- */

function SortButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.sortButton, active && styles.sortButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.sortText, active && styles.sortTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

/* ---------------------------------- */
/* Styles */
/* ---------------------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0F15",
    padding: 16,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },

  sortRow: {
    flexDirection: "row",
    marginBottom: 16,
  },

  sortButton: {
    backgroundColor: "#1F2937",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
  },

  sortButtonActive: {
    backgroundColor: "#2563EB",
  },

  sortText: {
    color: "#9CA3AF",
    fontSize: 12,
    fontWeight: "600",
  },

  sortTextActive: {
    color: "#FFFFFF",
  },
});
