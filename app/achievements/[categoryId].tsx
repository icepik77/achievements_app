import { useLocalSearchParams } from "expo-router";
import React, { useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Achievement,
  Category,
  FilterType,
  useAchievements,
} from "../context/AchievementsContext";

export default function CategoryAchievementsScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();

  const {
    achievements,
    categories,
    filter,
    setFilter,
  } = useAchievements();

  const id = Number(categoryId);

  const category = useMemo(
    () => categories.find((c) => c.id === id),
    [categories, id]
  );

  const filtered = useMemo(() => {
    return achievements.filter((a) => {
      if (a.categoryId !== id) return false;
      if (filter === "All") return true;
      return a.status === filter;
    });
  }, [achievements, filter, id]);

  if (!category) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Category not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>{category.name}</Text>
        <Text style={styles.subtitle}>{category.description}</Text>

        <View style={styles.statsRow}>
          <Stat label="XP" value={`${category.xp}`} />
          <Stat label="Total" value={`${filtered.length}`} />
        </View>
      </View>

      {/* FILTERS */}
      <View style={styles.filterRow}>
        {(["All", "Unlocked", "In Progress", "Locked"] as FilterType[]).map(
          (item) => (
            <FilterButton
              key={item}
              label={item}
              active={filter === item}
              onPress={() => setFilter(item)}
            />
          )
        )}
      </View>

      {filtered.map((achievement) => (
        <AchievementCard
          key={achievement.id}
          achievement={achievement}
          category={category}
        />
      ))}
    </ScrollView>
  );
}

/* ---------------------------------- */
/* Components */
/* ---------------------------------- */

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function AchievementCard({
  achievement,
  category,
}: {
  achievement: Achievement;
  category?: Category;
}) {
  const statusColor =
    achievement.status === "Unlocked"
      ? "#22C55E"
      : achievement.status === "In Progress"
      ? "#FACC15"
      : "#6B7280";

  const categoryColor =
    category?.status === "Unlocked" ? "#60A5FA" : "#9CA3AF";

  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.icon} />

      <View style={{ flex: 1 }}>
        {/* Title + Category */}
        <View style={styles.row}>
          <Text style={styles.cardTitle}>{achievement.title}</Text>

          {achievement.repeatable && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>Repeatable</Text>
            </View>
          )}
        </View>

        {/* Category */}
        {category && (
          <Text style={[styles.category, { color: categoryColor }]}>
            {category.name}
          </Text>
        )}

        <Text style={styles.description}>{achievement.description}</Text>

        {/* Meta */}
        <View style={styles.metaRow}>
          <Text style={[styles.status, { color: statusColor }]}>
            {achievement.status}
          </Text>

          <Text style={styles.xp}>+{achievement.xp} XP</Text>

          {achievement.completedAt && (
            <Text style={styles.date}>{achievement.completedAt}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

function FilterButton({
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
      style={[styles.filterButton, active && styles.filterButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.filterText, active && styles.filterTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

/* ---------------------------------- */
/* Styles */
/* ---------------------------------- */

const styles = StyleSheet.create({
  header: {
  marginBottom: 20,
},

subtitle: {
  color: "#9CA3AF",
  fontSize: 13,
  marginTop: 4,
},

statsRow: {
  flexDirection: "row",
  marginTop: 12,
},

stat: {
  backgroundColor: "#111827",
  paddingVertical: 10,
  paddingHorizontal: 14,
  borderRadius: 14,
  marginRight: 10,
},

statValue: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
},

statLabel: {
  color: "#9CA3AF",
  fontSize: 11,
  marginTop: 2,
},

center: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
},

error: {
  color: "#9CA3AF",
  fontSize: 14,
},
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

  category: {
  marginTop: 4,
  marginBottom: 6,
  fontSize: 12,
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: 0.5,
},

  filterRow: {
    flexDirection: "row",
    marginBottom: 16,
    flexWrap: "wrap",
  },

  filterButton: {
    backgroundColor: "#1F2937",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },

  filterButtonActive: {
    backgroundColor: "#2563EB",
  },

  filterText: {
    color: "#9CA3AF",
    fontSize: 12,
    fontWeight: "600",
  },

  filterTextActive: {
    color: "#FFFFFF",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },

  icon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#1F2937",
    marginRight: 12,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  description: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 2,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    flexWrap: "wrap",
  },

  status: {
    fontSize: 12,
    fontWeight: "700",
    marginRight: 12,
  },

  xp: {
    color: "#60A5FA",
    fontSize: 12,
    fontWeight: "600",
    marginRight: 12,
  },

  date: {
    color: "#6B7280",
    fontSize: 11,
  },

  tag: {
    backgroundColor: "#374151",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 8,
  },

  tagText: {
    color: "#E5E7EB",
    fontSize: 10,
    fontWeight: "600",
  },
});
