import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList } from "react-native";
import api from "../../../constants/api";
import { useAuth } from "../../../hooks/useAuth";

export default function CourseDetail({ route }) {
  const { id } = route.params;
  const [course, setCourse] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    const fetchCourse = async () => {
      if (!token) return;
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (err) {
        console.error("Failed to fetch course:", err);
      }
    };
    fetchCourse();
  }, [id, token]);

  const enroll = async () => {
    try {
      await api.post(`/courses/${id}/enroll`);
      alert("Enrolled successfully!");
    } catch (err) {
      console.error("Enrollment failed:", err);
    }
  };

  if (!course) return <Text>Loading...</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 24 }}>{course.title}</Text>
      <Text>{course.description}</Text>
      <Button title="Enroll" onPress={enroll} />
      <Text style={{ marginTop: 16, fontWeight: "bold" }}>Lessons</Text>
      <FlatList
        data={course.lessons}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>• {item.title}</Text>}
      />
    </View>
  );
}
