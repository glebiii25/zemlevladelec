import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SiteFooter } from "@/components/SiteFooter";
import { LEGAL } from "@/lib/legal";

export default function PrivacyPolicy() {
  return (
    <>
      <LegalPageLayout title="Политика конфиденциальности" updatedAt="4 июля 2026 г.">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">1. Общие положения</h2>
          <p>
            Настоящая Политика конфиденциальности (далее — Политика) определяет порядок
            обработки и защиты персональных данных пользователей сайта {LEGAL.shortName}{" "}
            (далее — Сайт), принадлежащего {LEGAL.companyName} (далее — Оператор).
          </p>
          <p>
            Политика разработана в соответствии с Федеральным законом от 27.07.2006 №
            152-ФЗ «О персональных данных» и иными нормативными актами Российской
            Федерации.
          </p>
          <p>
            Используя Сайт и отправляя данные через формы обратной связи, пользователь
            подтверждает, что ознакомился с настоящей Политикой.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">2. Оператор персональных данных</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>{LEGAL.companyName}</li>
            <li>Адреса: {LEGAL.addresses.join("; ")}</li>
            <li>
              E-mail:{" "}
              <a href={`mailto:${LEGAL.email}`} className="text-red-900 hover:underline">
                {LEGAL.email}
              </a>
            </li>
            <li>
              Телефоны:{" "}
              {LEGAL.phones.map((p) => `${p.number} (${p.label})`).join(", ")}
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            3. Какие данные мы обрабатываем
          </h2>
          <p>Оператор может обрабатывать следующие персональные данные:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>имя;</li>
            <li>номер телефона;</li>
            <li>адрес электронной почты (при обращении по e-mail);</li>
            <li>
              технические данные: IP-адрес, тип браузера, данные cookies и сведения об
              использовании Сайта (при наличии согласия на аналитику).
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            4. Цели обработки персональных данных
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>обработка заявок и обратная связь с пользователями;</li>
            <li>предоставление консультаций по услугам Оператора;</li>
            <li>улучшение работы Сайта и анализ посещаемости (при наличии согласия);</li>
            <li>исполнение требований законодательства Российской Федерации.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            5. Правовые основания обработки
          </h2>
          <p>Обработка персональных данных осуществляется на основании:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>согласия субъекта персональных данных;</li>
            <li>необходимости исполнения договора или преддоговорных отношений;</li>
            <li>требований законодательства Российской Федерации.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            6. Cookies и аналитика
          </h2>
          <p>
            Сайт использует файлы cookies. Необходимые cookies обеспечивают базовую
            работу Сайта. Аналитические cookies применяются только после вашего
            согласия через баннер на Сайте.
          </p>
          <p>
            Вы можете отказаться от аналитических cookies, нажав «Только необходимые» в
            баннере. Это не повлияет на возможность пользоваться основными функциями
            Сайта.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            7. Передача данных третьим лицам
          </h2>
          <p>
            Оператор не передаёт персональные данные третьим лицам, за исключением
            случаев, предусмотренных законодательством Российской Федерации, либо при
            наличии отдельного согласия пользователя.
          </p>
          <p>
            Для работы карты на Сайте могут использоваться сервисы Яндекс.Карт. При
            просмотре карты действуют политики соответствующего сервиса.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            8. Срок хранения данных
          </h2>
          <p>
            Персональные данные хранятся не дольше, чем это необходимо для достижения
            целей обработки, если иной срок не установлен законодательством или
            договором с пользователем.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">9. Права пользователя</h2>
          <p>Пользователь имеет право:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>получать информацию об обработке своих персональных данных;</li>
            <li>требовать уточнения, блокирования или уничтожения данных;</li>
            <li>отозвать согласие на обработку персональных данных;</li>
            <li>обжаловать действия Оператора в уполномоченный орган или суд.</li>
          </ul>
          <p>
            Для реализации прав направьте запрос на{" "}
            <a href={`mailto:${LEGAL.email}`} className="text-red-900 hover:underline">
              {LEGAL.email}
            </a>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            10. Меры по защите данных
          </h2>
          <p>
            Оператор принимает необходимые организационные и технические меры для
            защиты персональных данных от неправомерного доступа, изменения,
            раскрытия или уничтожения.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            11. Изменения Политики
          </h2>
          <p>
            Оператор вправе обновлять настоящую Политику. Актуальная версия всегда
            доступна на данной странице Сайта.
          </p>
        </section>
      </LegalPageLayout>
      <SiteFooter />
    </>
  );
}
