import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

import { ListEditorView } from "@/components/list-editor-view";
import { useShareList } from "@/features/lists/hooks/useShareList";
import { useAppStore } from "@/store/useAppStore";

export default function Index() {
  const { t } = useTranslation();
  const lastListId = useAppStore((state) => Object.keys(state.lists).at(-1));
  const { shareList } = useShareList();

  if (!lastListId) {
    return (
      <View className="flex-1 bg-background dark:bg-background-dark p-4">
        <Text className="p-4 text-center text-muted dark:text-muted-dark dark:bg-background-dark">
          {t("common.listsEmpty")}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background dark:bg-background-dark">
      <ListEditorView listId={lastListId} />
    </View>)
}
