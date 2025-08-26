import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
export default function Layout() {
  return (
    <>
      <StatusBar style="dark" />
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="closet" options={{ title: "Closet" }} />
        <Tabs.Screen name="lookbook" options={{ title: "Lookbook" }} />
        <Tabs.Screen name="fit" options={{ title: "Fit" }} />
        <Tabs.Screen name="voyage" options={{ title: "Voyage" }} />
        <Tabs.Screen name="pack" options={{ title: "Pack" }} />
      </Tabs>
    </>
  );
}
