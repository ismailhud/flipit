import { useTheme } from "@/hooks/use-theme";
import { NativeTabs } from "expo-router/native-tabs";

export default function TabsLayout() {
  const theme = useTheme();
  return (
    <NativeTabs
      tintColor={theme.primary}
      backgroundColor={theme.background}
      iconColor={{ default: theme.muted, selected: theme.primary }}
      labelStyle={{
        default: { color: theme.muted },
        selected: { color: theme.primary },
      }}
    >
      <NativeTabs.Trigger name="(decks)">
        <NativeTabs.Trigger.Label>Decks</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="rectangle.stack" md="style" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="progress">
        <NativeTabs.Trigger.Label>Progress</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
