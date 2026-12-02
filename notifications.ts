import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
Notifications.setNotificationHandler({ handleNotification: async () => ({
  shouldShowAlert: true, shouldPlaySound: true, shouldSetBadge: false,
  shouldShowBanner: true, shouldShowList: true
}) });
export async function scheduleDailyReminder() {
  const permission = await Notifications.getPermissionsAsync();
  let status = permission.status;
  if (status !== "granted") status = (await Notifications.requestPermissionsAsync()).status;
  if (status !== "granted") return false;
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("daily", {
      name: "Kunlik motivatsiya", importance: Notifications.AndroidImportance.HIGH,
      sound: "default", lightColor: "#C9A45C"
    });
  }
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: { title: "THE OBRUYLI", body: "Bugungi iqtibosingiz sizni kutmoqda. Ilovani oching va kuningizni maqsad bilan boshlang.", sound: "default" },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 7, minute: 0, channelId: "daily" }
  });
  return true;
}