import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CourseCard({ course }: any) {
  return (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.teacher}>by {course.teacher_name}</Text>
      <Text style={styles.category}>{course.category}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    padding: 16,
    marginRight: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  teacher: { fontSize: 12, color: "#555", marginBottom: 4 },
  category: { fontSize: 12, color: "#888" },
});
