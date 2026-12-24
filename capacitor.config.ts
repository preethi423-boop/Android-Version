import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.godinexus.nammaspot",
  appName: "Namma Spot",
  webDir: "dist",
  // Standalone local bundle: serves dist/ directly from inside the APK
  // without connecting to godinexus.com or any hosted web server.
  server: {
    androidScheme: "https",
    hostname: "localhost",
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;