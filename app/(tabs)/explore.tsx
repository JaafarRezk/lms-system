import React from "react";
import { View, FlatList, Text, Button, StyleSheet } from "react-native";
import { useLessons, useMarkLessonProgress } from "../../hooks/useLessons";

export default function LessonsPage({ courseId }: { courseId?: number }) {
  const { data: lessons = [], isLoading } = useLessons(courseId);
  const markProgress = useMarkLessonProgress();

  if (isLoading) return <Text style={styles.loading}>Loading...</Text>;

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={lessons}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.type}>{item.type}</Text>
          <Button
            title="Mark as Completed"
            onPress={() => markProgress.mutate(item.id)}
            color="#1E40AF"
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  loading: { flex: 1, textAlign: "center", marginTop: 50, fontSize: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  title: { fontSize: 16, fontWeight: "bold", marginBottom: 6 },
  type: { fontSize: 14, color: "#555", marginBottom: 10 },
});
