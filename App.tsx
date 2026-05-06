import "./global.css";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { HomeScreen } from "./src/screens/HomeScreen";
import { CompatibilityScreen } from "./src/screens/CompatibilityScreen";
import { ShareScreen } from "./src/screens/ShareScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#7C3AED",
          tabBarInactiveTintColor: "#9CA3AF",
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            borderTopColor: "#F3F4F6",
            paddingBottom: 4,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "600",
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: "오늘 운세",
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 22, color }}>🔮</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Compatibility"
          component={CompatibilityScreen}
          options={{
            tabBarLabel: "궁합",
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 22, color }}>💑</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Share"
          component={ShareScreen}
          options={{
            tabBarLabel: "공유",
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 22, color }}>📤</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
