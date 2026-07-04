const OFFICES = [
  {
    label: "ул. Ленина, 91",
    coords: [131.947089, 43.797556] as const,
  },
  {
    label: "ул. Ленина, 98 (ДВ Банк)",
    coords: [131.947712, 43.798112] as const,
  },
];

const MAP_CENTER = [131.947401, 43.797834] as const;

const mapSrc = `https://yandex.ru/map-widget/v1/?ll=${MAP_CENTER[0]}%2C${MAP_CENTER[1]}&z=17&pt=${OFFICES.map((o) => `${o.coords[0]},${o.coords[1]},pm2rdm`).join("~")}&lang=ru_RU`;

export function ContactMap() {
  return (
    <div className="mt-8 space-y-3">
      <div className="rounded-xl overflow-hidden border border-gray-200 h-64 bg-gray-100">
        <iframe
          title="Карта офисов Землевладелец в Уссурийске"
          src={mapSrc}
          width="100%"
          height="100%"
          allowFullScreen
          loading="lazy"
          className="border-0"
        />
      </div>
      <div className="flex flex-wrap gap-3 text-sm">
        {OFFICES.map((office) => (
          <a
            key={office.label}
            href={`https://yandex.ru/maps/?pt=${office.coords[0]},${office.coords[1]}&z=17&l=map`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-900 hover:text-red-800 underline-offset-2 hover:underline"
          >
            Открыть {office.label} в Яндекс Картах
          </a>
        ))}
      </div>
    </div>
  );
}
