export const navLinks = [
  { label: 'Fonctionnalites', href: '#fonctionnalites' },
  { label: 'Tableau de bord', href: '#dashboard' },
  { label: 'Plateformes', href: '#plateformes' },
  { label: 'Tarifs', href: '#tarifs' },
];

export const platforms = [
  { name: 'Instagram', color: '#E4405F', followers: '12.4K', growth: '+18%' },
  { name: 'Facebook', color: '#1877F2', followers: '8.7K', growth: '+12%' },
  { name: 'LinkedIn', color: '#0A66C2', followers: '5.2K', growth: '+24%' },
  { name: 'X', color: '#FFFFFF', followers: '3.9K', growth: '+9%' },
];

export const features = [
  {
    title: 'Centralisation des comptes',
    description:
      'Connectez Instagram, Facebook, LinkedIn et X en un seul endroit. Gerez tous vos profils sans changer d interface.',
    gradient: 'from-[#007BFF] to-[#40E0D0]',
  },
  {
    title: 'Programmation intelligente',
    description:
      'Planifiez vos publications aux meilleurs horaires. Calendrier visuel et suggestions automatiques inclus.',
    gradient: 'from-[#7B1FA2] to-[#007BFF]',
  },
  {
    title: 'Analyses en temps reel',
    description:
      'Suivez engagement, portee et tendances. Des graphiques clairs pour optimiser chaque contenu publie.',
    gradient: 'from-[#40E0D0] to-[#92FE9D]',
  },
];

export const stats = [
  { value: '50K+', label: 'Publications planifiees' },
  { value: '98%', label: 'Satisfaction client' },
  { value: '4.9', label: 'Note moyenne' },
  { value: '24/7', label: 'Support disponible' },
];

export const chartData = [
  { day: 'Lun', engagement: 65, reach: 45 },
  { day: 'Mar', engagement: 78, reach: 52 },
  { day: 'Mer', engagement: 90, reach: 68 },
  { day: 'Jeu', engagement: 72, reach: 58 },
  { day: 'Ven', engagement: 95, reach: 82 },
  { day: 'Sam', engagement: 88, reach: 75 },
  { day: 'Dim', engagement: 70, reach: 60 },
];

export const scheduledPosts = [
  { platform: 'Instagram', time: '09:00', content: 'Lancement produit etoile', status: 'Planifie' },
  { platform: 'LinkedIn', time: '12:30', content: 'Article sur les tendances 2026', status: 'Planifie' },
  { platform: 'Facebook', time: '18:00', content: 'Live Q&A avec la communaute', status: 'Brouillon' },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: '19',
    description: 'Ideal pour les createurs independants',
    features: ['3 comptes sociaux', '30 publications/mois', 'Analyses de base'],
  },
  {
    name: 'Pro',
    price: '49',
    description: 'Pour les equipes en croissance',
    features: ['10 comptes sociaux', 'Publications illimitees', 'Analyses avancees', 'Collaboration equipe'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '99',
    description: 'Pour les grandes organisations',
    features: ['Comptes illimites', 'API personnalisee', 'Support dedie', 'Rapports sur mesure'],
  },
];

export const footerLinks = {
  produit: ['Fonctionnalites', 'Tarifs', 'Integrations', 'Mises a jour'],
  entreprise: ['A propos', 'Blog', 'Carrieres', 'Contact'],
  legal: ['Mentions legales', 'Confidentialite', 'CGU', 'Cookies'],
};
