import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,

            statusBarStyle: "dark", // iOS → icons
            statusBarBackgroundColor: "#E94D10FF", // Android → background
          }}
        />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}
