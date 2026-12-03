import { useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { Appearance, useColorScheme } from "react-native";

import { SelectSheet } from "@/components/select-sheet";
import { languageSchema, settingKeySchema, themeSchema } from "@/features/settings/settings-schemas";

export default function SettingsSelectRoute() {
  const { t, i18n } = useTranslation();
  const colorScheme = useColorScheme();
  const params = useLocalSearchParams();

  const setting = settingKeySchema.catch("language").parse(params.setting);

  if (setting === "language") {
    const currentLanguage = languageSchema.catch("pl").parse(i18n.language);

    return (
      <SelectSheet
        title={t("settings.language")}
        value={currentLanguage}
        options={[
          { label: "Polski", value: "pl" },
          { label: "English", value: "en" },
        ]}
        onSelect={(lang) => i18n.changeLanguage(lang)}
      />
    );
  }

  const currentTheme = themeSchema.catch("light").parse(colorScheme);

  return (
    <SelectSheet
      title={t("settings.theme")}
      value={currentTheme}
      options={[
        { label: t("settings.themeLight"), value: "light" },
        { label: t("settings.themeDark"), value: "dark" },
      ]}
      onSelect={(theme) => Appearance.setColorScheme(theme)}
    />
  );
}