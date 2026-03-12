import { cityData } from '../../../data/cityData';

const cities = ['beijing', 'chongqing', 'zhangjiajie', 'shanghai'];

export default function Overview({ onCityClick }) {
  const handleCityClick = (cityKey) => {
    const city = cityData[cityKey];
    onCityClick(
      <CityModal city={city} />
    );
  };

  return (
    <>
      <div className="overview-hero">
        <h2>Bonjour, Jawad</h2>
        <p>Ton itineraire complet - 4 villes - 14 jours</p>
        <div className="route-line">
          <RouteCity name="Pekin" dates="2-5 mai" filled />
          <div className="route-connector" />
          <RouteCity name="Chongqing" dates="5-9 mai" filled />
          <div className="route-connector" />
          <RouteCity name="Zhangjiajie" dates="9-11 mai" filled />
          <div className="route-connector" />
          <RouteCity name="Shanghai" dates="11-16 mai" />
        </div>
      </div>

      <div className="section-title">Les villes</div>
      <div className="city-cards">
        {cities.map((cityKey) => {
          const city = cityData[cityKey];
          return (
            <CityCard
              key={cityKey}
              cityKey={cityKey}
              city={city}
              onClick={() => handleCityClick(cityKey)}
            />
          );
        })}
      </div>

      <div className="section-title" style={{ marginTop: 8 }}>
        Infos pratiques
      </div>
      <div className="tips-grid" style={{ paddingBottom: 20 }}>
        <TipCard
          type="gold"
          label="Visa"
          title="Visa Chine"
          body="Visa touristique requis depuis la Belgique. Delai 5-10 jours ouvrables. Prevoir bien a l'avance."
        />
        <TipCard
          type="green"
          label="VPN"
          title="VPN indispensable"
          body="Google, WhatsApp, Instagram bloques. Installer VPN avant le depart. WeChat recommande pour les paiements."
        />
        <TipCard
          type="blue"
          label="Pay"
          title="Paiement"
          body="Alipay ou WeChat Pay pour tout. Lier une carte internationale. Cash en renminbi en backup."
        />
        <TipCard
          label="Meteo"
          title="Meteo Mai"
          body="Pekin 20-28C - Chongqing 25-32C - Zhangjiajie 20-26C - Shanghai 20-28C. Prevoir pluie possible."
        />
      </div>
    </>
  );
}

function RouteCity({ name, dates, filled }) {
  return (
    <div className="route-city">
      <div className={`route-dot ${filled ? 'filled' : ''}`} />
      <div className="route-label">
        <strong>{name}</strong>
        {dates}
      </div>
    </div>
  );
}

function CityCard({ cityKey, city, onClick }) {
  const nightsMap = {
    beijing: '3 nuits',
    chongqing: '4 nuits',
    zhangjiajie: '2 nuits',
    shanghai: '5 nuits',
  };

  const datesMap = {
    beijing: '2 - 5 mai',
    chongqing: '5 - 9 mai',
    zhangjiajie: '9 - 11 mai',
    shanghai: '11 - 16 mai',
  };

  const tagsMap = {
    beijing: [
      { text: 'Grande Muraille' },
      { text: 'Cite Interdite' },
      { text: 'Hutongs', type: 'night' },
      { text: 'Panjiayuan', type: 'market' },
      { text: '2 restos halal', type: 'halal' },
    ],
    chongqing: [
      { text: 'Hongya Cave', type: 'night' },
      { text: 'Wulong Karst' },
      { text: 'Telepherique' },
      { text: 'Hotpot halal', type: 'halal' },
    ],
    zhangjiajie: [
      { text: 'Foret Avatar' },
      { text: 'Tianmen Mountain' },
      { text: 'Pont de verre' },
      { text: 'Restaurant halal', type: 'halal' },
    ],
    shanghai: [
      { text: 'Le Bund', type: 'night' },
      { text: 'Shanghai Tower' },
      { text: 'Yuyuan Bazar', type: 'market' },
      { text: '2 restos halal', type: 'halal' },
    ],
  };

  return (
    <div className={`city-card ${cityKey}-card`} onClick={onClick}>
      <div className="city-card-header" data-char={city.char}>
        <div>
          <div className="city-name">{city.name.split(' - ')[0]}</div>
          <div className="city-dates">{datesMap[cityKey]}</div>
        </div>
        <div className="city-nights">{nightsMap[cityKey]}</div>
      </div>
      <div className="city-card-body">
        <div className="place-tags">
          {tagsMap[cityKey].map((tag, i) => (
            <span
              key={i}
              className={`place-tag ${tag.type || ''}`}
            >
              {tag.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TipCard({ type, label, title, body }) {
  return (
    <div className={`tip-card ${type || ''}`}>
      <div className="tip-emoji">{label}</div>
      <div className="tip-title">{title}</div>
      <div className="tip-body">{body}</div>
    </div>
  );
}

function CityModal({ city }) {
  return (
    <>
      <div
        style={{
          background: city.color,
          margin: '-20px -20px 20px',
          padding: '24px 20px',
          borderRadius: '16px 16px 0 0',
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 24,
            color: 'white',
            marginBottom: 4,
          }}
        >
          {city.name}
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
          {city.dates}
        </div>
      </div>

      <div
        style={{
          fontSize: 12,
          color: 'var(--muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: 10,
        }}
      >
        Incontournables
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          marginBottom: 20,
        }}
      >
        {city.highlights.map((h, i) => (
          <div
            key={i}
            style={{
              padding: '10px 14px',
              background: 'var(--smoke)',
              borderRadius: 8,
              fontSize: 14,
            }}
          >
            {h}
          </div>
        ))}
      </div>

      <div
        style={{
          fontSize: 12,
          color: '#27AE60',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: 10,
        }}
      >
        Halal
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          marginBottom: 20,
        }}
      >
        {city.halal.map((h, i) => (
          <div
            key={i}
            style={{
              padding: '10px 14px',
              background: '#f0faf4',
              border: '1px solid #c0e8d0',
              borderRadius: 8,
              fontSize: 13,
              color: '#1a5c3a',
            }}
          >
            {h}
          </div>
        ))}
      </div>

      <div
        style={{
          background: 'rgba(212,160,23,0.1)',
          borderLeft: '3px solid var(--gold)',
          padding: '12px 14px',
          borderRadius: '0 8px 8px 0',
          fontSize: 13,
          color: 'var(--ink)',
          lineHeight: 1.5,
        }}
      >
        {city.tip}
      </div>
    </>
  );
}
