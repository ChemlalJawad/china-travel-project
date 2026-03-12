import { halalRestaurants } from '../../../data/cityData';

const cityColors = {
  beijing: '#8B1A1A',
  chongqing: '#C8102E',
  zhangjiajie: '#27AE60',
  shanghai: '#2980B9',
};

const cityLabels = {
  beijing: 'Pekin - Beijing',
  chongqing: 'Chongqing',
  zhangjiajie: 'Zhangjiajie',
  shanghai: 'Shanghai',
};

export default function HalalPanel() {
  return (
    <>
      <div className="halal-intro">
        <h3>Guide Halal</h3>
        <p>
          7 restaurants verifies halal sur les 4 villes du circuit. Cuisine
          ouighoure, turque, indienne et hotpot halal.
        </p>
      </div>

      {Object.entries(halalRestaurants).map(([cityKey, restaurants]) => (
        <div key={cityKey}>
          <div
            style={{
              padding: '16px 16px 8px',
              fontSize: 11,
              color: 'var(--muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            {cityLabels[cityKey]}
          </div>
          <div className="resto-list">
            {restaurants.map((resto, i) => (
              <RestaurantCard
                key={i}
                restaurant={resto}
                cityColor={cityColors[cityKey]}
                cityLabel={cityLabels[cityKey].split(' - ')[0]}
              />
            ))}
          </div>
        </div>
      ))}
      <div style={{ height: 20 }} />
    </>
  );
}

function RestaurantCard({ restaurant, cityColor, cityLabel }) {
  const stars = '★'.repeat(Math.round(parseFloat(restaurant.rating)));

  return (
    <div className="resto-card">
      <div className="resto-top">
        <div>
          <div className="resto-name">{restaurant.name}</div>
          <div className="resto-type">{restaurant.type}</div>
        </div>
        <div className="resto-city-tag" style={{ background: cityColor }}>
          {cityLabel}
        </div>
      </div>
      <div className="resto-rating">
        <span className="stars">{stars}</span>
        <span className="rating-num">{restaurant.rating}</span>
        <span style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 4 }}>
          ({restaurant.reviews} avis)
        </span>
      </div>
      <div className="resto-note">{restaurant.note}</div>
      <div className="resto-features">
        {restaurant.features.map((feature, i) => (
          <span key={i} className="feature-tag">
            {feature}
          </span>
        ))}
      </div>
    </div>
  );
}
