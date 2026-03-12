export default function Splash({ visible, onStart }) {
  return (
    <div className={`splash ${!visible ? 'hidden' : ''}`}>
      <div className="splash-char">中国</div>
      <div className="splash-sub">Voyage de Mai</div>
      <div className="splash-date">2 - 16 Mai 2025 - 4 Villes - 14 Jours</div>
      <button className="splash-btn" onClick={onStart}>
        Commencer
      </button>
    </div>
  );
}
