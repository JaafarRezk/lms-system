// src/screens/student/CoursesPage.tsx

import React from "react";
import { View, FlatList, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useCourses, useEnrollInCourse } from "../../hooks/useCourses"; // ✅ استخدم الاسم الصحيح
import { useAuth } from "../../hooks/useAuth";

export default function CoursesPage() {
  const { data: coursesData, isLoading } = useCourses();
  const courses = coursesData?.data || [];

  const { user } = useAuth();
  const enrollMutation = useEnrollInCourse(); // ✅ نفس الاسم من الهوك

  const handleEnroll = (courseId: number) => {
    if (!user) return Alert.alert("Error", "Student not found");

    enrollMutation.mutate(
      { courseId, studentId: user.id },
      {
        onSuccess: () => Alert.alert("✅ Success", "You have been enrolled successfully!"),
        onError: (err) => {
          console.log("Enroll error:", err);
          Alert.alert("❌ Error", "Enrollment failed");
        },
      }
    );
  };

  if (isLoading) return <Text style={styles.loading}>Loading...</Text>;

  return (
    <FlatList
      data={courses}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.teacher}>Teacher: {item.teacher?.full_name}</Text>
          <Text style={styles.enrolled}>Enrolled: {item.enrollments_count}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => handleEnroll(item.id)}
            disabled={enrollMutation.isPending}
          >
            <Text style={styles.buttonText}>
              {enrollMutation.isPending ? "Enrolling..." : "Enroll"}
            </Text>
          </TouchableOpacity>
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
  description: { fontSize: 14, color: "#555", marginBottom: 6 },
  teacher: { fontSize: 12, color: "#888", marginBottom: 6 },
  enrolled: { fontSize: 12, color: "#444", marginBottom: 10 },
  button: {
    backgroundColor: "#1E40AF",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
