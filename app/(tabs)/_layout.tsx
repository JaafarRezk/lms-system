import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1E40AF",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: {
          paddingVertical: 10,  // يزيد المساحة العمودية للضغط
          height: 75,            // ارتفاع مناسب للهواتف
          backgroundColor: "#fff",
          borderTopWidth: 0.5,
          borderTopColor: "#ccc",
        },
        tabBarLabelStyle: {
          fontSize: 13,          // حجم خط واضح للقراءة
          marginBottom: 5,
        },
        tabBarItemStyle: {
          paddingHorizontal: 10, // مسافة بين أيقونات التبويبات
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: "Courses",
          tabBarIcon: ({ color, size }) => <MaterialIcons name="school" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          tabBarLabel: "Explore",
          tabBarIcon: ({ color, size }) => <MaterialIcons name="search" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="assignments"
        options={{
          tabBarLabel: "Assignments",
          tabBarIcon: ({ color, size }) => <MaterialIcons name="assignment" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ color, size }) => <MaterialIcons name="person" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}
