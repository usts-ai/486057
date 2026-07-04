export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Modules", href: "#modules" },
  { label: "SEO", href: "#seo" },
  { label: "IA", href: "#ia" },
  { label: "Parcours", href: "#parcours" },
];

export const features = [
  {
    id: 1,
    title: "Architecture WordPress sur mesure",
    description:
      "Un socle technique propre, un theme proprietaire et des plugins internes optimises pour une scalabilite maximale.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    stat: "100%",
    statLabel: "Code proprietaire",
  },
  {
    id: 2,
    title: "Experience premium mobile-first",
    description:
      "Navigation cinematique, contenus immersifs et parcours utilisateur fluide sur tous les ecrans.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    stat: "3x",
    statLabel: "Engagement mobile",
  },
  {
    id: 3,
    title: "Ecosysteme modulaire V2",
    description:
      "SEO empirique, affiliation, multilingue et assistance IA reunis dans une plateforme evolutive.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    stat: "12+",
    statLabel: "Modules actifs",
  },
];

export const modules = [
  {
    id: "seo",
    title: "Moteur SEO Empirique",
    description:
      "Analyse continue des performances, apprentissage automatique et recommandations d optimisation en temps reel.",
    icon: "seo",
    metrics: [
      { label: "Score SEO", value: 94 },
      { label: "Vitesse", value: 88 },
      { label: "Accessibilite", value: 92 },
    ],
    color: "from-[#00AEEF] to-[#007BFF]",
  },
  {
    id: "ia",
    title: "Assistance IA Augmentee",
    description:
      "Conseiller intelligent pour guider les visiteurs, optimiser les contenus et personnaliser les recommandations.",
    icon: "ia",
    metrics: [
      { label: "Satisfaction", value: 97 },
      { label: "Precision", value: 91 },
      { label: "Reponse", value: 99 },
    ],
    color: "from-[#7B1FA2] to-[#40E0D0]",
  },
  {
    id: "lang",
    title: "Architecture Multilingue",
    description:
      "Gestion native de plusieurs langues avec traduction assistee et contenus localises pour chaque marche.",
    icon: "lang",
    metrics: [
      { label: "Langues", value: 8 },
      { label: "Pages", value: 240 },
      { label: "Couverture", value: 95 },
    ],
    color: "from-[#002D62] to-[#00AEEF]",
  },
  {
    id: "aff",
    title: "Systeme d Affiliation",
    description:
      "Suivi des partenaires, tableaux de bord dedies et reporting avance pour maximiser les conversions.",
    icon: "aff",
    metrics: [
      { label: "Partenaires", value: 156 },
      { label: "Conversions", value: 78 },
      { label: "ROI", value: 86 },
    ],
    color: "from-[#C9A961] to-[#FF6600]",
  },
];

export const seoChartData = [
  { month: "Jan", score: 62, traffic: 45 },
  { month: "Fev", score: 68, traffic: 52 },
  { month: "Mar", score: 74, traffic: 61 },
  { month: "Avr", score: 79, traffic: 70 },
  { month: "Mai", score: 85, traffic: 82 },
  { month: "Jun", score: 94, traffic: 95 },
];

export const workflowSteps = [
  {
    step: 1,
    title: "Audit du MVP",
    description:
      "Evaluation complete de la structure existante, des fonctionnalites et des opportunites de la V2.",
    duration: "Semaine 1-2",
  },
  {
    step: 2,
    title: "Architecture modulaire",
    description:
      "Conception du socle WordPress, definition des roles utilisateurs et des API internes.",
    duration: "Semaine 3-5",
  },
  {
    step: 3,
    title: "Developpement avance",
    description:
      "Creation des moteurs SEO, multilingue et du module d assistance IA avec tests iteratifs.",
    duration: "Semaine 6-10",
  },
  {
    step: 4,
    title: "Deploiement V2",
    description:
      "Mise en production, monitoring des performances et optimisation continue de l experience.",
    duration: "Semaine 11-12",
  },
];

export const aiMessages = [
  {
    role: "user" as const,
    text: "Quel produit recommandez-vous pour un salon contemporain ?",
  },
  {
    role: "ai" as const,
    text: "Je vous suggere la Collection Lumiere — un canape en lin naturel avec finitions artisan francaises, parfait pour un espace epure et raffine.",
  },
  {
    role: "user" as const,
    text: "Optimisez ma page produit pour le SEO.",
  },
  {
    role: "ai" as const,
    text: "Analyse terminee : meta description enrichie, balises schema ajoutees, score SEO passe de 72 a 94. Temps de chargement reduit de 1,2s.",
  },
];

export const footerLinks = {
  navigation: [
    { label: "Accueil", href: "#accueil" },
    { label: "Modules", href: "#modules" },
    { label: "SEO Empirique", href: "#seo" },
    { label: "Assistance IA", href: "#ia" },
  ],
  legal: [
    { label: "Mentions legales", href: "#" },
    { label: "Politique de confidentialite", href: "#" },
    { label: "CGV", href: "#" },
    { label: "Cookies", href: "#" },
  ],
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};
