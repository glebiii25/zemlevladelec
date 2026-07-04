import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export function LegalPageLayout({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            На главную
          </Link>
          <span className="font-extrabold text-sm tracking-[0.15em] text-red-900">
            ЗЕМЛЕВЛАДЕЛЕЦ
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
          {title}
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Дата последнего обновления: {updatedAt}
        </p>
        <div className="legal-content space-y-6 text-gray-700 leading-relaxed">
          {children}
        </div>
      </main>
    </div>
  );
}
