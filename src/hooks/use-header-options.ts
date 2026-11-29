import { useTheme } from "@/hooks/use-theme";

// Header options shared by the root Stack and the Stack inside each tab.
export function useHeaderOptions() {
  const theme = useTheme();
  return {
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
    headerShadowVisible: false,
    contentStyle: { backgroundColor: theme.background },
  } as const;
}
