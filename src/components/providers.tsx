"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { useThemeStore, type VisualTheme } from "@/lib/stores/theme";

const themeClassMap: Record<VisualTheme, string> = {
  rose: "",
  fuchsia: "theme-fuchsia",
  lilac: "theme-lilac",
  rosegold: "theme-rosegold",
};

function ThemeClassSync() {
  const visualTheme = useThemeStore((s) => s.visualTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-fuchsia", "theme-lilac", "theme-rosegold");
    const cls = themeClassMap[visualTheme];
    if (cls) root.classList.add(cls);
  }, [visualTheme]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        <ThemeClassSync />
        {children}
      </QueryClientProvider>
    </ThemeProvider>
  );
}
