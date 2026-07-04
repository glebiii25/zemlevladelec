import { Link } from "wouter";
import { LEGAL } from "@/lib/legal";

export function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-6 text-sm">
          <Link href="/privacy" className="hover:text-white transition-colors">
            Политика конфиденциальности
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Условия использования
          </Link>
        </div>
        <p className="text-sm leading-relaxed text-center">
          &copy; 2026 {LEGAL.companyName}
        </p>
      </div>
    </footer>
  );
}
