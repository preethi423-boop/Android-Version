import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { Capacitor } from "@capacitor/core";
import { App as CapacitorApp } from "@capacitor/app";
import { getRouter } from "./router";
import "./styles.css";

const router = getRouter();

// Wire native Android hardware Back button and nammaspot:// deep links
if (Capacitor.isNativePlatform()) {
  CapacitorApp.addListener("backButton", ({ canGoBack }) => {
    if (canGoBack || window.history.length > 1) {
      window.history.back();
    } else {
      void CapacitorApp.exitApp();
    }
  }).catch(() => {
    // Ignore listener setup errors outside native runtime
  });

  CapacitorApp.addListener("appUrlOpen", ({ url }) => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === "nammaspot:") {
        const hostPath = parsed.host ? `/${parsed.host}` : "";
        const fullPath = `${hostPath}${parsed.pathname}${parsed.search}`.replace(/\/{2,}/g, "/");
        if (fullPath && fullPath !== "/") {
          void router.navigate({ to: fullPath as any });
        }
      }
    } catch {
      // Ignore malformed deep links
    }
  }).catch(() => {
    // Ignore listener setup errors
  });
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
