"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { ThemeProvider, useTheme } from "next-themes";
import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};
const options = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function Providers({ children }: { children: ReactNode }) {
  return <ThemeProvider attribute="class" defaultTheme="system" enableSystem>{children}</ThemeProvider>;
}

export function ThemeSelector({ label = "Color theme" }: { label?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  return (
    <div className="theme-switch" role="group" aria-label={label}>
      {options.map(({ value, label, icon: Icon }) => (
        <button key={value} type="button" title={`${label} theme`} aria-label={`${label} theme`} aria-pressed={mounted && theme === value} onClick={() => setTheme(value)}>
          <Icon size={15} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
