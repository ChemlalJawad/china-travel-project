const tips = [
  {
    type: 'halal',
    icon: '🕌',
    title: 'Halal a Tokyo',
    body: `<strong>14 restaurants 100% halal</strong> dans notre selection : ramen, tempura, washoku, cuisines afghane, ouzbeke et ouighoure.<br><br>Cherche aussi <em>"Muslim-friendly"</em> — sans porc mais parfois alcool en cuisine.`
  },
  {
    type: 'blue',
    icon: '🗺️',
    title: 'Navigation',
    body: `• <strong>Google Maps</strong> fonctionne parfaitement au Japon<br>• Copie le nom japonais et colle dans Maps<br>• Montre l'adresse en japonais au chauffeur de taxi`
  },
  {
    type: '',
    icon: '🍡',
    title: 'Tabearuki (食べ歩き)',
    body: `<strong>Street food a manger en marchant.</strong><br><br>Zones ideales : Asakusa, Yanaka Ginza, Harajuku, Nakamise-dori.`
  },
  {
    type: 'kissaten',
    icon: '🫖',
    title: 'Kissaten vs Cafe moderne',
    body: `<strong>Kissaten (喫茶店)</strong> = cafes retro annees 60-80, ambiance Showa, cafe siphon, toast epais.<br><br><strong>Cafes modernes</strong> = specialty coffee, latte art, decor Instagram-friendly.`
  },
  {
    type: '',
    icon: '💳',
    title: 'Budget & Paiement',
    body: `• Toujours avoir du <strong>cash (yen)</strong><br>• 7-Eleven ATM accepte les cartes etrangeres<br>• Dejeuner : 800-1500Y · Diner : 2000-5000Y<br>• Wagyu & Kaiseki : 8000Y+ par personne`
  },
  {
    type: 'vegan',
    icon: '📱',
    title: 'Apps utiles',
    body: `• <strong>Tabelog</strong> = TripAdvisor japonais (note /5)<br>• <strong>Google Translate</strong> mode camera pour menus<br>• <strong>HalalNavi</strong> = restos halal certifies<br>• <strong>Hyperdia</strong> = trajets en train optimises`
  },
];

export default function TokyoTipsPage() {
  return (
    <div className="tk-tips-scroll">
      {tips.map((tip, i) => (
        <div key={i} className={`tk-tip-card ${tip.type}`}>
          <div className="tk-tip-emoji">{tip.icon}</div>
          <div className="tk-tip-title">{tip.title}</div>
          <div
            className="tk-tip-body"
            dangerouslySetInnerHTML={{ __html: tip.body }}
          />
        </div>
      ))}
    </div>
  );
}
