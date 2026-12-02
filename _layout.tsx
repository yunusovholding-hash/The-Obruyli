import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthProvider } from "../src/auth";
import { useEffect } from "react";
import { scheduleDailyReminder } from "../src/notifications";

export default function RootLayout() {
  useEffect(() => { scheduleDailyReminder(); }, []);
  return <AuthProvider>
    <StatusBar style="light" />
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#090909" } }} />
  </AuthProvider>;
}