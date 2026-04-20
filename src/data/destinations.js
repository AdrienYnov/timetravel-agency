export const destinations = [
  {
    id: 'paris-1889',
    name: 'Paris 1889',
    epoch: 'Belle Époque',
    year: '1889',
    badge: 'Populaire',
    shortDesc: 'Vivez l\'inauguration de la Tour Eiffel lors de l\'Exposition Universelle.',
    fullDesc: `Plongez au cœur de la Belle Époque parisienne, à l'occasion de l'Exposition Universelle de 1889. 
    Assistez à l'inauguration de la majestueuse Tour Eiffel, chef-d'œuvre de Gustave Eiffel qui domine le paysage parisien. 
    Flânez sur les Champs-Élysées bordés de calèches élégantes, découvrez les cafés littéraires où se croisent artistes et intellectuels, 
    et laissez-vous envoûter par l'atmosphère féerique des lumières de la Ville Lumière à son apogée.`,
    price: '12 500',
    currency: '€',
    duration: '3 jours',
    image: '/images/paris.png',
    video: '/videos/paris.mp4',
    highlights: [
      { icon: '🗼', text: 'Inauguration de la Tour Eiffel' },
      { icon: '🎪', text: 'Exposition Universelle' },
      { icon: '🎨', text: 'Montmartre & les Impressionnistes' },
      { icon: '🍷', text: 'Gastronomie Belle Époque' },
      { icon: '🎭', text: 'Moulin Rouge & cabarets' },
      { icon: '🏛️', text: 'Palais du Trocadéro' },
    ],
    color: '#e8d48b',
    quizScores: { cultural: 2, adventure: 0, elegance: 3, modern: 3, ancient: 0, renaissance: 0, urban: 3, nature: 0, art: 1, monuments: 3, fauna: 0, museums: 1 },
  },
  {
    id: 'cretace',
    name: 'Crétacé',
    epoch: 'Ère Mésozoïque',
    year: '-65 000 000',
    badge: 'Extrême',
    shortDesc: 'Explorez un monde peuplé de dinosaures et de nature préhistorique.',
    fullDesc: `Remontez 65 millions d'années dans le passé pour découvrir la Terre telle qu'elle était durant le Crétacé supérieur. 
    Observez les majestueuses créatures qui dominaient notre planète : le redoutable Tyrannosaurus Rex, les gracieux Ptéranodons planant dans le ciel, 
    et les imposants Tricératops broutant dans les plaines luxuriantes. Traversez des forêts primordiales, admirez des volcans actifs 
    et respirez un air plus pur que jamais. Une aventure au-delà de l'imagination.`,
    price: '18 900',
    currency: '€',
    duration: '2 jours',
    image: '/images/cretace.png',
    video: '/videos/cretace.mp4',
    highlights: [
      { icon: '🦖', text: 'Observation de T-Rex' },
      { icon: '🌋', text: 'Volcans en activité' },
      { icon: '🌿', text: 'Forêts primordiales' },
      { icon: '🦕', text: 'Troupeaux de Tricératops' },
      { icon: '🌅', text: 'Couchers de soleil préhistoriques' },
      { icon: '🧬', text: 'Faune & flore uniques' },
    ],
    color: '#6ee7b7',
    quizScores: { cultural: 0, adventure: 3, elegance: 0, modern: 0, ancient: 3, renaissance: 0, urban: 0, nature: 3, art: 0, monuments: 0, fauna: 3, museums: 0 },
  },
  {
    id: 'florence-1504',
    name: 'Florence 1504',
    epoch: 'Renaissance Italienne',
    year: '1504',
    badge: 'Exclusif',
    shortDesc: 'Rencontrez Michel-Ange et Léonard de Vinci au cœur de la Renaissance.',
    fullDesc: `Voyagez dans la Florence de 1504, berceau de la Renaissance italienne, à l'époque où Michel-Ange achève son David 
    et où Léonard de Vinci peint la Joconde. Déambulez dans les rues pavées bordées de palais somptueux, visitez les ateliers 
    des plus grands maîtres, et admirez le Duomo de Brunelleschi dans toute sa splendeur. Savourez la cuisine toscane 
    dans les tavernes authentiques et imprégnez-vous de l'esprit créatif qui a changé le monde.`,
    price: '15 200',
    currency: '€',
    duration: '4 jours',
    image: '/images/florence.png',
    video: '/videos/florence.mp4',
    highlights: [
      { icon: '🗿', text: 'Le David de Michel-Ange' },
      { icon: '🖼️', text: 'Atelier de Léonard de Vinci' },
      { icon: '⛪', text: 'Duomo de Brunelleschi' },
      { icon: '🍝', text: 'Cuisine toscane authentique' },
      { icon: '🏛️', text: 'Palazzo Vecchio' },
      { icon: '🌉', text: 'Ponte Vecchio médiéval' },
    ],
    color: '#f9a8d4',
    quizScores: { cultural: 1, adventure: 0, elegance: 2, modern: 0, ancient: 0, renaissance: 3, urban: 1, nature: 0, art: 3, monuments: 1, fauna: 0, museums: 3 },
  },
];

export const quizQuestions = [
  {
    question: "Quel type d'expérience recherchez-vous ?",
    options: [
      { icon: '🎨', text: 'Culturelle et artistique', score: 'cultural' },
      { icon: '🌿', text: 'Aventure et nature', score: 'adventure' },
      { icon: '✨', text: 'Élégance et raffinement', score: 'elegance' },
    ],
  },
  {
    question: 'Votre période préférée ?',
    options: [
      { icon: '🏙️', text: 'Histoire moderne (XIXe-XXe siècle)', score: 'modern' },
      { icon: '🌍', text: 'Temps anciens et origines', score: 'ancient' },
      { icon: '📜', text: 'Renaissance et classicisme', score: 'renaissance' },
    ],
  },
  {
    question: 'Vous préférez :',
    options: [
      { icon: '🌆', text: "L'effervescence urbaine", score: 'urban' },
      { icon: '🏞️', text: 'La nature sauvage', score: 'nature' },
      { icon: '🖼️', text: "L'art et l'architecture", score: 'art' },
    ],
  },
  {
    question: 'Votre activité idéale :',
    options: [
      { icon: '🏛️', text: 'Visiter des monuments', score: 'monuments' },
      { icon: '🦋', text: 'Observer la faune', score: 'fauna' },
      { icon: '🎭', text: 'Explorer des musées', score: 'museums' },
    ],
  },
];
