import type { LandingContent } from "@/i18n/landing-type";

const img = (name: string) => `/images/landing/qr-link/${name}.jpg`;

const content: LandingContent = {
  seo: {
    title: "QR-Link — QR code pour boutique : réseaux sociaux, boutique en ligne et contact en un scan",
    description:
      "Créez le QR code de votre boutique et la page qu'il ouvre : logo, boutique en ligne, Instagram, TikTok, WhatsApp, téléphone et adresse. Lien court modifiable après impression, export PNG et SVG.",
    keywords: [
      "QR code boutique",
      "QR code réseaux sociaux",
      "QR code Instagram TikTok WhatsApp",
      "page de liens boutique",
      "QR code modifiable après impression",
      "QR code dynamique",
      "générateur QR code Algérie",
      "QR-Link",
    ],
  },
  breadcrumb: { home: "Accueil", products: "Produits", current: "QR-Link" },
  hero: {
    title: "Un QR code qui ouvre",
    highlight: "toute votre boutique en un scan",
    subtitle:
      "QR-Link crée le QR code à imprimer de votre boutique et la page qu'il ouvre sur le téléphone de vos clients : votre logo, votre boutique en ligne, vos réseaux sociaux, votre numéro et votre adresse. Et si une information change, vous la modifiez sans réimprimer.",
    ctaPrimary: "Demander une démo",
    ctaWhatsapp: "Discuter sur WhatsApp",
    ctaBrochure: "Télécharger la brochure (PDF)",
    ctaDemo: "Voir un exemple de page",
    badges: ["Modifiable après impression", "10 réseaux sociaux", "QR code avec votre logo"],
    imageAlt: "Générateur QR-Link sur ordinateur, page boutique sur téléphone et QR code imprimé avec logo",
  },
  modules: {
    eyebrow: "QR code + page boutique",
    title: "Tout ce qu'il faut pour relier vos supports imprimés à votre boutique",
    subtitle:
      "Sur un sac, une étiquette, une vitrine ou une carte de visite, un seul QR code suffit pour que vos clients vous suivent, vous écrivent ou commandent.",
    items: [
      { icon: "store", title: "Page boutique", text: "Logo, nom, description et couleur de votre marque." },
      { icon: "shopping-cart", title: "Boutique en ligne", text: "Un bouton direct vers votre site de vente." },
      { icon: "users", title: "10 réseaux sociaux", text: "Instagram, Facebook, TikTok, WhatsApp, Snapchat…" },
      { icon: "smartphone", title: "Appel en un geste", text: "Le numéro s'affiche et s'appelle d'une touche." },
      { icon: "map-pin", title: "Adresse et itinéraire", text: "L'adresse ouvre directement Google Maps." },
      { icon: "qr-code", title: "Logo dans le QR code", text: "Votre logo au centre, lisible par tous les téléphones." },
      { icon: "palette", title: "Couleurs", text: "Couleur de la page et couleur du QR code." },
      { icon: "download", title: "PNG et SVG", text: "Pour le web, l'impression et les imprimeurs." },
      { icon: "printer", title: "Planche d'impression", text: "De 3 à 15 cm, en plusieurs exemplaires." },
      { icon: "link", title: "Lien court", text: "Infos modifiables sans changer le QR code." },
      { icon: "chart", title: "Compteur de scans", text: "Le nombre de scans de chaque boutique." },
      { icon: "eye", title: "Aperçu en direct", text: "La page telle que vos clients la verront." },
    ],
  },
  problem: {
    title: "Un QR code, et vos clients trouvent tout",
    subtitle:
      "Plutôt que d'imprimer plusieurs liens, ou un QR code qui ne mène qu'à un seul compte, QR-Link regroupe tout votre univers sur une seule page.",
    before: {
      title: "Sans QR-Link",
      items: [
        "Un QR code par réseau social, ou un seul compte mis en avant",
        "Des noms de comptes à recopier à la main",
        "Un numéro qui change, et tous les supports à réimprimer",
        "Aucune idée du nombre de clients qui scannent",
      ],
    },
    after: {
      title: "Avec QR-Link",
      items: [
        "Un seul QR code pour la boutique en ligne, les réseaux et le contact",
        "Des boutons qui ouvrent directement chaque application",
        "Les informations modifiées en ligne, le QR code imprimé reste valable",
        "Le nombre de scans visible pour chaque boutique",
      ],
    },
  },
  spotlights: [
    {
      image: img("creation"),
      imageAlt: "Formulaire de création d'une boutique dans QR-Link et aperçu de la page sur téléphone",
      eyebrow: "01 — Création",
      title: "Votre page boutique en quelques minutes",
      text: "Remplissez quelques champs : QR-Link affiche en direct la page que vos clients verront après le scan.",
      points: [
        "Nom de la boutique et courte description",
        "Logo importé : affiché sur la page et au centre du QR code",
        "Couleur de la boutique pour la page",
        "Lien vers votre boutique en ligne (facultatif)",
        "Aperçu de la page mis à jour à chaque saisie",
      ],
    },
    {
      image: img("reseaux"),
      imageAlt: "Saisie des réseaux sociaux dans QR-Link : Instagram, Facebook, TikTok, WhatsApp et autres",
      eyebrow: "02 — Réseaux sociaux et contact",
      title: "Tous vos comptes derrière un seul scan",
      text: "Indiquez seulement les réseaux que vous utilisez, avec votre identifiant (@maboutique) ou le lien complet : QR-Link crée les bons liens.",
      points: [
        "Instagram, Facebook, TikTok, WhatsApp, Snapchat",
        "YouTube, X (Twitter), Telegram, Pinterest, Threads",
        "Chaque bouton aux couleurs du réseau, avec son icône",
        "Téléphone cliquable pour appeler directement",
        "Adresse qui ouvre l'itinéraire dans Google Maps",
      ],
    },
    {
      image: img("qrcode"),
      imageAlt: "QR code avec logo au centre et réglages d'impression dans QR-Link",
      eyebrow: "03 — QR code et impression",
      title: "Un QR code à votre image, prêt à imprimer",
      text: "Le QR code intègre votre logo au centre, avec un niveau de correction adapté pour rester lisible par tous les téléphones.",
      points: [
        "Logo au centre et couleur du QR code au choix",
        "Téléchargement en PNG ou en SVG (vectoriel, idéal pour l'imprimeur)",
        "Copier le lien ou tester la page en un clic",
        "Planche d'impression : taille de 3 à 15 cm et nombre d'exemplaires",
        "Nom de la boutique au-dessus et texte personnalisé en dessous",
      ],
    },
    {
      image: img("page"),
      imageAlt: "Page boutique QR-Link sur téléphone avec les boutons boutique en ligne, Instagram, Facebook, TikTok et WhatsApp",
      imageAspect: "square",
      eyebrow: "04 — Ce que voient vos clients",
      title: "Une page claire, pensée pour le téléphone",
      text: "Après le scan, vos clients arrivent sur une page à vos couleurs, sans application à installer.",
      points: [
        "Bandeau à la couleur de la boutique et logo bien visible",
        "Bouton « Visiter la boutique en ligne » en premier",
        "Un bouton par réseau social, qui ouvre directement l'application",
        "Appel et itinéraire en une touche",
      ],
    },
    {
      image: img("lien"),
      imageAlt: "QR code imprimé de la boutique et page ouverte sur téléphone après le scan",
      imageAspect: "square",
      eyebrow: "05 — Lien court et suivi",
      title: "Modifiez vos informations sans réimprimer",
      text: "À l'enregistrement, chaque boutique reçoit un lien court et définitif. Le QR code imprimé ne change plus : vous pouvez mettre à jour la page à tout moment.",
      points: [
        "Changement de numéro, de compte ou de boutique en ligne sans réimpression",
        "Plusieurs boutiques gérées depuis un même compte",
        "Page désactivable à tout moment",
        "Nombre de scans affiché pour chaque boutique",
        "Accès protégé par e-mail et mot de passe",
      ],
    },
  ],
  workflow: {
    title: "De la boutique au client, en 6 étapes",
    subtitle: "Créez une fois, imprimez, puis mettez à jour quand vous voulez.",
    steps: ["Infos de la boutique", "Réseaux et contact", "Enregistrement", "Impression", "Scan des clients", "Mises à jour"],
  },
  audiences: {
    title: "Pour qui ?",
    subtitle: "Pour toutes les activités qui impriment des supports et veulent que leurs clients les retrouvent en ligne.",
    items: [
      { icon: "shirt", title: "Boutiques de mode", text: "Sur les sacs, les étiquettes et la vitrine." },
      { icon: "store", title: "Commerces", text: "Au comptoir, sur les tickets et les flyers." },
      { icon: "utensils", title: "Restaurants et cafés", text: "Sur les tables, les menus et les emballages." },
      { icon: "megaphone", title: "Créateurs et marques", text: "Sur les cartes de visite, colis et salons." },
    ],
  },
  faq: {
    title: "Questions fréquentes",
    subtitle: "Tout ce qu'il faut savoir avant de créer le QR code de votre boutique.",
    items: [
      {
        q: "Que se passe-t-il quand un client scanne le QR code ?",
        a: "Il arrive sur la page de votre boutique, dans son navigateur, sans application à installer : logo, description, bouton vers votre boutique en ligne, boutons vers vos réseaux sociaux, téléphone et adresse.",
      },
      {
        q: "Puis-je modifier les informations après avoir imprimé le QR code ?",
        a: "Oui. Une fois la boutique enregistrée, le QR code pointe vers un lien court qui ne change plus. Vous modifiez la page (numéro, comptes, lien de la boutique…) et le QR code déjà imprimé affiche automatiquement la nouvelle version.",
      },
      {
        q: "Quels réseaux sociaux sont pris en charge ?",
        a: "Instagram, Facebook, TikTok, WhatsApp, Snapchat, YouTube, X (Twitter), Telegram, Pinterest et Threads. Vous indiquez votre identifiant ou le lien complet, et seuls les réseaux renseignés apparaissent.",
      },
      {
        q: "Puis-je mettre mon logo dans le QR code ?",
        a: "Oui. Le logo importé s'affiche au centre du QR code et sur la page boutique. Le niveau de correction est ajusté automatiquement pour que le QR code reste lisible.",
      },
      {
        q: "Dans quels formats puis-je télécharger le QR code ?",
        a: "En PNG pour le web et les réseaux, et en SVG, un format vectoriel idéal pour l'imprimeur. QR-Link propose aussi une planche d'impression de 3 à 15 cm, en plusieurs exemplaires.",
      },
      {
        q: "Puis-je gérer plusieurs boutiques ?",
        a: "Oui. Depuis votre compte, vous retrouvez toutes vos boutiques, leur QR code et leur nombre de scans, et vous pouvez désactiver une page à tout moment.",
      },
      {
        q: "Combien coûte QR-Link ?",
        a: "Le tarif est établi sur devis, selon le nombre de boutiques. Contactez-nous pour une démonstration.",
      },
    ],
  },
  cta: {
    title: "Donnez un QR code à votre boutique",
    subtitle: "Un scan, et vos clients retrouvent votre boutique en ligne, vos réseaux et vos coordonnées.",
    primary: "Demander une démo",
    whatsapp: "WhatsApp",
    brochure: "Brochure PDF",
  },
  whatsappMessage: "Bonjour, je souhaite une démonstration de QR-Link pour ma boutique.",
};

export default content;
