import React from "react";
import { View, Text, Button } from "react-native";

export default function AssignmentCard({ assignment, onSubmit }: any) {
  return (
    <View style={{ borderWidth: 1, padding: 10, borderRadius: 10, marginBottom: 10 }}>
      <Text style={{ fontSize: 18 }}>{assignment.title}</Text>
      <Text>{assignment.description}</Text>
      <Button title="Submit" onPress={onSubmit} />
    </View>
  );
}

