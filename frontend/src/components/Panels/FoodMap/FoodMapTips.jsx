const chinaTips = [
  {
    type: 'halal',
    icon: '🕌',
    title: 'Halal en Chine',
    body: `<strong>Quartiers musulmans</strong> dans chaque grande ville : Niujie (Pekin), Huxi (Shanghai).<br><br>Cherche les restaurants <em>"清真"</em> (qīngzhēn = halal) avec le croissant vert.`
  },
  {
    type: 'blue',
    icon: '📱',
    title: 'Apps indispensables',
    body: `• <strong>Alipay / WeChat Pay</strong> pour payer partout<br>• <strong>Didi</strong> = Uber chinois<br>• <strong>Baidu Maps</strong> fonctionne mieux que Google<br>• <strong>VPN</strong> obligatoire avant le depart !`
  },
  {
    type: '',
    icon: '🏛️',
    title: 'Attractions majeures',
    body: `<strong>Reserver en avance :</strong><br>• Cite Interdite : billets en ligne obligatoires<br>• Pont de verre Zhangjiajie : tres demande<br>• Shanghai Tower : vue spectaculaire`
  },
  {
    type: 'night',
    icon: '🌙',
    title: 'Night spots',
    body: `• <strong>Hongya Cave</strong> (Chongqing) : APRES 20h seulement !<br>• <strong>Le Bund</strong> (Shanghai) : spectacle de lumieres nocturne<br>• <strong>Sanlitun</strong> (Pekin) : quartier branche`
  },
  {
    type: 'marche',
    icon: '🛍️',
    title: 'Marches & Negociation',
    body: `• <strong>Panjiayuan</strong> (Pekin) : commencer a 20% du prix<br>• <strong>Yuyuan Bazaar</strong> (Shanghai) : qualite artisanat<br>• Toujours marchander, sauf prix fixes !`
  },
  {
    type: '',
    icon: '💳',
    title: 'Budget',
    body: `• Repas local : 20-50 CNY (3-7€)<br>• Halal : 40-80 CNY (5-11€)<br>• Attractions : 30-200 CNY<br>• Prevoir du cash en backup`
  },
];

const japanTips = [
  {
    type: 'halal',
    icon: '🕌',
    title: 'Halal au Japon',
    body: `<strong>14 restaurants 100% halal</strong> dans notre selection : ramen, tempura, cuisines afghane, ouzbeke et ouighoure.<br><br>Cherche aussi <em>"Muslim-friendly"</em> — sans porc mais parfois alcool en cuisine.`
  },
  {
    type: 'blue',
    icon: '🗺️',
    title: 'Navigation',
    body: `• <strong>Google Maps</strong> fonctionne parfaitement<br>• Copie le nom japonais et colle dans Maps<br>• Montre l'adresse en japonais au chauffeur de taxi`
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
    body: `<strong>Kissaten (喫茶店)</strong> = cafes retro annees 60-80, cafe siphon, toast epais.<br><br><strong>Cafes modernes</strong> = specialty coffee, latte art, Instagram-friendly.`
  },
  {
    type: '',
    icon: '💳',
    title: 'Budget & Paiement',
    body: `• Toujours avoir du <strong>cash (yen)</strong><br>• 7-Eleven ATM accepte les cartes etrangeres<br>• Dejeuner : 800-1500¥ · Diner : 2000-5000¥<br>• Wagyu & Kaiseki : 8000¥+ par personne`
  },
  {
    type: 'vegan',
    icon: '📱',
    title: 'Apps utiles',
    body: `• <strong>Tabelog</strong> = TripAdvisor japonais<br>• <strong>Google Translate</strong> mode camera<br>• <strong>HalalNavi</strong> = restos halal certifies<br>• <strong>Hyperdia</strong> = trajets en train`
  },
];

export default function FoodMapTips({ country }) {
  const tips = country === 'china' ? chinaTips : japanTips;

  return (
    <div className="fm-tips-scroll">
      {tips.map((tip, i) => (
        <div key={i} className={`fm-tip-card ${tip.type}`}>
          <div className="fm-tip-emoji">{tip.icon}</div>
          <div className="fm-tip-title">{tip.title}</div>
          <div
            className="fm-tip-body"
            dangerouslySetInnerHTML={{ __html: tip.body }}
          />
        </div>
      ))}
    </div>
  );
}
