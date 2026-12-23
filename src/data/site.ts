import {
  BadgeCheck,
  CircleHelp,
  Clapperboard,
  Clock,
  Globe2,
  Headphones,
  MonitorSmartphone,
  ShieldCheck,
  Signal,
  Sparkles,
  Tv,
  Zap
} from "lucide-react";

export const siteConfig = {
  brand: "Mon IPTV Premium",
  domain: "https://moniptvpremium.fr",
  seoTitle: "IPTV Premium France | Abonnement IPTV HD et 4K",
  keyword: "IPTV Premium",
  country: "France",
  ctaPlaceholder: "#contactez-nous",
  whatsapp: "+33756755871",
  email: "contact@moniptvpremium.fr"
};

export function getWhatsAppUrl(message: string) {
  const phone = siteConfig.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { label: "Accueil", href: "/" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Abonnement IPTV", href: "/abonnement-iptv" },
  { label: "Blog", href: "/blog" },
  { label: "A propos", href: "/a-propos-de-nous" },
  { label: "Contact", href: "/contactez-nous" }
];

export const stats = [
  { value: "HD/4K", label: "Qualite image" },
  { value: "24/7", label: "Assistance prevue" },
  { value: "Multi", label: "Appareils" },
  { value: "FR", label: "Experience France" }
];

export const features = [
  {
    icon: Tv,
    title: "Experience TV premium",
    text: "Retrouvez le sport, le cinema, les series et les programmes famille dans une interface claire."
  },
  {
    icon: Signal,
    title: "Lecture fluide",
    text: "Une experience orientee stabilite, en HD ou 4K selon le contenu et votre connexion."
  },
  {
    icon: MonitorSmartphone,
    title: "Tous vos ecrans",
    text: "Regardez sur Smart TV, mobile, tablette, ordinateur ou box connectee, avec 1, 2 ou 3 appareils selon votre pack."
  },
  {
    icon: Headphones,
    title: "Support rassurant",
    text: "Nous vous accompagnons pour choisir votre pack et l'installer sur votre appareil."
  },
  {
    icon: ShieldCheck,
    title: "Prix transparents",
    text: "Les tarifs sont affiches par duree et par nombre d'appareils, pour savoir ce que vous payez avant de commander."
  },
  {
    icon: Sparkles,
    title: "Commande simple",
    text: "Choisissez votre pack, cliquez sur Commander et envoyez votre demande directement sur WhatsApp."
  }
];

export const categories = [
  {
    title: "Sport",
    text: "Evenements, competitions et emissions sportives dans une experience fluide.",
    tone: "red",
    image: "/category-images/sport.jpg",
    alt: "Illustration IPTV premium sport avec lumiere de stade et flux HD"
  },
  {
    title: "Cinema",
    text: "Films, nouveautes et classiques pour vos soirees a la maison.",
    tone: "blue",
    image: "/category-images/cinema.jpg",
    alt: "Illustration IPTV premium cinema avec ecran et ambiance home cinema"
  },
  {
    title: "Series",
    text: "Bibliotheque organisee pour profiter de vos programmes favoris sur tous vos ecrans.",
    tone: "violet",
    image: "/category-images/series.jpg",
    alt: "Illustration IPTV premium series avec bibliotheque de contenus"
  },
  {
    title: "Famille",
    text: "Selections jeunesse, documentaires et contenus generalistes pour le foyer.",
    tone: "cyan",
    image: "/category-images/famille.jpg",
    alt: "Illustration IPTV premium famille sur plusieurs appareils"
  }
];

export const deviceOptions = [
  { value: 1, label: "1 appareil" },
  { value: 2, label: "2 appareils" },
  { value: 3, label: "3 appareils" }
];

export const qualityOptions = [
  {
    value: "basique",
    label: "Basique",
    description: "HD stable",
    features: ["Acces IPTV basique", "Qualite HD selon contenu", "Installation accompagnee", "Support client"]
  },
  {
    value: "premium",
    label: "Premium",
    description: "HD et 4K",
    features: ["Acces IPTV premium", "HD et 4K selon contenu", "Anti-freeze avance", "Support prioritaire"]
  }
];

export const pricingPlans = [
  {
    name: "Pack 1 mois",
    duration: "1 mois",
    prices: {
      basique: { 1: "9.00€", 2: "19.00€", 3: "29.00€" },
      premium: { 1: "25.00€", 2: "55.00€", 3: "79.00€" }
    },
    badge: "Flexible",
    note: "Ideal pour tester",
    highlighted: false
  },
  {
    name: "Pack 3 mois",
    duration: "3 mois",
    prices: {
      basique: { 1: "19.00€", 2: "29.00€", 3: "49.00€" },
      premium: { 1: "49.00€", 2: "89.00€", 3: "139.00€" }
    },
    badge: "Confort",
    note: "Engagement court",
    highlighted: false
  },
  {
    name: "Pack 6 mois",
    duration: "6 mois",
    prices: {
      basique: { 1: "29.00€", 2: "49.00€", 3: "79.00€" },
      premium: { 1: "69.00€", 2: "129.00€", 3: "199.00€" }
    },
    badge: "Avantage",
    note: "Bon equilibre",
    highlighted: false
  },
  {
    name: "Pack 12 mois",
    duration: "12 mois",
    prices: {
      basique: { 1: "49.00€", 2: "89.00€", 3: "129.00€" },
      premium: { 1: "99.00€", 2: "169.00€", 3: "259.00€" }
    },
    badge: "Populaire",
    note: "Meilleur choix",
    highlighted: true
  },
  {
    name: "Pack 24 mois",
    duration: "24 mois",
    prices: {
      basique: { 1: "89.00€", 2: "139.00€", 3: "189.00€" },
      premium: { 1: "169.00€", 2: "269.00€", 3: "399.00€" }
    },
    badge: "Maxi economie",
    note: "Longue duree",
    highlighted: false
  }
];

export const steps = [
  { icon: CircleHelp, title: "Choisir l'offre", text: "Comparez les durees et options depuis la page Tarifs." },
  { icon: Clock, title: "Commander sur WhatsApp", text: "Envoyez votre pack selectionne avec la duree, le nombre d'appareils et le prix." },
  { icon: Zap, title: "Installer simplement", text: "Suivez les consignes d'installation sur votre appareil compatible." }
];

export const faqs = [
  {
    question: "Qu'est-ce qu'un IPTV premium ?",
    answer:
      "Un IPTV premium designe une offre de television par internet orientee qualite, stabilite, compatibilite multi-appareils et accompagnement client."
  },
  {
    question: "Les prix sont-ils definitifs ?",
    answer:
      "Oui. Les cartes affichent les tarifs Basique et Premium selon la duree choisie et le nombre d'appareils."
  },
  {
    question: "Quels appareils sont compatibles ?",
    answer:
      "Smart TV, mobile, tablette, ordinateur, box TV et navigateur compatible. Vous pouvez choisir un pack pour 1, 2 ou 3 appareils."
  },
  {
    question: "Comment contacter le service ?",
    answer:
      "Vous pouvez utiliser les boutons Commander ou le bouton WhatsApp flottant pour envoyer directement votre demande."
  }
];

export const devices = ["Smart TV", "Mobile", "Tablette", "Ordinateur", "Box TV", "Navigateur"];

export const blogPosts = [
  {
    title: "Comment choisir un IPTV premium en France",
    excerpt: "Les criteres essentiels: stabilite, qualite, compatibilite, support et transparence.",
    tag: "Guide"
  },
  {
    title: "Installer une application IPTV sur vos appareils",
    excerpt: "Les etapes essentielles, expliquees sans vocabulaire technique inutile.",
    tag: "Installation"
  },
  {
    title: "Qualite HD et 4K: ce qui compte vraiment",
    excerpt: "Debit internet, appareil compatible et serveur stable: les bases d'une bonne experience.",
    tag: "Qualite"
  }
];

export const trustBullets = [
  "Packs de 1 a 24 mois",
  "1, 2 ou 3 appareils au choix",
  "Tarifs affiches avant de commander",
  "Commande et contact sur WhatsApp"
];

export const aboutValues = [
  { icon: BadgeCheck, title: "Clarte", text: "Une presentation simple des offres et des limites, sans jargon inutile." },
  { icon: Globe2, title: "Ouverture", text: "Une experience adaptee aux usages modernes et aux appareils du quotidien." },
  { icon: Clapperboard, title: "Confort", text: "Une navigation premium pour trouver vite les informations importantes." }
];
