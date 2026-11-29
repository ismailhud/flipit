import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Text, View } from "react-native";

// Minimal screen so the Progress tab resolves; real content comes in Task 5.
export default function ProgressScreen() {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, padding: Spacing.md, backgroundColor: theme.background }}>
      <Text style={{ color: theme.text, fontSize: FontSize.title }}>Progress</Text>
    </View>
  );
}
