import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../../hooks/useAuth";
import { useRouter } from "expo-router";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.label}>Name: <Text style={styles.value}>{user?.name}</Text></Text>
      <Text style={styles.label}>Email: <Text style={styles.value}>{user?.email}</Text></Text>
      <Text style={styles.label}>Role: <Text style={styles.value}>{user?.role}</Text></Text>

      <TouchableOpacity
        style={styles.button}
        onPress={async () => { await logout(); router.replace("/login"); }}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f4f8" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 24, color: "#1E40AF" },
  label: { fontSize: 16, marginBottom: 8 },
  value: { fontWeight: "bold", color: "#111" },
  button: {
    marginTop: 20,
    backgroundColor: "#EF4444",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
