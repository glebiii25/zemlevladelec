import { useState, useEffect } from "react";
import {
  Home,
  Map as MapIcon,
  Layers,
  Briefcase,
  Scroll,
  Gavel,
  Award,
  ThumbsUp,
  Users,
  MapPin,
  Phone,
  Mail,
  Send,
  ChevronDown,
  ChevronUp,
  Clock,
} from "lucide-react";
import { ContactMap } from "@/components/ContactMap";
import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="text-center mb-16">
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

export default function HomePage() {
  const [revealedElements, setRevealedElements] = useState<Set<number>>(
    new Set()
  );
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll<HTMLElement>("[data-reveal-index]");
      reveals.forEach((element) => {
        const index = Number(element.dataset.revealIndex);
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
          setRevealedElements((prev) => new Set(prev).add(index));
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", handleScroll);
    handleScroll();
    requestAnimationFrame(handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleScroll);
    };
  }, []);

  const RevealDiv = ({
    children,
    index,
    className = "",
  }: {
    children: React.ReactNode;
    index: number;
    className?: string;
  }) => (
    <div
      data-reveal-index={index}
      className={`reveal transition-all duration-700 ease-out ${
        revealedElements.has(index)
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-7"
      } ${className}`}
    >
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <a
            href="#"
            className="font-extrabold text-xl tracking-[0.15em] text-red-900"
          >
            ЗЕМЛЕВЛАДЕЛЕЦ
          </a>
          <div className="hidden md:flex gap-8">
            <a href="#problems" className="nav-link">
              Проблемы
            </a>
            <a href="#services" className="nav-link">
              Услуги
            </a>
            <a href="#advantages" className="nav-link">
              Преимущества
            </a>
            <a href="#faq" className="nav-link">
              FAQ
            </a>
            <a href="#contacts" className="nav-link">
              Контакты
            </a>
          </div>
          <a
            href="tel:+79025266614"
            className="hidden md:inline-flex btn-primary px-6 py-2.5 text-sm"
          >
            Позвонить
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-24 text-center hero-bg">
        <RevealDiv index={0}>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight text-balance max-w-4xl mx-auto">
            Оформим вашу землю без нервов и очередей
          </h1>
        </RevealDiv>
        <RevealDiv index={1}>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed text-pretty">
            Профессиональное решение земельных и имущественных вопросов любой
            сложности: от межевания до регистрации прав в Росреестре.
          </p>
        </RevealDiv>
        <RevealDiv index={2}>
          <a href="#contacts" className="btn-primary px-8 py-4 text-base">
            Получить консультацию
          </a>
        </RevealDiv>
      </section>

      {/* Problems Section */}
      <section id="problems" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <RevealDiv index={3}>
            <SectionHeading title="С какими вопросами к нам приходят" />
          </RevealDiv>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              "Делает ли ваша компания межевание?",
              "Занимаетесь ли вы вводом в эксплуатацию вновь возведенных объектов?",
              "Занимаетесь ли реконструкцией зданий?",
              [
                "Помогаете ли вы в разрешении земельных споров?",
                "Представляете интересы в суде?",
              ],
              "Занимаетесь ли вы приватизацией (оформлением) дачных и других земельных участков?",
              "Занимаетесь ли продажей недвижимости?",
            ].map((problem, i) => (
              <RevealDiv key={i} index={4 + i}>
                <div className="card-problem h-full">
                  {Array.isArray(problem) ? (
                    <div className="space-y-2">
                      {problem.map((line) => (
                        <p key={line} className="text-gray-700 leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-700 leading-relaxed">{problem}</p>
                  )}
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <RevealDiv index={10}>
            <SectionHeading title="Наши услуги" />
          </RevealDiv>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Home,
                title: "Оформление недвижимости",
                desc: "Полный цикл подготовки документов для домов, квартир и коммерческих объектов.",
              },
              {
                icon: MapIcon,
                title: "Земельные участки",
                desc: "Оформление в собственность, аренду, перераспределение и прирезка земель.",
              },
              {
                icon: Layers,
                title: "Межевание и кадастр",
                desc: "Уточнение границ, раздел, объединение участков и постановка на кадастровый учет.",
              },
              {
                icon: Briefcase,
                title: "Сопровождение сделок",
                desc: "Проверка чистоты объекта, подготовка договоров и безопасное проведение купли-продажи.",
              },
              {
                icon: Scroll,
                title: "Оформление наследства",
                desc: "Восстановление сроков, сбор документов и регистрация прав наследников.",
              },
              {
                icon: Gavel,
                title: "Юридические консультации",
                desc: "Разбор сложных ситуаций в области земельного и имущественного права.",
              },
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <RevealDiv key={i} index={11 + i}>
                  <div className="card-service group h-full">
                    <div className="icon-circle">
                      <Icon className="w-7 h-7 text-red-900" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                  </div>
                </RevealDiv>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <RevealDiv index={17}>
            <SectionHeading title="4 шага к вашему результату" />
          </RevealDiv>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                num: 1,
                title: "Заявка",
                desc: "Оставляете заявку или звоните нам для первичного разбора ситуации.",
              },
              {
                num: 2,
                title: "Анализ",
                desc: "Изучаем ваши документы и составляем четкий план действий.",
              },
              {
                num: 3,
                title: "Работа",
                desc: "Берем на себя всю бумажную волокиту и взаимодействие с госорганами.",
              },
              {
                num: 4,
                title: "Результат",
                desc: "Вы получаете готовые документы, подтверждающие ваше право собственности.",
              },
            ].map((step, i) => (
              <RevealDiv key={i} index={18 + i}>
                <div className="relative text-center">
                  {i < 3 && <div className="step-connector" aria-hidden="true" />}
                  <div className="w-12 h-12 bg-red-900 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-5 shadow-md shadow-red-900/20">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="advantages" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <RevealDiv index={22}>
            <SectionHeading title="Почему выбирают нас?" />
          </RevealDiv>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: "26 лет на рынке",
                desc: "У нас солидный стаж работы (26 лет на рынке).",
              },
              {
                icon: ThumbsUp,
                title: "Отличные рекомендации",
                desc: "У нас очень хорошие рекомендации!",
              },
              {
                icon: Users,
                title: "Система «одного окна»",
                desc: "Благодаря правильно подобранной команде специалистов, мы работаем по системе «одного окна» — любую процедуру сделаем за вас.",
              },
            ].map((adv, i) => {
              const Icon = adv.icon;
              return (
                <RevealDiv key={i} index={23 + i}>
                  <div className="text-center p-6 rounded-xl border border-gray-100 transition-all duration-300 hover:border-red-900/15 hover:shadow-sm">
                    <div className="icon-circle mb-4">
                      <Icon className="w-7 h-7 text-red-900" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 tracking-tight">
                      {adv.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{adv.desc}</p>
                  </div>
                </RevealDiv>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <RevealDiv index={31}>
            <SectionHeading title="Часто задаваемые вопросы" />
          </RevealDiv>
          <div className="space-y-3">
            {[
              {
                q: "Сколько времени занимает межевание?",
                a: "В среднем процесс занимает от 2 до 4 недель, включая выезд инженера и подготовку межевого плана.",
              },
              {
                q: "Можно ли оформить землю без личного присутствия?",
                a: "Да, мы работаем по нотариальной доверенности. Вы можете находиться в другом городе, пока мы решаем ваши вопросы.",
              },
              {
                q: "Какие документы нужны для первичной консультации?",
                a: "Возьмите с собой любые имеющиеся документы на объект (договоры, старые свидетельства, выписки) и паспорт.",
              },
              {
                q: "Работаете ли вы со сложными случаями (суды)?",
                a: "Да, мы представляем интересы клиентов в судах по земельным спорам и вопросам признания права собственности.",
              },
              {
                q: "Как узнать, стоит ли мой участок на кадастровом учете?",
                a: "Мы можем проверить это по кадастровой карте или заказать выписку из ЕГРН в течение одного рабочего дня.",
              },
            ].map((item, i) => (
              <RevealDiv key={i} index={32 + i}>
                <div
                  className="faq-item"
                  data-open={activeFaq === i ? "true" : "false"}
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === i ? null : i)
                    }
                    className="w-full py-4 px-5 flex justify-between items-center gap-4 hover:bg-gray-50/80 transition-colors"
                    aria-expanded={activeFaq === i}
                  >
                    <span className="font-semibold text-gray-900 text-left leading-snug">
                      {item.q}
                    </span>
                    {activeFaq === i ? (
                      <ChevronUp className="w-5 h-5 text-red-900 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-red-900 flex-shrink-0" />
                    )}
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      activeFaq === i
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 text-gray-600 leading-relaxed">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <RevealDiv index={37}>
            <SectionHeading title="Свяжитесь с нами" />
          </RevealDiv>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <RevealDiv index={38}>
              <div>
                <h3 className="text-2xl font-semibold mb-8 text-gray-900 tracking-tight">
                  Адреса офисов
                </h3>
                <div className="space-y-2">
                  <div className="contact-card">
                    <MapPin className="w-5 h-5 text-red-900 flex-shrink-0 mt-0.5" />
                    <div className="text-gray-700 space-y-1">
                      <p>г. Уссурийск ул. Ленина 91.</p>
                      <p>
                        г. Уссурийск ул. Ленина 98. Здание ДВ Банка (доп. офис)
                      </p>
                    </div>
                  </div>
                </div>
                <ContactMap />
              </div>
            </RevealDiv>
            <RevealDiv index={39}>
              <div className="bg-white p-8 rounded-xl shadow-lg shadow-gray-200/50 border border-gray-100 h-full">
                <h3 className="text-2xl font-semibold mb-8 text-gray-900 tracking-tight">
                  Телефоны и связь
                </h3>
                <div className="space-y-2">
                  <div className="contact-card">
                    <Phone className="w-5 h-5 text-red-900 flex-shrink-0 mt-0.5" />
                    <div className="text-gray-700 space-y-1">
                      <p>
                        <a href="tel:+79025266614" className="hover:text-red-900">
                          тел. +7902 526 6614 — Евгений
                        </a>
                      </p>
                      <p>
                        <a href="tel:+79025267214" className="hover:text-red-900">
                          +7902 526 7214 — Татьяна
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="contact-card">
                    <Mail className="w-5 h-5 text-red-900 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">
                      <a href="mailto:royall@mail.ru" className="hover:text-red-900">
                        royall@mail.ru
                      </a>
                    </p>
                  </div>
                  <div className="contact-card">
                    <Clock className="w-5 h-5 text-red-900 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">Пн-Пт: 09:00 – 17:00</p>
                  </div>
                  <div className="contact-card">
                    <Send className="w-5 h-5 text-red-900 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">
                      <a
                        href="https://t.me/JonnyDarco"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-red-900"
                      >
                        Telegram: @JonnyDarco
                      </a>
                    </p>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Позвоните или напишите — проконсультируем бесплатно и подскажем,
                    с чего начать оформление.
                  </p>
                  <a href="tel:+79025266614" className="btn-primary w-full py-3.5">
                    Позвонить сейчас
                  </a>
                </div>
                <ContactForm />
              </div>
            </RevealDiv>
          </div>
        </div>
      </section>

      <SiteFooter />

      {/* Telegram Button */}
      <a
        href="https://t.me/JonnyDarco"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в Telegram"
        className="fixed bottom-8 right-8 bg-blue-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-110 hover:shadow-xl transition-all duration-200 z-40"
      >
        <Send className="w-6 h-6" />
      </a>
    </div>
  );
}
