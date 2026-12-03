import { router } from "expo-router";
import { Check } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { FormSheet } from "@/components/form-sheet";
import { Icon } from "@/components/icon";

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}

interface SelectSheetProps<T extends string = string> {
  title: string;
  value: T;
  options: readonly SelectOption<T>[];
  onSelect: (value: T) => void;
}

export function SelectSheet<T extends string = string>({
  title,
  value,
  options,
  onSelect,
}: SelectSheetProps<T>) {
  const handleSelect = (optionValue: T) => {
    onSelect(optionValue);
    router.back();
  };

  return (
    <FormSheet title={title}>
      <View className="gap-2">
        {options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <Pressable
              key={opt.value}
              accessibilityRole="button"
              className={`flex-row items-center justify-between rounded-lg border p-4 active:opacity-70 ${isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border dark:border-border-dark"
                }`}
              onPress={() => handleSelect(opt.value)}
            >
              <Text
                className={`text-base ${isSelected
                    ? "font-semibold text-primary"
                    : "text-foreground dark:text-foreground-dark"
                  }`}
              >
                {opt.label}
              </Text>

              {isSelected && (
                <Icon as={Check} className="size-5 text-primary" />
              )}
            </Pressable>
          );
        })}
      </View>
    </FormSheet>
  );
}