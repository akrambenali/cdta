import type { LandingContent } from "@/i18n/landing-type";

const img = (name: string) => `/images/landing/etabib/${name}.jpg`;

const content: LandingContent = {
  seo: {
    title: "eTabib — Logiciel de gestion de cabinet médical en Algérie",
    description:
      "Salle d'attente, agenda, dossier patient, consultation, ordonnances bilingues FR/AR, demandes d'examens, certificats, rappels WhatsApp, caisse et statistiques. eTabib fonctionne sur le PC du cabinet, même sans Internet.",
    keywords: [
      "logiciel cabinet médical",
      "logiciel médecin Algérie",
      "logiciel de gestion de cabinet médical",
      "dossier patient informatisé",
      "logiciel ordonnance",
      "agenda médical",
      "logiciel médecin généraliste",
      "CNAS Chifa",
      "eTabib",
    ],
  },
  breadcrumb: { home: "Accueil", products: "Produits", current: "eTabib" },
  hero: {
    title: "Le logiciel du cabinet médical,",
    highlight: "de la salle d'attente à l'ordonnance",
    subtitle:
      "eTabib réunit la salle d'attente, l'agenda, les dossiers patients, la consultation, les ordonnances, les examens, les certificats, les rappels et la caisse. Il fonctionne sur le PC du cabinet, même sans Internet, et le médecin, la secrétaire, une tablette ou un téléphone peuvent l'utiliser en même temps.",
    ctaPrimary: "Demander une démo",
    ctaWhatsapp: "Discuter sur WhatsApp",
    ctaBrochure: "Télécharger la brochure (PDF)",
    badges: ["Fonctionne sans Internet", "Ordonnances en français et en arabe", "Médecin et secrétariat"],
    imageAlt: "Tableau de bord eTabib avec la salle d'attente, ordonnance imprimée et version mobile",
  },
  modules: {
    eyebrow: "Tout le cabinet",
    title: "Tout ce dont le cabinet a besoin, au même endroit",
    subtitle:
      "Un logiciel simple, pensé pour le quotidien d'un cabinet médical en Algérie : moins de papier, moins de ressaisie, plus de temps pour les patients.",
    items: [
      { icon: "users", title: "Salle d'attente", text: "Patients par ordre d'arrivée, avec ou sans rendez-vous." },
      { icon: "calendar-x", title: "Agenda", text: "Vue jour et semaine, statut de chaque rendez-vous." },
      { icon: "folder", title: "Dossier patient", text: "Antécédents, traitements, CNAS/CASNOS et n° Chifa." },
      { icon: "heart-pulse", title: "Constantes", text: "Poids, taille, IMC automatique, TA, pouls, T°, glycémie." },
      { icon: "stethoscope", title: "Consultation", text: "Examen, diagnostic et conduite à tenir sur un écran." },
      { icon: "pill", title: "Ordonnances", text: "Autocomplétion, renouvellement en un clic, A5 FR/AR." },
      { icon: "flask", title: "Demandes d'examens", text: "Bilans biologiques et imagerie à cocher." },
      { icon: "file-text", title: "Certificats", text: "Arrêt de travail, sport, dispense, orientation…" },
      { icon: "message", title: "Rappels", text: "Rappel du rendez-vous par WhatsApp ou SMS." },
      { icon: "banknote", title: "Caisse", text: "Encaissements en DA, totaux et export Excel." },
      { icon: "chart", title: "Statistiques", text: "Consultations, recettes, diagnostics, médicaments." },
      { icon: "database-backup", title: "Sauvegardes", text: "Automatiques à chaque démarrage." },
    ],
  },
  problem: {
    title: "Fini les registres et les ordonnances écrites à la main",
    subtitle:
      "eTabib remplace le cahier de rendez-vous, les fiches cartonnées et le carnet de recettes par un seul outil, rapide à prendre en main.",
    before: {
      title: "Sans eTabib",
      items: [
        "Rendez-vous notés dans un cahier, patients appelés au hasard",
        "Fiches papier à retrouver, historique incomplet",
        "Ordonnances réécrites à chaque renouvellement",
        "Allergies oubliées dans un coin du dossier",
        "Recettes du jour comptées à la main",
      ],
    },
    after: {
      title: "Avec eTabib",
      items: [
        "Salle d'attente par ordre d'arrivée et agenda partagé avec la secrétaire",
        "Tout l'historique du patient en un clic",
        "Ordonnance renouvelée et imprimée en quelques secondes",
        "Alerte allergies visible partout dans le dossier",
        "Recettes du jour et du mois calculées automatiquement",
      ],
    },
  },
  spotlights: [
    {
      image: img("accueil"),
      imageAlt: "Accueil eTabib : salle d'attente, rendez-vous du jour et recettes",
      eyebrow: "01 — Accueil",
      title: "La journée du cabinet sous les yeux",
      text: "Dès l'ouverture, le médecin voit qui attend, qui est en consultation et les rendez-vous à venir.",
      points: [
        "Salle d'attente par ordre d'arrivée, avec les constantes déjà prises",
        "Rendez-vous du jour : arrivé, consulter, absent en un clic",
        "Recette du jour et du mois",
        "Ajout rapide d'un patient venu sans rendez-vous",
        "Recherche d'un patient par nom, téléphone ou numéro de dossier",
      ],
    },
    {
      image: img("agenda"),
      imageAlt: "Agenda eTabib en vue semaine et sur téléphone",
      eyebrow: "02 — Agenda",
      title: "Des rendez-vous organisés, sans cahier",
      text: "L'agenda affiche la journée et la semaine. La secrétaire prend un rendez-vous pour un patient existant ou nouveau en une seule étape.",
      points: [
        "Vue jour et semaine, nombre de rendez-vous par jour",
        "Nouveau patient créé directement depuis le rendez-vous",
        "Motif de la visite noté à la prise de rendez-vous",
      ],
      stepsTitle: "Statuts d'un rendez-vous",
      steps: ["Prévu", "En salle d'attente", "En consultation", "Terminé", "Absent", "Annulé"],
    },
    {
      image: img("dossier"),
      imageAlt: "Dossier patient eTabib avec historique des consultations et alerte allergie",
      eyebrow: "03 — Dossier patient",
      title: "Tout le patient, en un seul dossier",
      text: "Chaque patient a un dossier complet, avec l'historique de ses consultations, ordonnances, certificats, examens, documents et paiements.",
      points: [
        "Identité, téléphone, wilaya, groupe sanguin",
        "CNAS / CASNOS et numéro Chifa",
        "Antécédents et traitement au long cours",
        "Allergies affichées en alerte, partout dans le dossier",
        "Pièces jointes : PDF, photos, scans d'analyses ou de radios",
      ],
    },
    {
      image: img("consultation"),
      imageAlt: "Écran de consultation eTabib : constantes, examen, diagnostic, ordonnance et honoraires",
      eyebrow: "04 — Consultation",
      title: "Toute la consultation sur un seul écran",
      text: "Constantes, examen, diagnostic, ordonnance, encaissement et prochain rendez-vous : le médecin remplit tout sans changer de page.",
      points: [
        "Constantes prises en salle d'attente reprises automatiquement",
        "IMC calculé automatiquement",
        "Dernière consultation et antécédents affichés à côté",
        "Honoraires et mode de paiement enregistrés en même temps",
        "Prochain rendez-vous fixé avant que le patient ne parte",
      ],
    },
    {
      image: img("ordonnance"),
      imageAlt: "Ordonnance A5 imprimée par eTabib avec en-tête en français et en arabe",
      imageAspect: "square",
      eyebrow: "05 — Ordonnances",
      title: "Une ordonnance claire, imprimée en quelques secondes",
      text: "Les médicaments et les posologies se complètent automatiquement au fil de la saisie, et une ordonnance se renouvelle en un clic.",
      points: [
        "Autocomplétion des médicaments et des posologies",
        "Renouvellement d'une ancienne ordonnance en un clic",
        "Impression A5 avec en-tête en français et en arabe",
        "Recommandations imprimées sous l'ordonnance",
      ],
    },
    {
      image: img("examens"),
      imageAlt: "Demande d'examens eTabib : bilan biologique et imagerie à cocher",
      eyebrow: "06 — Demandes d'examens",
      title: "Le bon de bilan, à cocher",
      text: "Les examens les plus courants sont listés par catégorie : il suffit de cocher, puis d'imprimer le bon.",
      points: [
        "Biologie : FNS, glycémie, HbA1c, bilan lipidique, TSH, sérologies…",
        "Imagerie : radio, échographie, scanner…",
        "Renseignements cliniques et autres examens libres",
        "Impression A5 et saisie des résultats dans le dossier",
      ],
    },
    {
      image: img("certificat"),
      imageAlt: "Rédaction d'un certificat d'arrêt de travail dans eTabib",
      eyebrow: "07 — Certificats",
      title: "Des certificats pré-rédigés et modifiables",
      text: "Choisissez le type de document : le texte se rédige tout seul avec les informations du patient, et reste modifiable avant l'impression.",
      points: [
        "Arrêt de travail, avec dates calculées automatiquement",
        "Bonne santé, aptitude au sport, dispense scolaire",
        "Lettre d'orientation et certificat libre",
      ],
    },
    {
      image: img("rappels"),
      imageAlt: "Rappels de rendez-vous eTabib avec envoi par WhatsApp ou SMS",
      eyebrow: "08 — Rappels",
      title: "Moins d'absences grâce aux rappels",
      text: "La veille, eTabib liste les rendez-vous du lendemain avec un message de rappel déjà rédigé.",
      points: [
        "Envoi du rappel en un clic par WhatsApp ou par SMS",
        "Message type modifiable dans les paramètres",
        "Suivi des rappels déjà envoyés",
      ],
    },
    {
      image: img("caisse"),
      imageAlt: "Caisse et statistiques eTabib : encaissements, recettes et diagnostics fréquents",
      eyebrow: "09 — Caisse et statistiques",
      title: "Les comptes du cabinet, sans calculatrice",
      text: "Chaque encaissement est enregistré en DA. Le médecin suit ses recettes et l'activité du cabinet mois par mois.",
      points: [
        "Filtres jour, semaine, mois, année et totaux par mode de paiement",
        "Encaissement manuel et export Excel (CSV)",
        "Consultations et recettes par mois",
        "Diagnostics et médicaments les plus fréquents",
      ],
    },
    {
      image: img("mobile"),
      imageAlt: "eTabib sur téléphone : accueil, agenda et dossier patient",
      eyebrow: "10 — Sur tous les appareils",
      title: "Au bureau, à l'accueil ou sur tablette",
      text: "Le PC du cabinet sert de serveur : la secrétaire, le médecin, une tablette ou un téléphone utilisent eTabib en même temps depuis un navigateur, sur le réseau du cabinet.",
      points: [
        "Interface adaptée à l'ordinateur, à la tablette et au téléphone",
        "Plusieurs postes en même temps sur le réseau local",
        "Accès à distance possible avec la base en ligne",
      ],
    },
  ],
  workflow: {
    title: "Le parcours du patient, de bout en bout",
    subtitle: "Chaque étape alimente la suivante, sans ressaisie.",
    steps: ["Rendez-vous", "Salle d'attente", "Constantes", "Consultation", "Ordonnance", "Encaissement", "Rappel"],
  },
  cards: {
    title: "Installé au cabinet, prêt même sans Internet",
    subtitle: "eTabib s'adapte au cabinet : en local sur un PC Windows, en réseau, ou avec une base en ligne.",
    items: [
      { icon: "wifi-off", title: "Sans Internet", text: "Tout fonctionne en local sur le PC du cabinet." },
      { icon: "network", title: "En réseau", text: "Secrétariat, tablette et téléphone connectés au même PC." },
      { icon: "refresh", title: "Synchronisation en option", text: "Base en ligne : on continue pendant une coupure, tout part au retour." },
      { icon: "database-backup", title: "Sauvegardes", text: "Copie automatique à chaque démarrage, 30 conservées, restauration possible." },
    ],
  },
  audiences: {
    title: "Chacun son espace",
    subtitle: "Deux rôles, pour que la secrétaire travaille sans accéder au contenu médical.",
    items: [
      {
        icon: "stethoscope",
        title: "Médecin",
        text: "Accès complet : consultations, ordonnances, examens, certificats, documents, caisse et statistiques.",
      },
      {
        icon: "users",
        title: "Secrétariat",
        text: "Patients, agenda, salle d'attente, prise des constantes, rappels et encaissement, sans le contenu médical ni la caisse.",
      },
    ],
  },
  faq: {
    title: "Questions fréquentes",
    subtitle: "Tout ce qu'il faut savoir avant d'équiper votre cabinet avec eTabib.",
    items: [
      {
        q: "Faut-il une connexion Internet ?",
        a: "Non. eTabib fonctionne en local sur le PC du cabinet. Internet n'est nécessaire qu'une fois, à l'installation, ou si vous choisissez la synchronisation avec une base en ligne.",
      },
      {
        q: "Peut-on l'utiliser sur plusieurs postes ?",
        a: "Oui. Le PC du cabinet sert de serveur : depuis un autre ordinateur, une tablette ou un téléphone connecté au même réseau, il suffit d'ouvrir son adresse dans le navigateur. Le médecin et la secrétaire travaillent en même temps.",
      },
      {
        q: "Que peut voir la secrétaire ?",
        a: "Le rôle Secrétariat gère les patients, l'agenda, la salle d'attente, la prise des constantes, les rappels et l'encaissement depuis la fiche patient, sans accès au contenu médical, à la caisse ni aux recettes.",
      },
      {
        q: "Les ordonnances sont-elles en arabe ?",
        a: "Les ordonnances, demandes d'examens et certificats sont imprimés au format A5 avec un en-tête en français et en arabe (nom du médecin, spécialité, adresse).",
      },
      {
        q: "Mes données sont-elles sauvegardées ?",
        a: "Oui. Une sauvegarde est faite automatiquement à chaque démarrage (les 30 dernières sont conservées). Vous pouvez aussi télécharger une sauvegarde à tout moment et la restaurer. Nous recommandons d'en copier régulièrement une sur une clé USB.",
      },
      {
        q: "Peut-on consulter les dossiers depuis chez soi ?",
        a: "Oui, en option : eTabib peut se synchroniser avec une base en ligne. Le cabinet continue de fonctionner pendant les coupures, et la version en ligne permet d'accéder aux dossiers à distance.",
      },
      {
        q: "Et la confidentialité des données de santé ?",
        a: "Par défaut, toutes les données restent sur le PC du cabinet. L'accès est protégé par identifiant et mot de passe, et les documents joints ne sont consultables que par le médecin. Pour un hébergement en ligne, la loi n° 18-07 sur la protection des données personnelles encadre le traitement des données de santé : nous vous accompagnons dans ce choix.",
      },
      {
        q: "Combien coûte eTabib ?",
        a: "Le tarif est établi sur devis, selon le nombre de postes et le mode d'installation (local, réseau ou en ligne). Contactez-nous pour une démonstration.",
      },
    ],
  },
  cta: {
    title: "Équipez votre cabinet avec eTabib",
    subtitle: "Moins de papier, moins de ressaisie, plus de temps pour vos patients.",
    primary: "Demander une démo",
    whatsapp: "WhatsApp",
    brochure: "Brochure PDF",
  },
  whatsappMessage: "Bonjour, je souhaite une démonstration du logiciel eTabib pour mon cabinet médical.",
};

export default content;
