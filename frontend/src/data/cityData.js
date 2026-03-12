export const cityData = {
  beijing: {
    name: 'Pekin - Beijing',
    color: '#8B1A1A',
    char: '京',
    dates: '2 - 5 mai - 3 nuits - Vol ~147',
    highlights: [
      'Grande Muraille Mutianyu',
      'Cite Interdite',
      'Hutongs & Lac Houhai',
      "Prince Kung's Palace",
      'Marche Panjiayuan',
      'Sanlitun By Night'
    ],
    halal: [
      'Xinjiang Flavor Yidecun (4.8/5) - Ouighour',
      'Xiting Xiuse Turkish Feast (4.7/5) - Turc'
    ],
    tip: 'Pekin en mai : 20-28C. Billetterie Cite Interdite en ligne obligatoire.'
  },
  chongqing: {
    name: 'Chongqing',
    color: '#C8102E',
    char: '重',
    dates: '5 - 9 mai - 4 nuits - Vol ~60',
    highlights: [
      'Hongya Cave (de nuit !)',
      'Wulong Karst UNESCO',
      'Telepherique Yangtze',
      'Chaotianmen Square',
      'Spectacle Chongqing 1949',
      'Street food epicee'
    ],
    halal: ['Yi Er Gu Bai Halal Hotpot (4.7/5) - Salle de priere dispo !'],
    tip: 'Chongqing = ville 3D ! Les ascenseurs geants et la topographie unique sont un spectacle en eux-memes.'
  },
  zhangjiajie: {
    name: 'Zhangjiajie',
    color: '#27AE60',
    char: '张',
    dates: '9 - 11 mai - 2 nuits - Vol ~60',
    highlights: [
      'Foret Nationale (Avatar)',
      'Grand Canyon + Pont de verre',
      'Tianmen Mountain',
      '999 marches vers le ciel',
      'Telepherique le plus long du monde'
    ],
    halal: ['Muslim Restaurant Wulingyuan (4.6/5) - Seul resto halal du district'],
    tip: "Reserver le pont de verre a l'avance ! Tres prise, les places partent vite meme en dehors des weekends."
  },
  shanghai: {
    name: 'Shanghai',
    color: '#1B4F7A',
    char: '沪',
    dates: '11 - 16 mai - 5 nuits - Vol ~70',
    highlights: [
      'Le Bund (de nuit)',
      'Shanghai Tower',
      'Yu Garden + Yuyuan Bazar',
      'Tianzifang',
      'Xintiandi',
      'Spectacle ERA2'
    ],
    halal: [
      'Kebabs on the Grille (4.0/5) - Indien',
      'Pasha Turkish Restaurant (4.2/5) - Turc'
    ],
    tip: "Ne pas manquer le Maglev (train 431km/h) pour aller a l'aeroport ! Experience unique."
  }
};

export const mapLinks = {
  beijing: 'https://maps.app.goo.gl/Tqp6CWygYzLjM5w58',
  chongqing: 'https://maps.app.goo.gl/qRJkXtKGJSnQjPjb6',
  zhangjiajie: 'https://maps.app.goo.gl/CuVcX8VGT5GxDWsKA',
  shanghai: 'https://maps.app.goo.gl/Vy6S9wRFUG1wPXge8'
};

export const mapIframes = {
  beijing: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193745!2d116.39!3d39.92!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35f05296d4909a45%3A0xde7f1e2b5c6d52bc!2sP%C3%A9kin%2C+Chine!5e0!3m2!1sfr!2sfr!4v1234',
  chongqing: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d200000!2d106.55!3d29.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x368ebba2d1f0d5cf%3A0x5a68ef1d4f6c0e5!2sChongqing%2C+Chine!5e0!3m2!1sfr!2sfr!4v1234',
  zhangjiajie: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d150000!2d110.48!3d29.12!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x368ebba2d1f0d5cf!2sZhangjiajie!5e0!3m2!1sfr!2sfr!4v1234',
  shanghai: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d150000!2d121.47!3d31.23!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35b27040b1f53c33%3A0x4d1aba2a1ab9c48d!2sShanghai%2C+Chine!5e0!3m2!1sfr!2sfr!4v1234'
};

export const halalRestaurants = {
  beijing: [
    {
      name: 'Xinjiang Flavor Yidecun',
      type: 'Cuisine ouighoure - Nouilles etirees',
      rating: '4.8/5',
      reviews: 77,
      note: 'Pres de Wangfujing. Bouillon de boeuf braise legendaire. Personnel accueillant, menu en anglais. Frequente quotidiennement par des voyageurs muslims.',
      features: ['Certifie halal', 'Menu anglais', 'Accessible']
    },
    {
      name: 'Xiting Xiuse Turkish Feast',
      type: 'Cuisine turque - Kebabs',
      rating: '4.7/5',
      reviews: 28,
      note: 'Sanlitun. Meilleure cuisine turque halal de Pekin. Kebab pistache a tester absolument. The turc et kunefe pour le dessert. Decor authentique.',
      features: ['Certifie halal', 'Sanlitun', 'Musique live']
    }
  ],
  chongqing: [
    {
      name: 'Yi Er Gu Bai Halal Hotpot',
      type: 'Hotpot halal - Sichuan',
      rating: '4.7/5',
      reviews: 25,
      note: 'Hotpot halal authentique de Chongqing. Personnel anglophone. The aux dattes rouges offert. Ideal pour rompre le jeune - atmosphere familiale chaleureuse.',
      features: ['Certifie halal', 'Salle de priere', 'Personnel anglophone']
    }
  ],
  zhangjiajie: [
    {
      name: 'Muslim Restaurant Wulingyuan',
      type: 'Ouighour - Brochettes - Barbecue',
      rating: '4.6/5',
      reviews: 35,
      note: "Seul restaurant halal du district Wulingyuan. Gere par une famille ouighoure. Brochettes d'agneau + pommes de terre sautees. Priere possible sur demande.",
      features: ['100% halal', 'Priere possible', '7h-minuit']
    }
  ],
  shanghai: [
    {
      name: 'Kebabs on the Grille',
      type: 'Cuisine indienne halal - Kebabs',
      rating: '4.0/5',
      reviews: 70,
      note: "Quartier People's Square. Currys, naans frais, kebabs juteux. Recommande par les voyageurs muslims a Shanghai. Proprietaire flexible sur le menu.",
      features: ['Certifie halal', "People's Square", 'Cuisine indienne']
    },
    {
      name: 'Pasha Turkish Restaurant',
      type: 'Cuisine turque - Steaks - Shashlik',
      rating: '4.2/5',
      reviews: 141,
      note: 'Rue Nan Chang. Shashlik de boeuf excellent. Egalement boucherie halal sur place. Ambiance intime. Budget ~250 CNY/personne (~32 EUR).',
      features: ['Halal + boucherie', 'Nan Chang Lu', '~32 EUR/pers']
    }
  ]
};
