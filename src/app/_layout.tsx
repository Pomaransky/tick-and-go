import "@/i18n";
import "../../global.css";

import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useTranslation } from "react-i18next";
import { useColorScheme } from "react-native";

const formSheetOptions = {
  presentation: "formSheet",
  sheetAllowedDetents: "fitToContents",
  sheetGrabberVisible: true,
} as const;

export default function RootLayout() {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="settings/index"
          options={{ title: t("settings.title") }}
        />
        <Stack.Screen name="settings/select" options={formSheetOptions} />
        <Stack.Screen name="products/[id]" options={formSheetOptions} />
        <Stack.Screen name="products/new" options={formSheetOptions} />
        <Stack.Screen
          name="import"
          options={{ title: t("common.listImport.title") }}
        />
        <Stack.Screen name="lists/new" options={formSheetOptions} />
        <Stack.Screen name="lists/[id]" />
        <Stack.Screen name="lists/[id]/add" options={formSheetOptions} />
        <Stack.Screen name="lists/[id]/edit" options={formSheetOptions} />
      </Stack>
    </ThemeProvider>
  );
}
