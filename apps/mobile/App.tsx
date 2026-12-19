import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DEFAULT_SITE_URL } from "./config";

const STORAGE_KEY = "boldminerals_admin_site_url";
const URL_LOOKUP_PATH = "/api/public/site-url";

function cleanUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim().replace(/\/+$/, "");
  return /^https?:\/\/[^\s/]+/i.test(trimmed) ? trimmed : null;
}

// Ask the website for its current URL. The admin portal can change this URL,
// so the app follows the new URL on every start and when it comes back to screen.
async function fetchLatestUrl(baseUrl: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${baseUrl}${URL_LOOKUP_PATH}`, {
      headers: { Accept: "application/json", "Cache-Control": "no-cache" },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { websiteUrl?: unknown };
    return cleanUrl(typeof data.websiteUrl === "string" ? data.websiteUrl : null);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default function App() {
  const [siteUrl, setSiteUrl] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const syncUrl = useCallback(async (baseUrl: string) => {
    const latest = await fetchLatestUrl(baseUrl);
    if (latest && latest !== baseUrl) {
      await AsyncStorage.setItem(STORAGE_KEY, latest).catch(() => {});
      return latest;
    }
    return baseUrl;
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const saved = cleanUrl(await AsyncStorage.getItem(STORAGE_KEY).catch(() => null));
      const start = saved || DEFAULT_SITE_URL;
      const latest = await syncUrl(start);
      if (!active) return;
      setSiteUrl(latest);
      setChecking(false);
    })();
    return () => {
      active = false;
    };
  }, [syncUrl]);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active" && siteUrl) {
        syncUrl(siteUrl).then((latest) => {
          if (latest !== siteUrl) {
            setLoadError(null);
            setSiteUrl(latest);
          }
        });
      }
    });
    return () => sub.remove();
  }, [siteUrl, syncUrl]);

  const handleCheckAgain = async () => {
    if (!siteUrl) return;
    setChecking(true);
    setLoadError(null);
    const latest = await syncUrl(siteUrl);
    if (latest !== siteUrl) {
      setSiteUrl(latest);
    } else {
      setReloadKey((value) => value + 1);
    }
    setChecking(false);
  };

  if (checking || !siteUrl) {
    return (
      <View style={styles.splash}>
        <StatusBar barStyle="light-content" backgroundColor="#05060a" />
        <Image source={require("./assets/icon.png")} style={styles.splashLogo} />
        <Text style={styles.splashTitle}>Bold Minerals Admin</Text>
        <ActivityIndicator color="#d4af37" style={styles.spinner} />
        <Text style={styles.splashText}>Checking website URL...</Text>
      </View>
    );
  }

  const adminUrl = `${siteUrl}/admin`;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#05060a" />
      <View style={styles.topBar}>
        <View style={styles.topBarText}>
          <Text style={styles.brand}>Bold Minerals Admin</Text>
          <Text style={styles.url} numberOfLines={1}>
            {siteUrl}
          </Text>
        </View>
        <Pressable onPress={handleCheckAgain} style={styles.topButton}>
          <Text style={styles.topButtonText}>Check URL</Text>
        </Pressable>
      </View>
      <View style={styles.webWrap}>
        <WebView
          key={`${adminUrl}-${reloadKey}`}
          source={{ uri: adminUrl }}
          originWhitelist={["*"]}
          javaScriptEnabled
          domStorageEnabled
          sharedCookiesEnabled
          thirdPartyCookiesEnabled
          startInLoadingState
          onLoadStart={() => setLoadError(null)}
          onError={(event) =>
            setLoadError(
              event.nativeEvent.description || "The website could not be reached.",
            )
          }
          renderLoading={() => (
            <View style={styles.loading}>
              <ActivityIndicator color="#d4af37" />
            </View>
          )}
          style={styles.webView}
        />
        {loadError && (
          <View style={styles.errorOverlay}>
            <Text style={styles.errorTitle}>Cannot open the website</Text>
            <Text style={styles.errorText}>{loadError}</Text>
            <Pressable style={styles.button} onPress={handleCheckAgain}>
              <Text style={styles.buttonText}>Check URL and try again</Text>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#05060a",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0,
  },
  splash: {
    flex: 1,
    backgroundColor: "#05060a",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  splashLogo: {
    width: 120,
    height: 120,
    borderRadius: 26,
  },
  splashTitle: {
    marginTop: 16,
    color: "#f7f5ef",
    fontSize: 20,
    fontWeight: "700",
  },
  spinner: {
    marginTop: 16,
  },
  splashText: {
    marginTop: 10,
    color: "#cbc7bd",
    fontSize: 13,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#11141f",
    borderBottomColor: "#d4af37",
    borderBottomWidth: 1,
  },
  topBarText: {
    flex: 1,
  },
  brand: {
    color: "#d4af37",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  url: {
    marginTop: 2,
    color: "#cbc7bd",
    fontSize: 11,
  },
  topButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#d4af37",
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  topButtonText: {
    color: "#d4af37",
    fontSize: 12,
    fontWeight: "700",
  },
  webWrap: {
    flex: 1,
    backgroundColor: "#05060a",
  },
  webView: {
    flex: 1,
    backgroundColor: "#05060a",
  },
  loading: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#05060a",
  },
  errorOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#05060a",
  },
  errorTitle: {
    color: "#f7f5ef",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  errorText: {
    marginTop: 8,
    color: "#cbc7bd",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
  },
  button: {
    marginTop: 18,
    borderRadius: 999,
    backgroundColor: "#d4af37",
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonText: {
    color: "#05060a",
    fontWeight: "700",
  },
});
