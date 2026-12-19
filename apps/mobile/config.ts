// Initial website URL used when the app starts for the first time.
// Change this to your live website URL before you build the APK.
// You can also set EXPO_PUBLIC_SITE_URL in your build environment.
declare const process: { env: Record<string, string | undefined> };

export const DEFAULT_SITE_URL = (
  process.env.EXPO_PUBLIC_SITE_URL || "https://boldminerals.example"
)
  .trim()
  .replace(/\/+$/, "");
