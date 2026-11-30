"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

// Cloudflare Turnstile bot check for the site's forms.
// Enabled only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set (pair it with TURNSTILE_SECRET_KEY on the server).
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export const TURNSTILE_SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let turnstileLoader = null;

export function getTurnstile() {
  return window.turnstile;
}

export function loadTurnstile() {
  if (getTurnstile()) return Promise.resolve();
  if (turnstileLoader) return turnstileLoader;
  turnstileLoader = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${TURNSTILE_SCRIPT_SRC}"]`);
    if (existing) {
      if (getTurnstile()) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(Error("Turnstile failed to load")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(Error("Turnstile failed to load"));
    document.head.appendChild(script);
  });
  return turnstileLoader;
}

export const TurnstileWidget = forwardRef(function TurnstileWidget({ onTokenChange, onEnabledChange }, ref) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenRef = useRef(onTokenChange);
  const onEnabledRef = useRef(onEnabledChange);
  const [siteKey, setSiteKey] = useState("");
  onTokenRef.current = onTokenChange;
  onEnabledRef.current = onEnabledChange;

  useImperativeHandle(ref, () => ({
    reset() {
      onTokenRef.current("");
      const id = widgetIdRef.current;
      const turnstile = getTurnstile();
      if (id && turnstile) turnstile.reset(id);
    },
  }));

  useEffect(() => {
    const enabled = !!SITE_KEY;
    onEnabledRef.current?.(enabled);
    setSiteKey(enabled ? SITE_KEY : "");
    if (!enabled) onTokenRef.current("");
  }, []);

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;
    loadTurnstile()
      .then(() => {
        const turnstile = getTurnstile();
        if (cancelled || !turnstile || !containerRef.current) return;
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: "light",
          size: "flexible",
          callback: (token) => onTokenRef.current(token),
          "expired-callback": () => onTokenRef.current(""),
          "error-callback": () => onTokenRef.current(""),
        });
      })
      .catch(() => onTokenRef.current(""));
    return () => {
      cancelled = true;
      const id = widgetIdRef.current;
      const turnstile = getTurnstile();
      if (id && turnstile) turnstile.remove(id);
      widgetIdRef.current = null;
      onTokenRef.current("");
    };
  }, [siteKey]);

  return siteKey ? (
    <div role="group" aria-label="Bot verification" style={{ width: "100%", minHeight: "65px" }}>
      <div ref={containerRef} />
    </div>
  ) : null;
});

export function useTurnstile() {
  const widgetRef = useRef(null);
  const [token, setToken] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return {
    token,
    enabled,
    ready: loaded && (!enabled || token.length > 0),
    reset() {
      setToken("");
      widgetRef.current?.reset();
    },
    requireToken() {
      if (!loaded) return "Verification is still loading. Please wait.";
      return enabled && token.length === 0 ? "Please complete the verification challenge." : null;
    },
    field: (
      <TurnstileWidget
        ref={widgetRef}
        onTokenChange={setToken}
        onEnabledChange={(value) => {
          setEnabled(value);
          setLoaded(true);
        }}
      />
    ),
  };
}
