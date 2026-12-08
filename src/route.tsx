import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { matchRoutes, Route, Routes, useLocation } from "react-router-dom";
import App from "./App";
import { MetaMaskExport } from "./page/metamask";
import { UpdateExtension } from "./page/update-extension";
import { DesktopPage } from "./page/desktop";
import { ga } from "./ga";
import { ChainDashboard } from "./page/chain-dashboard";
import { queryClient } from "./service";
import { QueryClientProvider } from "react-query";
import { Uninstalled } from "./page/uninstalled";
import { MobileRedirect } from "./page/mobile-redirect";
import { CookieConsentBanner } from "./components/CookieConsentBanner";
import { Updating } from "./page/updating";
import { UpdatingBridge } from "./page/updating/bridge";

// Loaded on demand so its crypto dependencies stay out of the main bundle.
const VaultDecryptor = lazy(() => import("./page/vault-decryptor"));
const VAULT_DECRYPTOR_PATH = "/vault-decryptor";

export const MainRoutes = () => {
  let location = useLocation();
  // The vault decryptor handles seed phrases and private keys, so analytics
  // must never run on it. matchRoutes matches like <Routes> does (decoded,
  // case-insensitive), so URL aliases such as /Vault-Decryptor are covered.
  // Disable during render so it happens before any effect, including the
  // pageview effect below.
  const isVaultDecryptorPage = !!matchRoutes(
    [{ path: VAULT_DECRYPTOR_PATH }],
    location
  );
  if (isVaultDecryptorPage) {
    ga.disable();
  }
  const [analyticsAccepted, setAnalyticsAccepted] = useState(false);
  const handleAnalyticsConsentChange = useCallback((accepted: boolean) => {
    setAnalyticsAccepted(accepted);
  }, []);

  useEffect(() => {
    if (!analyticsAccepted) {
      return;
    }

    // Google Analytics
    const path = window.location.pathname + window.location.search;
    ga.pageview(path);
  }, [analyticsAccepted, location]);
  const isUpdatingPage =
    location.pathname === "/updating" ||
    location.pathname === "/updating/bridge";
  return (
    <QueryClientProvider client={queryClient}>
      {!isUpdatingPage && !isVaultDecryptorPage && (
        <CookieConsentBanner
          onAnalyticsConsentChange={handleAnalyticsConsentChange}
        />
      )}
      <Routes>
        <Route path="/">
          <Route index element={<App />} />
          <Route path="/metamask-export" element={<MetaMaskExport />} />
          <Route path="/update-extension" element={<UpdateExtension />} />
          <Route path="/updating" element={<Updating />} />
          <Route path="/updating/bridge" element={<UpdatingBridge />} />
          <Route path="/desktop" element={<DesktopPage />} />
          <Route path="/chain-dashboard" element={<ChainDashboard />} />
          <Route path="/uninstalled" element={<Uninstalled />} />
          <Route path="/mobile-redirect/*" element={<MobileRedirect />} />
          <Route
            path={VAULT_DECRYPTOR_PATH}
            element={
              <Suspense fallback={null}>
                <VaultDecryptor />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </QueryClientProvider>
  );
};
