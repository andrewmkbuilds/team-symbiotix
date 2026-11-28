/**
 * The site ships to the web and to the iOS/Android app shell from one codebase.
 * Inside a native WebView we tag <html> so shell-only behaviour — following the
 * device's dark mode — can switch on without changing the published web design.
 */
export function markAppShell() {
  if (typeof navigator === "undefined" || typeof document === "undefined") return;

  const ua = navigator.userAgent || "";
  // iOS in-app WebView reports iPhone/iPad without "Safari"; Android WebView adds "; wv)".
  const iosWebView = /iPhone|iPad|iPod/.test(ua) && !/Safari/.test(ua);
  const androidWebView = /Android/.test(ua) && /\bwv\b/.test(ua);

  if (iosWebView || androidWebView) {
    document.documentElement.classList.add("app-shell");
  }
}