"use client";

import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import { IconButton, Tooltip } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeModeToggle() {
  const { mode, setMode } = useColorScheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const isDark = mode === "dark";

  return (
    <Tooltip title={isDark ? "Usar tema claro" : "Usar tema escuro"}>
      <IconButton
        aria-label={isDark ? "Usar tema claro" : "Usar tema escuro"}
        color="inherit"
        disabled={!mounted}
        onClick={() => setMode(isDark ? "light" : "dark")}
        sx={{
          border: 1,
          borderColor: "divider",
          height: 42,
          width: 42,
        }}
      >
        {isDark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
      </IconButton>
    </Tooltip>
  );
}
