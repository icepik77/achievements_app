import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const user = {
    avatar: "https://i.pravatar.cc/200",
    level: 7,
    xp: 1240,
    nextLevelXp: 2000,
  };

  const recent = [
    { id: "1", title: "Visited a new country", xp: 50 },
    { id: "2", title: "Read a full book", xp: 20 },
    { id: "3", title: "Ran 5 km", xp: 30 },
  ];

  const categories = [
    { id: "1", name: "Travel", progress: "23/54" },
    { id: "2", name: "Skills", progress: "10/40" },
    { id: "3", name: "Fitness", progress: "7/30" },
  ];

  const xpProgress = user.xp / user.nextLevelXp;

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />

        <View style={styles.headerInfo}>
          <Text style={styles.levelText}>Level {user.level}</Text>
          <Text style={styles.xpText}>
            XP: {user.xp} / {user.nextLevelXp}
          </Text>

          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${xpProgress * 100}%` },
              ]}
            />
          </View>
        </View>
      </View>

      {/* OVERALL PROGRESS */}
      <View style={styles.card}>
        <Text style={styles.subtleText}>Overall Progress</Text>
        <Text style={styles.bigText}>42%</Text>

        <View style={styles.progressBarLarge}>
          <View style={[styles.progressFillBlue, { width: "42%" }]} />
        </View>
      </View>

      {/* RECENT ACHIEVEMENTS */}
      <Text style={styles.sectionTitle}>Recent Achievements</Text>

      <View style={styles.card}>
        {recent.map((item) => (
          <View key={item.id} style={styles.recentItem}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemSub}>+{item.xp} XP</Text>
          </View>
        ))}
      </View>

      {/* CATEGORIES */}
      <Text style={styles.sectionTitle}>Your Categories</Text>

      {categories.map((cat) => (
        <TouchableOpacity key={cat.id} style={styles.categoryCard}>
          <Text style={styles.itemTitle}>{cat.name}</Text>
          <Text style={styles.itemSub}>{cat.progress}</Text>
        </TouchableOpacity>
      ))}

      {/* CREATE LIST */}
      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Create Custom List</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0F15",
    paddingHorizontal: 16,
    paddingVertical: 24,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },

  headerInfo: {
    marginLeft: 16,
    flex: 1,
  },

  levelText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },

  xpText: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 2,
  },

  progressBar: {
    height: 6,
    backgroundColor: "#374151",
    borderRadius: 6,
    marginTop: 6,
    overflow: "hidden",
  },

  progressBarLarge: {
    height: 10,
    backgroundColor: "#374151",
    borderRadius: 10,
    marginTop: 12,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#4ADE80",
  },

  progressFillBlue: {
    height: "100%",
    backgroundColor: "#3B82F6",
  },

  card: {
    backgroundColor: "#151822",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  subtleText: {
    color: "#9CA3AF",
    fontSize: 12,
  },

  bigText: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "700",
    marginTop: 4,
  },

  recentItem: {
    marginBottom: 12,
  },

  itemTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  itemSub: {
    color: "#9CA3AF",
    fontSize: 12,
  },

  categoryCard: {
    backgroundColor: "#151822",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },

  primaryButton: {
    backgroundColor: "#2563EB",
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 8,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
});

