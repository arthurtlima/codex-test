"use client";

import { extendTheme } from "@mui/material/styles";

export const theme = extendTheme({
  colorSchemeSelector: "data-mui-color-scheme",
  colorSchemes: {
    light: {
      palette: {
        background: {
          default: "#fbfaf7",
          paper: "#ffffff",
        },
        primary: {
          main: "#0f766e",
          dark: "#0b4f4a",
          contrastText: "#ffffff",
        },
        secondary: {
          main: "#e85d4f",
          contrastText: "#ffffff",
        },
        warning: {
          main: "#e0a72e",
        },
        text: {
          primary: "#151718",
          secondary: "#5e6765",
        },
        divider: "#dedbd2",
      },
    },
    dark: {
      palette: {
        background: {
          default: "#101716",
          paper: "#17211f",
        },
        primary: {
          main: "#67d7c8",
          dark: "#9de8de",
          contrastText: "#08211f",
        },
        secondary: {
          main: "#ff8a7c",
          contrastText: "#2a0d09",
        },
        warning: {
          main: "#f0c65f",
          contrastText: "#241b08",
        },
        text: {
          primary: "#f4f1ea",
          secondary: "#b8c6c1",
        },
        divider: "#30403c",
      },
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 950,
      letterSpacing: 0,
      lineHeight: 0.94,
    },
    h2: {
      fontWeight: 920,
      letterSpacing: 0,
      lineHeight: 1,
    },
    h3: {
      fontWeight: 880,
      letterSpacing: 0,
    },
    button: {
      fontWeight: 850,
      letterSpacing: 0,
      textTransform: "none",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          minHeight: 46,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});
