import { CategoryCard } from "@/components/ui/categoryCard";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Category = {
  id: string;
  title: string;
  completed: number;
  total: number;
};

const CATEGORIES: Category[] = [
  { id: "1", title: "Travel", completed: 23, total: 54 },
  { id: "2", title: "Skills & Learning", completed: 10, total: 40 },
  { id: "3", title: "Gaming IRL", completed: 6, total: 25 },
  { id: "4", title: "Career & Education", completed: 12, total: 30 },
  { id: "5", title: "Social & Lifestyle", completed: 8, total: 20 },
  { id: "6", title: "Health & Fitness", completed: 7, total: 30 },
];

type SortType = "progress-desc" | "progress-asc" | "alphabetical";

export default function CategoriesScreen() {
  const [sort, setSort] = useState<SortType>("progress-desc");

  const sortedCategories = [...CATEGORIES].sort((a, b) => {
    if (sort === "alphabetical") {
      return a.title.localeCompare(b.title);
    }

    const progressA = a.completed / a.total;
    const progressB = b.completed / b.total;

    return sort === "progress-desc"
      ? progressB - progressA
      : progressA - progressB;
  });

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Categories</Text>

      {/* SORT CONTROLS */}
      <View style={styles.sortRow}>
        <SortButton
          label="Most Progress"
          active={sort === "progress-desc"}
          onPress={() => setSort("progress-desc")}
        />
        <SortButton
          label="Least Progress"
          active={sort === "progress-asc"}
          onPress={() => setSort("progress-asc")}
        />
        <SortButton
          label="A–Z"
          active={sort === "alphabetical"}
          onPress={() => setSort("alphabetical")}
        />
      </View>

      {/* CATEGORY LIST */}
      {sortedCategories.map((cat) => (
        <CategoryCard
          key={cat.id}
          title={cat.title}
          completed={cat.completed}
          total={cat.total}
          onPress={() => {
            // navigation later: router.push(`/categories/${cat.id}`)
            console.log("Open category:", cat.title);
          }}
        />
      ))}
    </ScrollView>
  );
}

/* ---------- SORT BUTTON ---------- */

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
      <Text
        style={[
          styles.sortButtonText,
          active && styles.sortButtonTextActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0F15",
    paddingHorizontal: 16,
    paddingTop: 24,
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
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#1F2937",
    marginRight: 8,
  },

  sortButtonActive: {
    backgroundColor: "#2563EB",
  },

  sortButtonText: {
    color: "#9CA3AF",
    fontSize: 12,
    fontWeight: "600",
  },

  sortButtonTextActive: {
    color: "#FFFFFF",
  },
});
