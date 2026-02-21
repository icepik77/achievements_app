import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { DifficultyBadge } from "./DifficultyBadge";

type Props = {
  title: string;
  description: string;
  completed: number;
  total: number;
  difficulty?: "Easy" | "Medium" | "Hard";
  estimatedTime?: string;
  onPress?: () => void;
};

export function ListCard({
  title,
  description,
  completed,
  total,
  difficulty,
  estimatedTime,
  onPress,
}: Props) {
  const progress = completed / total;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {difficulty && <DifficultyBadge level={difficulty} />}
      </View>

      {/* DESCRIPTION */}
      <Text style={styles.description}>{description}</Text>

      {/* PROGRESS */}
      <Text style={styles.count}>
        {completed} / {total} unlocked
      </Text>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%` },
          ]}
        />
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        {estimatedTime && (
          <Text style={styles.footerText}>
            ⏱ {estimatedTime}
          </Text>
        )}

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>
            + Add Achievement
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#151822",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
    marginRight: 8,
  },

  description: {
    color: "#9CA3AF",
    fontSize: 13,
    marginVertical: 8,
  },

  count: {
    color: "#CBD5F5",
    fontSize: 12,
    marginBottom: 6,
  },

  progressBar: {
    height: 8,
    backgroundColor: "#374151",
    borderRadius: 8,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#3B82F6",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  footerText: {
    color: "#9CA3AF",
    fontSize: 12,
  },

  addButton: {
    backgroundColor: "#1F2937",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
