import { router } from "expo-router";
import { Globe, SunMoon } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { ScrollView, View, useColorScheme } from "react-native";

import { SelectTrigger } from "@/components/select-trigger";

export default function Settings() {
  const { t, i18n } = useTranslation();
  const colorScheme = useColorScheme();

  return (
    <View className="flex-1 bg-background dark:bg-background-dark">
      <ScrollView contentContainerClassName="gap-2 p-4">
        <SelectTrigger
          icon={Globe}
          label={t("settings.language")}
          valueLabel={i18n.language === "pl" ? "Polski" : "English"}
          onPress={() =>
            router.push({
              pathname: "/settings/select",
              params: { setting: "language" },
            })
          }
        />

        <SelectTrigger
          icon={SunMoon}
          label={t("settings.theme")}
          valueLabel={
            colorScheme === "dark"
              ? t("settings.themeDark")
              : t("settings.themeLight")
          }
          onPress={() =>
            router.push({
              pathname: "/settings/select",
              params: { setting: "theme" },
            })
          }
        />
      </ScrollView>
    </View>
  );
}