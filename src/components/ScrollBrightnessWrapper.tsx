import { useEffect } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ScrollBrightnessWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const progress = useScrollProgress();

  useEffect(() => {
    const root = document.documentElement;

    // Background goes from dark (6%) to light (96%)
    const bgLightness = 6 + progress * 90;

    // Foreground stays high contrast: light text on dark bg, dark text on light bg
    // Use a sharp sigmoid-like switch around the midpoint
    const switchPoint = 0.45;
    const fgLightness = progress < switchPoint
      ? 92 - progress * 20  // stays light (92→83) while bg is dark
      : 10 + (1 - progress) * 10; // stays dark (15→10) once bg is light

    // Card slightly offset from background for depth
    const cardLightness = Math.min(bgLightness + 4, 98);

    // Border subtle
    const borderLightness = bgLightness < 50
      ? bgLightness + 12
      : bgLightness - 8;

    // Muted bg slightly different from background
    const mutedLightness = bgLightness < 50
      ? bgLightness + 8
      : bgLightness - 4;

    // Muted foreground: always moderate contrast
    const mutedFgLightness = progress < switchPoint ? 55 : 40;

    // Secondary
    const secondaryLightness = bgLightness < 50
      ? bgLightness + 10
      : bgLightness - 5;

    const secondaryFgLightness = fgLightness;

    root.style.setProperty("--background", `220 20% ${bgLightness}%`);
    root.style.setProperty("--foreground", `220 20% ${fgLightness}%`);
    root.style.setProperty("--card", `220 18% ${cardLightness}%`);
    root.style.setProperty("--card-foreground", `220 20% ${fgLightness}%`);
    root.style.setProperty("--border", `220 15% ${borderLightness}%`);
    root.style.setProperty("--muted", `210 15% ${mutedLightness}%`);
    root.style.setProperty("--muted-foreground", `215 15% ${mutedFgLightness}%`);
    root.style.setProperty("--secondary", `220 15% ${secondaryLightness}%`);
    root.style.setProperty("--secondary-foreground", `220 20% ${secondaryFgLightness}%`);
    root.style.setProperty("--input", `220 15% ${borderLightness}%`);

    return () => {
      [
        "--background", "--foreground", "--card", "--card-foreground",
        "--border", "--muted", "--muted-foreground", "--secondary",
        "--secondary-foreground", "--input",
      ].forEach((p) => root.style.removeProperty(p));
    };
  }, [progress]);

  return <>{children}</>;
}
