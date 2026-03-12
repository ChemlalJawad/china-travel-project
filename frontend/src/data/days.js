export const days = [
  {
    id: 1, city: 'beijing', date: '2 mai', color: '#8B1A1A',
    title: 'Grande Muraille de Mutianyu',
    events: [
      { time: '8:00', name: 'Bus vers Mutianyu', note: 'Bus A/R depuis Dongzhimen ~9. Depart tot pour eviter la foule.', type: 'activity' },
      { time: '10:00', name: 'Grande Muraille', note: 'Section la mieux conservee. Telepherique conseillee. Toboggan pour descendre !', type: 'activity' },
      { time: '14:00', name: 'Retour Pekin', note: 'Pause dejeuner sur place possible.', type: 'activity' },
      { time: '19:00', name: 'Xinjiang Flavor Yidecun', note: 'Halal - Nouilles etirees ouighoures - 4.8/5', type: 'halal' },
      { time: '20:30', name: 'Wangfujing Night Market', note: 'Street food nocturne. Scorpions, brochettes, snacks insolites.', type: 'night' },
    ]
  },
  {
    id: 2, city: 'beijing', date: '3 mai', color: '#8B1A1A',
    title: 'Cite Interdite & Hutongs',
    events: [
      { time: '8:30', name: 'Cite Interdite', note: 'Reserver en avance ~8. Prevoir 3h minimum. Splendeur architecturale absolue.', type: 'activity' },
      { time: '13:00', name: 'Dejeuner hutongs', note: 'Restaurants locaux dans les ruelles pres du lac Houhai.', type: 'activity' },
      { time: '14:00', name: 'Hutongs du lac Houhai', note: 'Balade en pousse-pousse ou a pied. Ruelles historiques de la vieille Pekin.', type: 'activity' },
      { time: '16:30', name: "Prince Kung's Palace", note: 'Jardin imperial magnifique ~5. Adjacent aux hutongs.', type: 'activity' },
      { time: '19:30', name: 'Xiting Xiuse Turkish Feast', note: 'Halal - Meilleure cuisine turque de Pekin - 4.7/5 - Sanlitun', type: 'halal' },
      { time: '21:00', name: 'Sanlitun', note: 'Quartier branche. Bars, concept stores, streetwear.', type: 'night' },
    ]
  },
  {
    id: 3, city: 'beijing', date: '4 mai', color: '#8B1A1A',
    title: 'Marches & Jour libre',
    events: [
      { time: '9:00', name: 'Marche Panjiayuan', note: 'Plus grand marche antiquites de Chine. Jade, objets Mao, vinyles. Negocier x5 !', type: 'market' },
      { time: '12:00', name: 'Dejeuner local', note: 'Food court dans le quartier.', type: 'activity' },
      { time: '14:00', name: 'Exploration libre', note: 'Temple du Ciel possible ~3. Ou repos avant vol.', type: 'activity' },
      { time: '19:00', name: 'Sanlitun / Hutong bars', note: 'Derniere soiree a Pekin. Bars caches dans les hutongs.', type: 'night' },
    ]
  },
  {
    id: 4, city: 'chongqing', date: '5 mai', color: '#C8102E',
    title: 'Arrivee Chongqing + Nuit de feu',
    events: [
      { time: '14:00', name: 'Vol Pekin - Chongqing', note: '~60 - Duree ~3h', type: 'activity' },
      { time: '17:00', name: 'Check-in hotel', note: 'Recommande : quartier Jiefangbei ou Yuzhong.', type: 'activity' },
      { time: '19:00', name: 'Yi Er Gu Bai Hotpot', note: 'Halal - Hotpot halal authentique - 4.7/5 - Salle de priere dispo !', type: 'halal' },
      { time: '20:30', name: 'Hongya Cave', note: 'OBLIGATOIREMENT de nuit ! Maisons sur pilotis illuminees. Voir aussi du pont Qiansimen.', type: 'night' },
    ]
  },
  {
    id: 5, city: 'chongqing', date: '6 mai', color: '#C8102E',
    title: 'Wulong Karst - UNESCO',
    events: [
      { time: '7:00', name: 'Excursion Wulong Karst', note: 'Journee complete ~58. Ponts naturels geants + Fissure Longshuixia. Partir tres tot !', type: 'activity' },
      { time: '18:00', name: 'Retour Chongqing', note: 'Trajet ~2h depuis Wulong.', type: 'activity' },
      { time: '20:00', name: 'Street food epicee', note: 'Jiefangbei Pedestrian Street. Malatang, brochettes, specialites locales.', type: 'night' },
    ]
  },
  {
    id: 6, city: 'chongqing', date: '7-8 mai', color: '#C8102E',
    title: 'Telepherique & Chaotianmen',
    events: [
      { time: '10:00', name: 'Jiefangbei de jour', note: 'Quartier commercial anime. Observer l\'architecture verticale unique de Chongqing.', type: 'activity' },
      { time: '14:00', name: 'Spectacle Chongqing 1949', note: '~28 - Scene 360 - Note 4.8/5 - Reserver a l\'avance.', type: 'activity' },
      { time: '18:00', name: 'Telepherique du Yangtze', note: '~4 - Traversee du fleuve. Prendre de nuit pour la ville illuminee.', type: 'activity' },
      { time: '21:00', name: 'Chaotianmen Square', note: 'Confluence Yangtze + Jialing. Drone show le samedi a 20h30 !', type: 'night' },
    ]
  },
  {
    id: 7, city: 'zhangjiajie', date: '9 mai', color: '#27AE60',
    title: 'Foret Avatar - Wulingyuan',
    events: [
      { time: '7:30', name: 'Zhangjiajie Forest Park', note: 'Journee complete ~30. Les piliers de gres d\'Avatar ! Entrer par la porte Est.', type: 'activity' },
      { time: '12:00', name: 'Repas sur place', note: 'Restaurants dans le parc. Options vegetariennes disponibles.', type: 'activity' },
      { time: '15:00', name: 'Hallelujah Mountains', note: 'Les "montagnes flottantes" les plus celebres. Telecabine Bailong recommandee.', type: 'activity' },
      { time: '19:30', name: 'Muslim Restaurant Wulingyuan', note: 'Halal - Seul resto halal du district - 4.6/5 - Brochettes d\'agneau !', type: 'halal' },
    ]
  },
  {
    id: 8, city: 'zhangjiajie', date: '10-11 mai', color: '#27AE60',
    title: 'Canyon & Tianmen Mountain',
    events: [
      { time: '8:00', name: 'Zhangjiajie Grand Canyon', note: 'Pont de verre + tyrolienne + bateau ~7. Prendre la Route B. Arriver tot !', type: 'activity' },
      { time: '13:00', name: 'Tianmen Mountain', note: 'Plus long telepherique du monde. Passerelle en verre. 999 marches vers le ciel. ~36.', type: 'activity' },
      { time: '17:00', name: 'Diner libre', note: 'Quartier de la ville. Restaurants locaux abordables.', type: 'activity' },
      { time: '20:00', name: 'Vol vers Shanghai', note: 'Ou depart le lendemain matin selon horaire.', type: 'activity' },
    ]
  },
  {
    id: 9, city: 'shanghai', date: '11 mai', color: '#1B4F7A',
    title: 'Arrivee Shanghai + Bund',
    events: [
      { time: '10:00', name: 'Le Bund (de jour)', note: 'Facades coloniales magnifiques. Gratuit. Voir aussi depuis les hauteurs de Pudong.', type: 'activity' },
      { time: '13:00', name: 'Kebabs on the Grille', note: 'Halal - Cuisine indienne - 4.0/5 - People\'s Square', type: 'halal' },
      { time: '17:00', name: 'Oriental Pearl Tower', note: 'Vue panoramique ~25. Ideal au coucher du soleil.', type: 'activity' },
      { time: '20:00', name: 'Le Bund (de nuit)', note: 'Le spectacle de lumieres sur Pudong. Moment magique. Gratuit.', type: 'night' },
      { time: '21:00', name: 'Shanghai Tower', note: 'Ascenseur le plus rapide du monde. Vue nocturne imprenable. ~30.', type: 'activity' },
    ]
  },
  {
    id: 10, city: 'shanghai', date: '12-13 mai', color: '#1B4F7A',
    title: 'Vieille ville & Marches',
    events: [
      { time: '9:00', name: 'Yu Garden', note: 'Jardin Ming ~4. Arriver tot. Magnifique de nuit avec les lumieres.', type: 'activity' },
      { time: '11:00', name: 'Yuyuan Bazaar', note: 'Marche artisanat : soie, jade, the, eventails. Meilleur que Panjiayuan en qualite.', type: 'market' },
      { time: '13:00', name: 'Pasha Turkish Restaurant', note: 'Halal - Turque - 4.2/5 - Shashlik boeuf - ~32/pers', type: 'halal' },
      { time: '15:00', name: 'Tianzifang', note: 'Ruelles de l\'ancienne concession francaise. Galeries, cafes, boutiques vintage.', type: 'activity' },
      { time: '19:00', name: 'Xintiandi', note: 'Architecture shikumen renovee. Bars haut de gamme, restaurants. Soiree.', type: 'night' },
    ]
  },
  {
    id: 11, city: 'shanghai', date: '14-15 mai', color: '#1B4F7A',
    title: 'Lujiazui & Spectacle ERA2',
    events: [
      { time: '10:00', name: 'Lujiazui District', note: 'Skyline futuriste. Les 3 tours emblematiques a admirer. Promenade au bord du fleuve.', type: 'activity' },
      { time: '13:00', name: 'Dejeuner Pudong', note: 'Food courts modernes dans les centres commerciaux Pudong.', type: 'activity' },
      { time: '16:00', name: 'Nanjing Road', note: 'Grande avenue commerciale. Shopping souvenir de qualite.', type: 'activity' },
      { time: '20:00', name: 'ERA2 Acrobaties', note: "Spectacle d'acrobaties + moto - ~40 - Shanghai Circus World - Epoustouflant !", type: 'activity' },
    ]
  },
  {
    id: 12, city: 'shanghai', date: '16 mai', color: '#1B4F7A',
    title: 'Dernier jour & Depart',
    events: [
      { time: '9:00', name: 'Cafe Tianzifang', note: 'Petit-dejeuner dans les ruelles. Derniere balade dans la concession.', type: 'activity' },
      { time: '11:00', name: 'Derniers achats', note: 'Marche aux puces de Dongtai Road si encore ouvert. Souvenirs de qualite.', type: 'market' },
      { time: '14:00', name: 'Maglev vers l\'aeroport', note: 'Train magnetique 431km/h de Longyang Lu - Aeroport Pudong. ~6. Ne pas rater !', type: 'activity' },
      { time: '17:00', name: 'Vol retour', note: 'Bon voyage ! Zaijian !', type: 'activity' },
    ]
  }
];

export const typeColors = {
  halal: '#27AE60',
  market: '#D4A017',
  night: '#8B1A1A',
  activity: '#2980B9'
};
