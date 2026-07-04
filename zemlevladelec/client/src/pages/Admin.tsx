import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Loader2,
  LogOut,
  RefreshCw,
  Trash2,
} from "lucide-react";
import type { Lead } from "@shared/leads";

const TOKEN_KEY = "admin-token";

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(path, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Ошибка запроса");
  }

  return data as T;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function LoginForm({ onSuccess }: { onSuccess: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<{ token: string }>("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      });
      localStorage.setItem(TOKEN_KEY, data.token);
      onSuccess(data.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка входа");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl border border-gray-100 shadow-lg p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Админ-панель</h1>
        <p className="text-gray-600 mb-6 text-sm">
          Вход для просмотра заявок с сайта
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-gray-700 mb-2">
              Пароль
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />
          </div>
          {error && <p className="text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="w-full btn-primary py-3">
            {loading ? "Вход..." : "Войти"}
          </button>
        </form>
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-900 mt-6">
          <ArrowLeft className="w-4 h-4" />
          На сайт
        </Link>
      </div>
    </div>
  );
}

function AdminDashboard({
  token,
  onLogout,
}: {
  token: string;
  onLogout: () => void;
}) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "new" | "processed">("all");

  const loadLeads = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest<{ leads: Lead[] }>(
        "/api/admin/leads",
        {},
        token
      );
      setLeads(data.leads);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось загрузить заявки");
      if (err instanceof Error && err.message.includes("авториза")) {
        onLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, [token]);

  const updateStatus = async (id: string, status: Lead["status"]) => {
    try {
      const data = await apiRequest<{ lead: Lead }>(
        `/api/admin/leads/${id}`,
        { method: "PATCH", body: JSON.stringify({ status }) },
        token
      );
      setLeads((prev) =>
        prev.map((lead) => (lead.id === id ? data.lead : lead))
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Ошибка обновления");
    }
  };

  const removeLead = async (id: string) => {
    if (!confirm("Удалить заявку?")) return;
    try {
      await apiRequest(`/api/admin/leads/${id}`, { method: "DELETE" }, token);
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Ошибка удаления");
    }
  };

  const handleLogout = async () => {
    try {
      await apiRequest("/api/admin/logout", { method: "POST" }, token);
    } catch {
      /* ignore */
    }
    onLogout();
  };

  const filteredLeads = leads.filter((lead) =>
    filter === "all" ? true : lead.status === filter
  );
  const newCount = leads.filter((lead) => lead.status === "new").length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Заявки с сайта</h1>
            <p className="text-sm text-gray-500">
              Новых: {newCount} · Всего: {leads.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadLeads}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50"
            >
              <RefreshCw className="w-4 h-4" />
              Обновить
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50"
            >
              <LogOut className="w-4 h-4" />
              Выйти
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { key: "all", label: "Все" },
            { key: "new", label: "Новые" },
            { key: "processed", label: "Обработанные" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key as typeof filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === item.key
                  ? "bg-red-900 text-white"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-500">
            <Loader2 className="w-6 h-6 animate-spin mr-2" />
            Загрузка заявок...
          </div>
        ) : error ? (
          <div className="bg-white rounded-xl border border-red-100 p-6 text-red-700">
            {error}
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-10 text-center text-gray-500">
            Заявок пока нет
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${
                          lead.status === "new"
                            ? "bg-red-50 text-red-900"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {lead.status === "new" ? (
                          <>
                            <Circle className="w-3 h-3 fill-current" />
                            Новая
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            Обработана
                          </>
                        )}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(lead.createdAt)}
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold text-gray-900">{lead.name}</h2>
                    <a
                      href={`tel:${lead.phone.replace(/\s/g, "")}`}
                      className="text-red-900 hover:underline mt-1 inline-block"
                    >
                      {lead.phone}
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {lead.status === "new" ? (
                      <button
                        type="button"
                        onClick={() => updateStatus(lead.id, "processed")}
                        className="btn-primary px-4 py-2 text-sm"
                      >
                        Отметить обработанной
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => updateStatus(lead.id, "new")}
                        className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50"
                      >
                        Вернуть в новые
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeLead(lead.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default function AdminPage() {
  const [, setLocation] = useLocation();
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY)
  );

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  if (!token) {
    return <LoginForm onSuccess={setToken} />;
  }

  return (
    <>
      <AdminDashboard token={token} onLogout={handleLogout} />
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <button
          type="button"
          onClick={() => setLocation("/")}
          className="text-sm text-gray-500 hover:text-red-900"
        >
          ← Вернуться на сайт
        </button>
      </div>
    </>
  );
}
