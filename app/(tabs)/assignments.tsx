import React from "react";
import { View, FlatList, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAssignments, useSubmitAssignment } from "../../hooks/useAssignments";

export default function AssignmentsPage() {
  const { data: assignments = [], isLoading } = useAssignments();
  const submitAssignment = useSubmitAssignment();

  if (isLoading) return <Text style={styles.loading}>Loading...</Text>;

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={assignments}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.due}>Due: {item.due_date}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              const formData = new FormData();
              submitAssignment.mutate({ id: item.id, payload: formData });
            }}
          >
            <Text style={styles.buttonText}>Submit</Text>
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
  due: { fontSize: 14, color: "#555", marginBottom: 10 },
  button: { backgroundColor: "#16A34A", paddingVertical: 10, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
