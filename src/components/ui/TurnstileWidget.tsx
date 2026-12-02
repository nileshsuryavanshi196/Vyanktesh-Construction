"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onError?: () => void;
  onExpire?: () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement | string,
        params: {
          sitekey: string;
          callback: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
        }
      ) => string;
      reset: (widgetId: string) => void;
    };
    onloadTurnstileCallback?: () => void;
  }
}

export function TurnstileWidget({ onVerify, onError, onExpire }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isTestMode, setIsTestMode] = useState(false);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";

  useEffect(() => {
    // If test key or localhost dummy key
    if (
      !siteKey ||
      siteKey.startsWith("1x00000000000000000000") ||
      siteKey === "dummy" ||
      siteKey === "test"
    ) {
      setIsTestMode(true);
      // Auto-verify with dummy token for frictionless local development
      onVerify("dummy-turnstile-token-local-dev");
      return;
    }

    // Load Turnstile Script
    const scriptId = "cloudflare-turnstile-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const interval = setInterval(() => {
      if (window.turnstile && containerRef.current) {
        clearInterval(interval);
        try {
          window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
            callback: (token: string) => {
              onVerify(token);
            },
            "error-callback": () => {
              if (onError) onError();
            },
            "expired-callback": () => {
              if (onExpire) onExpire();
            },
            theme: "light",
          });
        } catch {
          // If already rendered
        }
      }
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, [siteKey, onVerify, onError, onExpire]);

  if (isTestMode) {
    return (
      <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Cloudflare Turnstile Verified (Local Test Mode Active)</span>
      </div>
    );
  }

  return (
    <div className="flex justify-center my-2">
      <div ref={containerRef} className="cf-turnstile" />
    </div>
  );
}
