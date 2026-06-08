"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { CssVarsProvider } from "@mui/material/styles";
import type { ReactNode } from "react";
import { theme } from "./theme";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <InitColorSchemeScript defaultMode="light" />
      <CssVarsProvider defaultMode="light" theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            ":root": {
              "--app-header-bg": "rgba(251,250,247,.86)",
              "--app-soft-band": "#f4f0e7",
              "--app-proof-bg": "#202523",
              "--app-raised-shadow": "0 24px 70px rgba(34,31,27,.14)",
            },
            '[data-mui-color-scheme="dark"]': {
              "--app-header-bg": "rgba(16,23,22,.86)",
              "--app-soft-band": "#162321",
              "--app-proof-bg": "#0b1110",
              "--app-raised-shadow": "0 24px 70px rgba(0,0,0,.38)",
            },
            html: { scrollBehavior: "smooth" },
            body: {
              backgroundColor: "var(--mui-palette-background-default)",
            },
            a: {
              color: "inherit",
              textDecoration: "none",
            },
          }}
        />
        {children}
      </CssVarsProvider>
    </AppRouterCacheProvider>
  );
}
