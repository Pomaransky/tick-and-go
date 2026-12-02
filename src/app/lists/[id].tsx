import { Icon } from "@/components/icon";
import { ListEditorView } from "@/components/list-editor-view";
import { useShareList } from "@/features/lists/hooks/useShareList";
import { useLocalSearchParams } from "expo-router";
import { Share2 } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Pressable } from "react-native";

export default function ListEditorScreen() {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { shareList } = useShareList();

  if (!id) {
    return null;
  }

  return <>
    <ListEditorView listId={id} />
    <Pressable
      accessibilityLabel={t("common.listEditor.share")}
      accessibilityRole="button"
      className="absolute bottom-16 right-4 size-16 items-center justify-center rounded-full bg-primary shadow-lg active:opacity-80"
      onPress={() => {
        void shareList(id);
      }}
    >
      <Icon as={Share2} className="size-18 text-primary-foreground" />
    </Pressable>
  </>
}