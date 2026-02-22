import { useState } from "react";

export function useTheme() {
  const [dark, setDark] = useState(false);

  const toggle = () => setDark((prev) => !prev);

  const theme = {
    dark,
    bg: dark ? "#0F0E0C" : "#FAFAF7",
    surface: dark ? "#1A1916" : "#FFFFFF",
    surfaceAlt: dark ? "#232220" : "#F3F0EA",
    txt: dark ? "#E8E0D4" : "#2A2420",
    txtMuted: dark ? "#8A7E72" : "#8A7E72",
    border: dark ? "#2E2B26" : "#E8E0D4",
    accent: "#C4A882",
  };

  return { theme, toggle };
}
