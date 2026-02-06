const destinations = [
  {
    id: 'paris',
    name: 'Paris 1889',
    epoch: 'Belle Époque',
    tagline: 'L\'Exposition Universelle',
    shortDescription:
      'Vivez l\'effervescence de la Belle Époque lors de l\'Exposition Universelle de 1889. Admirez la Tour Eiffel fraîchement érigée et plongez dans le Paris élégant du XIXe siècle.',
    longDescription:
      'Transportez-vous au cœur de Paris en 1889, année de l\'Exposition Universelle qui a vu naître la Tour Eiffel. Déambulez parmi les pavillons grandioses, croisez des Parisiens en tenues d\'époque — redingotes et robes à corset — et découvrez l\'atmosphère unique d\'une ville en pleine révolution industrielle et culturelle. Les premiers éclairages électriques illuminent les boulevards haussmanniens tandis que l\'odeur des croissants frais embaume les terrasses de café.',
    price: '12 500',
    duration: '3 jours',
    highlights: [
      'Inauguration de la Tour Eiffel',
      'Visite des pavillons de l\'Exposition Universelle',
      'Dîner gastronomique à la Galerie des Machines',
      'Promenade en calèche sur les Champs-Élysées',
      'Soirée au Moulin Rouge',
    ],
    images: {
      hero: '/assets/images/paris-hero.png',
      square: '/assets/images/paris-square.png',
      vertical: '/assets/images/paris-vertical.png',
    },
    video: '/assets/videos/paris.mp4',
    color: '#c9a84c',
    gradient: 'from-amber-900/80 to-yellow-900/60',
  },
  {
    id: 'cretaceous',
    name: 'Crétacé',
    epoch: '-65 millions d\'années',
    tagline: 'Les Derniers Jours des Dinosaures',
    shortDescription:
      'Explorez la Terre à l\'ère des dinosaures. Observez des Tyrannosaures et Tricératops dans leur habitat naturel, au milieu de jungles préhistoriques luxuriantes.',
    longDescription:
      'Remontez 65 millions d\'années en arrière pour vivre l\'expérience la plus extrême de notre catalogue. Depuis la sécurité de notre bulle temporelle, observez des Tyrannosaures rex traverser des jungles de fougères géantes, des Ptéranodons survoler des cieux volcaniques et des Tricératops brouter paisiblement dans des prairies primitives. Une atmosphère dense et chaude vous enveloppera dans un monde où la nature règne en maître absolu.',
    price: '18 900',
    duration: '2 jours',
    highlights: [
      'Observation du T-Rex en milieu naturel',
      'Survol en bulle temporelle au-dessus des jungles',
      'Rencontre avec les Tricératops',
      'Coucher de soleil volcanique',
      'Collecte de fossiles (édition limitée)',
    ],
    images: {
      hero: '/assets/images/dino-hero.png',
      square: '/assets/images/dino-square.png',
      vertical: '/assets/images/dino-vertical.png',
    },
    video: '/assets/videos/dino.mp4',
    color: '#6b8f3c',
    gradient: 'from-green-900/80 to-emerald-900/60',
  },
  {
    id: 'florence',
    name: 'Florence 1504',
    epoch: 'Renaissance Italienne',
    tagline: 'L\'Âge d\'Or de l\'Art',
    shortDescription:
      'Immergez-vous dans la Florence de la Renaissance. Croisez Michel-Ange et Botticelli, admirez le Duomo et vivez l\'âge d\'or de l\'art et de l\'humanisme.',
    longDescription:
      'Pénétrez dans la Florence de 1504, berceau de la Renaissance italienne. Flânez dans les rues pavées bordées de palais aux façades d\'ocre et de pierre, visitez les ateliers où Michel-Ange sculpte son David et où Botticelli peint ses chefs-d\'œuvre. Le Duomo de Santa Maria del Fiore domine l\'horizon tandis que le Ponte Vecchio grouille d\'artisans orfèvres. Une atmosphère intellectuelle et artistique unique vous attend dans cette ville qui a révolutionné l\'art occidental.',
    price: '14 200',
    duration: '4 jours',
    highlights: [
      'Visite de l\'atelier de Michel-Ange',
      'Accès privé au Palazzo Vecchio',
      'Traversée du Ponte Vecchio historique',
      'Cours de peinture Renaissance',
      'Banquet florentin au Palazzo Medici',
    ],
    images: {
      hero: '/assets/images/florence-hero.png',
      square: '/assets/images/florence-square.png',
      vertical: '/assets/images/florence-vertical.png',
    },
    video: '/assets/videos/florence.mp4',
    color: '#b45309',
    gradient: 'from-orange-900/80 to-amber-900/60',
  },
]

export default destinations
