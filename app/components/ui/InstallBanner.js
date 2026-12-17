"use client";

import { useEffect, useState } from "react";

export default function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check installation status
    const checkInstallation = () => {
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;

      setIsInstalled(standalone);
    };

    checkInstallation();

    // Check if banner was dismissed in this session
    if (sessionStorage.getItem("install-banner-dismissed")) {
      setIsDismissed(true);
    }

    // Browser detects that the app is installable
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };

    // App successfully installed
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );

      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  // Install application
  const handleInstall = async () => {
    if (!deferredPrompt) return;

    const promptEvent = deferredPrompt;

    setDeferredPrompt(null);

    const result = await promptEvent.prompt();

    if (result.outcome === "accepted") {
      setIsInstalled(true);
    }
  };

  // Dismiss banner
  const handleDismiss = () => {
    sessionStorage.setItem("install-banner-dismissed", "true");
    setIsDismissed(true);
  };

  if (isInstalled || isDismissed || !deferredPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/95 p-4 text-white shadow-2xl backdrop-blur-xl">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-2xl">
          <span>🌤️</span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">Install Weather</h3>

          <p className="mt-1 text-xs text-white/60">
            Get quick access to weather forecasts.
          </p>

          <button
            onClick={handleInstall}
            className="mt-3 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600"
          >
            Install App
          </button>
        </div>

        <button
          onClick={handleDismiss}
          aria-label="Close install banner"
          className="self-start rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
