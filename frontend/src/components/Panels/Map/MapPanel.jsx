import { useState } from 'react';
import { mapIframes } from '../../../data/cityData';

const defaultIframe = 'https://www.google.com/maps/embed?pb=!1m54!1m12!1m3!1d15237766.543!2d108.17!3d31.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m39!3e0!4m5!1s0x35f05296d4909a45%3A0xde7f1e2b5c6d52bc!2sMutianyu+Great+Wall!3m2!1d40.432683!2d116.564006!4m5!1s0x35f0516eda29b745%3A0xde7f1e2b5c6d52bc!2sForbidden+City%2C+Beijing!3m2!1d39.916345!2d116.397155!4m5!1s0x35f051b6ad79a90d%3A0xde7f1e2b5c6d52bc!2sHongyadong%2C+Chongqing!3m2!1d29.562273!2d106.579177!4m5!1s0x368ebba2d1f0d5cf%3A0x6fead36ea63e9dce!2sZhangjiajie+National+Forest+Park!3m2!1d29.315305!2d110.434767!4m5!1s0x35b27040b1f53c33%3A0x4d1aba2a1ab9c48d!2sTianmen+Mountain%2C+Zhangjiajie!3m2!1d29.046809!2d110.482084!4m5!1s0x35b27191b29e6e9d%3A0x4d5aba1ab9c48d!2sThe+Bund%2C+Shanghai!3m2!1d31.240261!2d121.490577!5e0!3m2!1sfr!2sfr!4v1234567890';

const cityButtons = [
  { id: 'beijing', label: 'Pekin', color: '#8B1A1A' },
  { id: 'chongqing', label: 'Chongqing', color: '#C8102E' },
  { id: 'zhangjiajie', label: 'Zhangjiajie', color: '#27AE60' },
  { id: 'shanghai', label: 'Shanghai', color: '#2980B9' },
];

export default function MapPanel() {
  const [iframeSrc, setIframeSrc] = useState(defaultIframe);

  const handleCityClick = (city) => {
    if (mapIframes[city]) {
      setIframeSrc(mapIframes[city]);
    }
  };

  return (
    <div className="map-container">
      <div className="map-frame">
        <iframe
          src={iframeSrc}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="map-legend">
        <LegendItem color="#8B1A1A" label="Pekin" />
        <LegendItem color="#C8102E" label="Chongqing" />
        <LegendItem color="#27AE60" label="Zhangjiajie" />
        <LegendItem color="#2980B9" label="Shanghai" />
        <LegendItem
          color="#27AE60"
          label="Halal"
          style={{
            border: '2px solid white',
            boxShadow: '0 0 0 1px #27AE60'
          }}
        />
      </div>

      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{
          fontSize: 12,
          color: 'var(--muted)',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          marginBottom: 4
        }}>
          Voir sur Google Maps
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {cityButtons.map(city => (
            <button
              key={city.id}
              onClick={() => handleCityClick(city.id)}
              style={{
                background: city.color,
                color: 'white',
                padding: 12,
                borderRadius: 10,
                border: 'none',
                fontSize: 13,
                textAlign: 'center',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <span>{city.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function LegendItem({ color, label, style }) {
  return (
    <div className="legend-item">
      <div className="legend-dot" style={{ background: color, ...style }} />
      {label}
    </div>
  );
}
