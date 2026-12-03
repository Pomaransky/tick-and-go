import { ChevronRight, type LucideIcon } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { Icon } from "@/components/icon";

interface SelectTriggerProps {
  label: string;
  valueLabel: string;
  icon?: LucideIcon;
  onPress: () => void;
}

export function SelectTrigger({
  label,
  valueLabel,
  icon,
  onPress,
}: SelectTriggerProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className="flex-row items-center gap-3 rounded-lg border border-border py-3 pl-4 pr-2 active:opacity-70 dark:border-border-dark"
      onPress={onPress}
    >
      {icon && (
        <Icon
          as={icon}
          className="size-5 text-muted dark:text-muted-dark"
        />
      )}

      <Text className="flex-1 text-base text-foreground dark:text-foreground-dark">
        {label}
      </Text>

      <Text className="text-sm text-muted dark:text-muted-dark">
        {valueLabel}
      </Text>

      <View className="p-2">
        <Icon
          as={ChevronRight}
          className="size-5 text-muted dark:text-muted-dark"
        />
      </View>
    </Pressable>
  );
}