import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  level: "Easy" | "Medium" | "Hard";
};

export function DifficultyBadge({ level }: Props) {
  return (
    <View style={[styles.badge, styles[level]]}>
      <Text style={styles.text}>{level}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  text: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  Easy: {
    backgroundColor: "#16A34A",
  },
  Medium: {
    backgroundColor: "#D97706",
  },
  Hard: {
    backgroundColor: "#DC2626",
  },
});
