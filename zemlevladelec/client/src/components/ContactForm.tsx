import { useState } from "react";
import { Link } from "wouter";
import { Checkbox } from "@/components/ui/checkbox";

function formatRuPhone(value: string): string {
  let digits = value.replace(/\D/g, "");

  if (digits.startsWith("8")) {
    digits = "7" + digits.slice(1);
  }
  if (!digits.startsWith("7")) {
    digits = "7" + digits;
  }

  digits = digits.slice(0, 11);
  const local = digits.slice(1);

  if (local.length === 0) return "+7";
  if (local.length <= 3) return `+7 (${local}`;
  if (local.length <= 6) return `+7 (${local.slice(0, 3)}) ${local.slice(3)}`;
  if (local.length <= 8) {
    return `+7 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`;
  }
  return `+7 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8, 10)}`;
}

function isCompleteRuPhone(value: string): boolean {
  return value.replace(/\D/g, "").length === 11;
}

export function ContactForm() {
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();

    if (!isCompleteRuPhone(phone)) {
      setError("Укажите полный номер телефона");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Не удалось отправить заявку");
      }

      form.reset();
      setPhone("");
      setConsent(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка отправки");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 pt-8 border-t border-gray-100"
    >
      <h4 className="text-lg font-semibold mb-2 text-gray-900 tracking-tight">
        Оставить заявку
      </h4>
      <p className="text-gray-600 text-sm leading-relaxed mb-5">
        Заполните форму, и мы перезвоним вам для бесплатной консультации.
      </p>

      <div className="mb-4">
        <label htmlFor="contact-name" className="block text-gray-700 font-medium mb-2 text-sm">
          Ваше имя
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          placeholder="Иван Иванов"
          required
          className="input-field"
        />
      </div>

      <div className="mb-5">
        <label htmlFor="contact-phone" className="block text-gray-700 font-medium mb-2 text-sm">
          Телефон
        </label>
        <input
          id="contact-phone"
          type="tel"
          name="phone"
          value={phone}
          onChange={(e) => setPhone(formatRuPhone(e.target.value))}
          onFocus={() => {
            if (!phone) setPhone("+7");
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && phone.replace(/\D/g, "").length <= 1) {
              e.preventDefault();
            }
          }}
          placeholder="+7 (___) ___-__-__"
          required
          inputMode="tel"
          autoComplete="tel"
          className="input-field"
        />
      </div>

      <div className="flex items-start gap-3 mb-5">
        <Checkbox
          id="contact-consent"
          checked={consent}
          onCheckedChange={(checked) => setConsent(checked === true)}
          className="mt-0.5 border-gray-300 data-[state=checked]:bg-red-900 data-[state=checked]:border-red-900"
        />
        <label htmlFor="contact-consent" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
          Я согласен(а) на{" "}
          <Link href="/privacy" className="text-red-900 hover:underline">
            обработку персональных данных
          </Link>{" "}
          в соответствии с Политикой конфиденциальности
        </label>
      </div>

      {error && <p className="mb-4 text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={!consent || loading}
        className="w-full btn-primary py-3.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-md"
      >
        {loading ? "Отправка..." : "Отправить заявку"}
      </button>

      {submitted && (
        <p className="mt-3 text-sm text-green-700" role="status">
          Заявка отправлена. Мы свяжемся с вами в ближайшее время.
        </p>
      )}
    </form>
  );
}
