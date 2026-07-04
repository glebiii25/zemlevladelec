import { useEffect, useState } from "react";
import { Link } from "wouter";
import { COOKIE_CONSENT_KEY } from "@/lib/legal";

type ConsentValue = "all" | "necessary";

function loadAnalytics() {
  const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
  const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;

  if (
    !endpoint ||
    !websiteId ||
    endpoint.includes("VITE_ANALYTICS") ||
    websiteId.includes("VITE_ANALYTICS")
  ) {
    return;
  }

  if (document.querySelector('script[data-analytics="umami"]')) {
    return;
  }

  const script = document.createElement("script");
  script.defer = true;
  script.src = `${endpoint}/umami`;
  script.dataset.websiteId = websiteId;
  script.dataset.analytics = "umami";
  document.body.appendChild(script);
}

function applyConsent(value: ConsentValue) {
  localStorage.setItem(COOKIE_CONSENT_KEY, value);
  if (value === "all") {
    loadAnalytics();
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY) as ConsentValue | null;

    if (stored === "all") {
      loadAnalytics();
      return;
    }

    if (stored === "necessary") {
      return;
    }

    setVisible(true);
  }, []);

  const acceptAll = () => {
    applyConsent("all");
    setVisible(false);
  };

  const acceptNecessary = () => {
    applyConsent("necessary");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Согласие на использование cookies"
      className="fixed bottom-0 inset-x-0 z-[60] p-4 md:p-6"
    >
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-xl shadow-xl shadow-gray-900/10 p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          <div className="flex-1">
            <p className="font-semibold text-gray-900 mb-1">
              Мы используем cookies
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Необходимые cookies обеспечивают работу сайта. Аналитические cookies
              помогают понять, как посетители используют сайт. Подробнее — в{" "}
              <Link href="/privacy" className="text-red-900 hover:underline">
                Политике конфиденциальности
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <button
              type="button"
              onClick={acceptNecessary}
              className="px-4 py-2.5 text-sm font-medium rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Только необходимые
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="btn-primary px-4 py-2.5 text-sm"
            >
              Принять все
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
