const tips = [
  {
    type: 'gold',
    label: 'Budget',
    title: 'Budget approximatif',
    body: 'Vols : ~337 EUR - Hebergement : ~25-60 EUR/nuit - Repas : 5-20 EUR - Activites : 5-60 EUR. Prevoir ~1500-2000 EUR hors vols.',
  },
  {
    type: '',
    label: 'Transport',
    title: 'Transports locaux',
    body: 'Didi (equivalent Uber chinois) fonctionne bien. Metro dans chaque ville ~2-5 CNY. Train haute vitesse inter-villes recommande.',
  },
  {
    type: 'green',
    label: 'Muraille',
    title: 'Grande Muraille',
    body: 'Section Mutianyu conseillee : moins frequentee, mieux conservee. Arriver avant 10h pour les meilleures photos. Toboggan pour descendre !',
  },
  {
    type: 'blue',
    label: 'Pont',
    title: 'Pont de verre Zhangjiajie',
    body: "Reserver a l'avance en ligne, tres demande. Prendre Route B pour l'experience complete (pont + tyrolienne + bateau). Arriver tot !",
  },
  {
    type: '',
    label: 'Cave',
    title: 'Hongya Cave',
    body: "A voir OBLIGATOIREMENT apres 20h quand les lumieres s'allument. Voir aussi depuis le pont Qiansimen pour la vue d'ensemble.",
  },
  {
    type: 'gold',
    label: 'Marche',
    title: 'Marches & Negociation',
    body: 'Panjiayuan (Pekin) : commencer a 20% du prix affiche. Yuyuan (Shanghai) : plus touristique mais belle qualite artisanat. Toujours marchander !',
  },
  {
    type: 'green',
    label: 'Wulong',
    title: 'Wulong Karst',
    body: 'Excursion longue (~58 EUR). Partir tres tot le matin depuis Chongqing. Prevoir chaussures confortables. Site UNESCO epoustouflant.',
  },
  {
    type: '',
    label: 'Show',
    title: 'Spectacles a reserver',
    body: "Chongqing 1949 (~28 EUR, 4.8/5) - ERA2 Shanghai (~40 EUR) - Telecabine Yangtze : attente jusqu'a 2h en heure de pointe.",
  },
];

export default function TipsPanel() {
  return (
    <>
      <div
        style={{
          padding: '16px 16px 8px',
          fontFamily: "'Playfair Display', serif",
          fontSize: 22,
        }}
      >
        Conseils essentiels
      </div>
      <div className="tips-grid" style={{ paddingBottom: 24 }}>
        {tips.map((tip, i) => (
          <TipCard key={i} {...tip} />
        ))}
      </div>
    </>
  );
}

function TipCard({ type, label, title, body }) {
  return (
    <div className={`tip-card ${type}`}>
      <div className="tip-emoji">{label}</div>
      <div className="tip-title">{title}</div>
      <div className="tip-body">{body}</div>
    </div>
  );
}
