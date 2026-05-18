// Cyber Review — chapters data
// Content is sourced from CYBER_REVIEW_DATA.md (single source of truth).
// Structure per chapter: id, title, icon, objective, steps[], quiz[], recap{}
// Each step can include rich content blocks (paragraphs, lists, concept blocks)
// with inline "tooltip" hints attached to specific technical terms.

export const generalContext = {
  subject:
    "Cybersécurité — Protection des données, identité numérique, cryptographie et infrastructures de confiance.",
  objective:
    "Maîtriser les concepts fondamentaux de la sécurité des systèmes d'information pour l'épreuve du BTS SIO. Ce programme couvre la réglementation (RGPD), l'identité numérique, la preuve électronique, les mécanismes cryptographiques et les infrastructures à clés publiques (PKI).",
  organization: "5 chapitres progressifs, du cadre juridique aux outils techniques.",
  intro:
    "Cyber Review est un compagnon de révisions pour les étudiants de BTS SIO. À travers 5 chapitres progressifs, on parcourt l'essentiel de la cybersécurité — du cadre juridique du RGPD aux outils cryptographiques. Chaque chapitre est découpé en étapes, ponctué d'astuces d'examen, puis validé par un quiz.",
}

export const chapters = [
  // ============================================================
  // CHAPITRE 1 — RGPD
  // ============================================================
  {
    id: 1,
    slug: 'rgpd',
    icon: 'Shield',
    title: 'RGPD et Protection des Données',
    objective:
      "Comprendre le cadre réglementaire du RGPD et ses implications pour la gestion des données personnelles dans les systèmes d'information.",
    steps: [
      {
        title: 'Finalités des traitements',
        blocks: [
          {
            type: 'paragraph',
            text: "Le RGPD (Règlement Général sur la Protection des Données) encadre la gestion des données personnelles au sein de l'Union Européenne.",
            tooltips: [
              {
                term: 'RGPD',
                tip: "Entré en vigueur le 25 mai 2018. S'applique à toute organisation traitant des données de résidents de l'UE, même si l'entreprise est hors UE.",
              },
            ],
          },
          {
            type: 'paragraph',
            text: "Principe fondamental : Chaque traitement de données (par exemple : étude de marché, gestion de clientèle, newsletter) doit reposer sur une base légale claire et explicite.",
            bold: ['Principe fondamental', 'base légale'],
            tooltips: [
              {
                term: 'base légale',
                tip: "Piège d'examen : le consentement n'est qu'UNE des 6 bases légales. Un contrat ou une obligation légale peuvent aussi justifier un traitement.",
              },
            ],
          },
          {
            type: 'list',
            title: 'Les 6 bases légales possibles',
            items: [
              'Le consentement de la personne concernée',
              "L'exécution d'un contrat",
              "L'obligation légale",
              'La sauvegarde des intérêts vitaux',
              "L'exécution d'une mission d'intérêt public",
              "L'intérêt légitime du responsable de traitement",
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "La base légale la plus courante en contexte web est le consentement, qui doit être libre, spécifique, éclairé et univoque.",
            tooltips: [
              {
                term: 'consentement',
                tip: "Mnémo : LSEU — Libre, Spécifique, Éclairé, Univoque. Si l'une des 4 conditions manque, le consentement est invalide.",
              },
            ],
          },
        ],
      },
      {
        title: 'Droits des utilisateurs',
        blocks: [
          {
            type: 'paragraph',
            text: "Le RGPD confère aux utilisateurs un ensemble de droits fondamentaux sur leurs données personnelles.",
          },
          {
            type: 'definitionList',
            items: [
              {
                term: "Droit d'accès",
                def: "L'utilisateur peut demander quelles données sont détenues sur lui.",
              },
              {
                term: 'Droit de rectification',
                def: "L'utilisateur peut faire corriger des données inexactes.",
              },
              {
                term: "Droit à l'effacement",
                def: "Aussi appelé droit à l'oubli : l'utilisateur peut demander la suppression de ses données.",
                tooltip:
                  "Le droit à l'effacement n'est pas absolu : il peut être limité par une obligation légale de conservation (factures, logs, etc.).",
              },
              {
                term: 'Droit à la portabilité',
                def: "L'utilisateur peut récupérer ses données dans un format structuré (souvent JSON, CSV).",
              },
              {
                term: "Droit d'opposition",
                def: "L'utilisateur peut s'opposer à un traitement (notamment le profilage ou la prospection).",
              },
              {
                term: 'Retrait du consentement',
                def: "L'utilisateur peut retirer son consentement à tout moment, aussi facilement qu'il l'a donné.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Le responsable de traitement doit mettre en place une procédure de suppression effective et répondre aux demandes dans un délai d'un mois maximum.",
            bold: ["un mois maximum"],
            tooltips: [
              {
                term: 'un mois maximum',
                tip: "Délai prolongeable de 2 mois en cas de demandes complexes ou multiples, mais il faut justifier le délai à l'utilisateur.",
              },
            ],
          },
        ],
      },
      {
        title: 'Conservation des données',
        blocks: [
          {
            type: 'paragraph',
            text: "La durée de conservation des données doit être définie précisément pour chaque type de données recueillies.",
          },
          {
            type: 'paragraph',
            text: "Règle : Les données ne sont conservées que pour la durée strictement nécessaire aux finalités pour lesquelles elles ont été collectées.",
            bold: ['Règle', 'strictement nécessaire'],
            tooltips: [
              {
                term: 'strictement nécessaire',
                tip: "C'est le principe de minimisation. Conserver 'au cas où' est explicitement interdit par le RGPD.",
              },
            ],
          },
          {
            type: 'list',
            title: 'Exemples de durées',
            items: [
              'Données de prospection commerciale : 3 ans après le dernier contact',
              'Données contractuelles : durée du contrat + archives légales',
              'Logs de connexion : 1 an maximum (obligation légale)',
              'Cookies : 13 mois maximum',
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Une fois la finalité atteinte, les données doivent être supprimées ou anonymisées. Conserver des données 'au cas où' est une infraction au RGPD.",
            tooltips: [
              {
                term: 'anonymisées',
                tip: "Anonymisation ≠ pseudonymisation. L'anonymisation est irréversible, la pseudonymisation peut être inversée (table de correspondance).",
              },
            ],
          },
        ],
      },
      {
        title: 'Sécurité et infrastructures',
        blocks: [
          {
            type: 'paragraph',
            text: "Le RGPD impose de mettre en œuvre des mesures de sécurité adaptées au risque.",
          },
          {
            type: 'list',
            items: [
              "Les dispositifs de sécurité (pare-feux, IDS/IPS) doivent être régulièrement audités.",
              "Il est recommandé d'utiliser des équipements de nouvelle génération incluant un système de prévention des intrusions (IPS).",
              "L'archivage local des logs permet la traçabilité et l'investigation en cas d'incident.",
              "Les accès aux données doivent être limités au strict nécessaire (principe du moindre privilège).",
            ],
            tooltips: [
              {
                term: 'IPS',
                tip: "IPS = Intrusion Prevention System. À ne pas confondre avec IDS (Intrusion Detection System) qui se contente d'alerter sans bloquer.",
              },
              {
                term: 'moindre privilège',
                tip: "Chaque utilisateur ne doit avoir que les droits strictement nécessaires à sa mission. C'est aussi un pilier du Zero Trust.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "La sécurité n'est pas un état mais un processus continu : auditer, corriger, surveiller, recommencer.",
          },
        ],
      },
    ],
    quiz: [
      {
        type: 'tf',
        question: "Le consentement est la seule base légale possible pour traiter des données personnelles selon le RGPD.",
        answer: false,
        explanation:
          "Faux. Le RGPD prévoit 6 bases légales : consentement, contrat, obligation légale, intérêts vitaux, mission d'intérêt public, intérêt légitime.",
      },
      {
        type: 'qcm',
        question: "Quelle est la durée maximale de conservation des cookies selon le RGPD ?",
        options: ['6 mois', '13 mois', '24 mois', '5 ans'],
        answer: 1,
        explanation:
          "13 mois maximum. Au-delà, il faut redemander le consentement de l'utilisateur.",
      },
      {
        type: 'qcm',
        question: "Quel est le délai maximum pour répondre à une demande d'exercice de droits RGPD ?",
        options: ['48 heures', '15 jours', '1 mois', '3 mois'],
        answer: 2,
        explanation:
          "Le responsable de traitement dispose d'un mois maximum (prolongeable de 2 mois si la demande est complexe et justifiée).",
      },
      {
        type: 'qcm',
        question: "Un utilisateur souhaite récupérer toutes ses données dans un format réutilisable. De quel droit s'agit-il ?",
        options: [
          "Droit d'accès",
          'Droit à la portabilité',
          "Droit d'opposition",
          'Droit à la rectification',
        ],
        answer: 1,
        explanation:
          "Le droit à la portabilité permet à l'utilisateur de récupérer ses données dans un format structuré (JSON, CSV) pour les transférer ailleurs.",
      },
      {
        type: 'tf',
        question: "Conserver des données « au cas où » sans finalité définie est conforme au RGPD.",
        answer: false,
        explanation:
          "Faux. Le principe de minimisation et la règle de durée proportionnée à la finalité interdisent toute conservation 'au cas où'. C'est une infraction.",
      },
    ],
    recap: {
      definitions: [
        { term: 'RGPD', def: "Règlement Général sur la Protection des Données, applicable depuis le 25 mai 2018." },
        { term: 'Base légale', def: "Justification juridique d'un traitement de données (6 possibles)." },
        { term: 'Consentement', def: "Doit être libre, spécifique, éclairé et univoque (LSEU)." },
        { term: 'Anonymisation', def: "Transformation irréversible empêchant toute ré-identification." },
        { term: 'Moindre privilège', def: "Chaque utilisateur n'a que les droits strictement nécessaires." },
      ],
      examTraps: [
        "Confondre consentement et autres bases légales — il y en a 6.",
        "Oublier que le droit à l'effacement peut être limité par une obligation légale.",
        "Confondre anonymisation (irréversible) et pseudonymisation (réversible).",
        "Confondre IDS (détection, alerte) et IPS (prévention, blocage).",
      ],
      keyPoints: [
        "Le RGPD s'applique à tout traitement de données personnelles dans l'UE.",
        "Chaque traitement doit avoir une base légale définie (consentement, contrat, obligation légale, etc.).",
        "Les utilisateurs disposent de droits : accès, rectification, effacement, portabilité, opposition.",
        "Le consentement doit être libre, spécifique, éclairé et univoque.",
        "La durée de conservation doit être proportionnée à la finalité.",
        "Les mesures de sécurité doivent être auditées régulièrement.",
        "Le principe du moindre privilège s'applique aux accès aux données.",
      ],
    },
  },

  // ============================================================
  // CHAPITRE 2 — Identité numérique
  // ============================================================
  {
    id: 2,
    slug: 'identite-numerique',
    icon: 'Fingerprint',
    title: 'Identité Numérique, E-Réputation et Risques',
    objective:
      "Comprendre les composantes de l'identité numérique, les risques liés à l'e-réputation et les recours juridiques en cas d'atteinte.",
    steps: [
      {
        title: "Les 3 composantes de l'identité numérique",
        blocks: [
          {
            type: 'paragraph',
            text: "L'identité numérique d'une organisation (ou d'un individu) correspond à l'ensemble des traces diffusées, volontairement ou non, sur le Web.",
          },
          {
            type: 'definitionList',
            items: [
              {
                term: 'Identité déclarative',
                def: 'Données partagées volontairement par l\'utilisateur ou l\'organisation. Exemples : nom, logo, biographie, posts sur les réseaux sociaux, site web officiel.',
              },
              {
                term: 'Identité agissante',
                def: "Métadonnées de navigation générées par l'activité en ligne. Exemples : cookies, géolocalisation, adresse IP, historique de navigation, habitudes d'achat.",
                tooltip:
                  "C'est la composante la plus sournoise : tu laisses des traces même sans rien publier, juste en naviguant.",
              },
              {
                term: 'Identité calculée',
                def: "Données extrapolées par des algorithmes à partir des deux identités précédentes. Exemples : nombre de likes, score de réputation, suggestions de contacts, publicités ciblées.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Même sans publier activement, un utilisateur génère de l'identité numérique via ses métadonnées de navigation (identité agissante).",
          },
        ],
      },
      {
        title: 'E-Réputation et recours juridiques',
        blocks: [
          {
            type: 'paragraph',
            text: "L'e-réputation est l'image véhiculée ou subie sur Internet : avis clients, commentaires, articles, piratage.",
          },
          {
            type: 'definitionList',
            title: 'La diffamation',
            items: [
              { term: 'Définition', def: "Allégation publique d'un fait non vérifié portant atteinte à l'honneur ou à l'image." },
              { term: "Délai d'action", def: '3 mois à compter de la publication.', tooltip: "Attention au délai très court : 3 mois seulement ! Passé ce délai, plus aucun recours possible." },
              { term: 'Cadre', def: 'Loi sur la liberté de la presse de 1881.' },
            ],
          },
          {
            type: 'definitionList',
            title: 'Le dénigrement',
            items: [
              { term: 'Définition', def: "Atteinte portée aux produits ou services d'une entreprise ayant un impact sur sa clientèle." },
              { term: "Délai d'action", def: '5 ans.' },
              { term: 'Cadre', def: 'Responsabilité civile (article 1240 du Code civil).' },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "La différence tient à la cible — la diffamation vise la personne (honneur/image), le dénigrement vise les produits/services.",
            tooltips: [
              {
                term: 'diffamation',
                tip: "Mnémo : Diffamation = personne (3 mois). Dénigrement = produits (5 ans).",
              },
            ],
          },
        ],
      },
      {
        title: "Usurpation d'identité et cyberattaques",
        blocks: [
          {
            type: 'paragraph',
            text: "Usurpation d'identité numérique : pénalisée par la loi LOPPSI 2 : 1 an d'emprisonnement et 15 000 € d'amende.",
            bold: ['LOPPSI 2', "1 an d'emprisonnement", '15 000 €'],
            tooltips: [
              {
                term: 'LOPPSI 2',
                tip: "Loi d'Orientation et de Programmation pour la Performance de la Sécurité Intérieure, 14 mars 2011. Art. 226-4-1 du Code pénal.",
              },
            ],
          },
          {
            type: 'list',
            title: 'Pour prouver une usurpation, deux éléments doivent être réunis',
            items: [
              "Élément matériel : utilisation d'un nom, logo, marque appartenant à autrui.",
              'Élément intentionnel : volonté délibérée de nuire ou de tromper.',
            ],
            tooltips: [
              {
                term: 'Élément intentionnel',
                tip: "Sans intention de nuire/tromper, pas d'usurpation. La maladresse ou l'homonymie ne suffit pas — c'est un piège d'examen classique.",
              },
            ],
          },
          {
            type: 'definitionList',
            title: 'Cyberattaques courantes',
            items: [
              {
                term: 'Phishing (hameçonnage)',
                def: "Technique d'ingénierie sociale visant à récupérer des identifiants en se faisant passer pour un tiers de confiance (banque, administration, etc.).",
                tooltip: "Reste l'attaque la plus répandue car elle exploite le facteur humain, pas une faille technique.",
              },
              {
                term: 'Defacement (défiguration)',
                def: "Modification non autorisée de la page d'accueil d'un site web, exploitant une vulnérabilité, dans le but d'impacter l'image de l'organisation.",
              },
              {
                term: 'Vol de mots de passe via FTP',
                def: "Le manque de filtrage d'adresses IP sur un service FTP est une vulnérabilité fréquemment exploitée pour dérober des identifiants.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Le phishing reste l'attaque la plus répandue car elle exploite le facteur humain, pas une faille technique.",
          },
        ],
      },
    ],
    quiz: [
      {
        type: 'qcm',
        question: "Quelle est la différence fondamentale entre diffamation et dénigrement ?",
        options: [
          "La diffamation est pénale, le dénigrement est civil — et leurs délais d'action diffèrent.",
          'La diffamation concerne les produits, le dénigrement concerne la personne.',
          "Il n'y a aucune différence juridique entre les deux.",
          'Seule la diffamation est sanctionnée par la loi.',
        ],
        answer: 0,
        explanation:
          "La diffamation vise la personne (honneur/image), relève de la loi de 1881, délai 3 mois. Le dénigrement vise les produits/services, relève de la responsabilité civile (art. 1240), délai 5 ans.",
      },
      {
        type: 'qcm',
        question: "Lesquelles de ces traces relèvent de l'identité agissante ?",
        options: [
          'Le nom et le logo officiel de l\'entreprise',
          'Les cookies, l\'adresse IP et la géolocalisation',
          'Le nombre de likes et les suggestions de contacts',
          'Une biographie publique sur un site',
        ],
        answer: 1,
        explanation:
          "L'identité agissante regroupe les métadonnées de navigation : cookies, IP, géolocalisation, historique. C'est la composante générée 'sans rien publier'.",
      },
      {
        type: 'tf',
        question: "Pour prouver une usurpation d'identité numérique, il suffit de démontrer l'utilisation d'un nom appartenant à autrui.",
        answer: false,
        explanation:
          "Faux. Il faut réunir DEUX éléments : matériel (utilisation du nom/logo/marque) ET intentionnel (volonté de nuire ou tromper). Sans intention, pas d'usurpation.",
      },
      {
        type: 'qcm',
        question: "Quelle peine maximale prévoit la loi LOPPSI 2 pour l'usurpation d'identité numérique ?",
        options: [
          '6 mois et 7 500 €',
          '1 an et 15 000 €',
          '3 ans et 45 000 €',
          '5 ans et 75 000 €',
        ],
        answer: 1,
        explanation:
          "La loi LOPPSI 2 (art. 226-4-1 du Code pénal) prévoit 1 an d'emprisonnement et 15 000 € d'amende.",
      },
      {
        type: 'tf',
        question: "Le defacement est une attaque qui exploite uniquement le facteur humain (ingénierie sociale).",
        answer: false,
        explanation:
          "Faux. Le defacement exploite une vulnérabilité technique du site pour modifier sa page d'accueil. C'est le phishing qui exploite le facteur humain.",
      },
    ],
    recap: {
      definitions: [
        { term: 'Identité déclarative', def: 'Ce que l\'utilisateur publie volontairement.' },
        { term: 'Identité agissante', def: 'Les traces involontaires (cookies, IP, géoloc).' },
        { term: 'Identité calculée', def: "Données extrapolées par algorithmes (likes, scores)." },
        { term: 'Diffamation', def: 'Atteinte à la personne. Loi de 1881. Délai : 3 mois.' },
        { term: 'Dénigrement', def: 'Atteinte aux produits/services. Art. 1240 Code civil. Délai : 5 ans.' },
        { term: 'Phishing', def: 'Ingénierie sociale pour voler des identifiants.' },
      ],
      examTraps: [
        'Confondre diffamation (personne, 3 mois) et dénigrement (produits, 5 ans).',
        "Oublier que l'usurpation exige deux éléments cumulatifs : matériel + intentionnel.",
        "Confondre defacement (technique) et phishing (humain).",
        "Penser que 'naviguer sans publier' ne génère pas d'identité numérique — c'est l'identité agissante.",
      ],
      keyPoints: [
        "L'identité numérique a 3 composantes : déclarative, agissante, calculée.",
        "L'identité agissante se génère même sans action volontaire de l'utilisateur.",
        'Diffamation = atteinte à la personne (délai 3 mois) / Dénigrement = atteinte aux produits (délai 5 ans).',
        "Usurpation d'identité numérique : loi LOPPSI 2, 1 an + 15 000 €.",
        "Preuve d'usurpation = élément matériel + élément intentionnel.",
        'Les attaques courantes : phishing, defacement, vol FTP.',
        'Le facteur humain reste la première vulnérabilité exploitée.',
      ],
    },
  },

  // ============================================================
  // CHAPITRE 3 — Preuve électronique
  // ============================================================
  {
    id: 3,
    slug: 'preuve-electronique',
    icon: 'FileSignature',
    title: 'La Preuve Électronique et la Signature',
    objective:
      "Comprendre la valeur juridique de la preuve électronique, les conditions de sa recevabilité et le rôle de la signature électronique.",
    steps: [
      {
        title: "Force probante de l'écrit électronique",
        blocks: [
          {
            type: 'paragraph',
            text: "Depuis la loi du 13 mars 2000, l'écrit électronique possède une valeur juridique (force probante) identique à l'écrit papier, à condition que certaines conditions soient respectées.",
            bold: ['13 mars 2000', 'force probante'],
            tooltips: [
              {
                term: 'force probante',
                tip: "Depuis la loi du 13 mars 2000. Date souvent demandée en examen.",
              },
            ],
          },
          {
            type: 'list',
            title: 'Conditions de recevabilité',
            items: [
              "Identification de la personne : l'auteur du document doit être authentifié de manière fiable (authentification).",
              "Intégrité de la preuve : le document ne doit pas avoir été modifié depuis sa création.",
            ],
            tooltips: [
              {
                term: 'authentification',
                tip: "Authentifier = prouver son identité. À ne pas confondre avec autorisation (avoir le droit de faire quelque chose).",
              },
              {
                term: 'Intégrité',
                tip: "L'intégrité est généralement garantie par une empreinte cryptographique (hash) du document.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Un simple SMS ou courriel ne constitue PAS une preuve recevable car il ne garantit ni l'intégrité du contenu ni l'identité de l'auteur de façon certaine.",
          },
        ],
      },
      {
        title: 'La signature électronique',
        blocks: [
          {
            type: 'paragraph',
            text: "La signature électronique remplit trois fonctions essentielles.",
          },
          {
            type: 'definitionList',
            items: [
              { term: 'Manifester le consentement', def: 'Elle prouve que le signataire a approuvé le contenu du document.' },
              { term: "Garantir l'intégrité", def: "Elle assure que le document n'a pas été altéré après signature." },
              {
                term: 'Assurer la non-répudiation',
                def: 'Le signataire ne peut pas nier avoir signé le document.',
                tooltip: "Mnémo : 'non-répudiation' = on ne peut pas 'répudier' (rejeter/nier) l'action. Le signataire est lié définitivement.",
              },
            ],
          },
          {
            type: 'definitionList',
            title: 'Les 3 niveaux de signature électronique (eIDAS)',
            items: [
              {
                term: 'Simple',
                def: "Clic sur 'J'accepte', scan de signature manuscrite. Faible valeur probante.",
              },
              {
                term: 'Avancée',
                def: 'Liée au signataire de manière univoque, créée sous son contrôle exclusif. Valeur probante moyenne.',
              },
              {
                term: 'Qualifiée',
                def: "Basée sur un certificat qualifié délivré par un prestataire de confiance. Équivalente à la signature manuscrite.",
                tooltip: "Seule la signature qualifiée a la même valeur juridique qu'une signature manuscrite. À retenir absolument.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "La non-répudiation est un concept fondamental — une fois signé électroniquement (signature qualifiée), le signataire ne peut plus contester sa signature.",
            tooltips: [
              {
                term: 'eIDAS',
                tip: "Règlement européen n°910/2014 sur l'identification électronique et les services de confiance. En vigueur depuis le 1er juillet 2016.",
              },
            ],
          },
        ],
      },
      {
        title: 'Le coffre-fort numérique',
        blocks: [
          {
            type: 'paragraph',
            text: "Le coffre-fort numérique est un espace de stockage sécurisé ayant pour objectif principal de conserver les données intactes dans le temps.",
            bold: ['intactes dans le temps'],
          },
          {
            type: 'list',
            title: 'Caractéristiques',
            items: [
              "Garantit l'intégrité des informations avant restitution.",
              'Assure la pérennité du stockage.',
              'Contrôle les accès de manière stricte.',
              'Trace toutes les opérations effectuées (dépôt, consultation, suppression).',
            ],
            tooltips: [
              {
                term: 'pérennité',
                tip: "Le coffre-fort doit rester accessible et lisible sur plusieurs années/décennies, malgré l'évolution des formats et supports.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Le coffre-fort numérique ne sert pas à chiffrer les données mais à garantir qu'elles n'ont pas été modifiées entre le moment du dépôt et celui de la restitution (intégrité).",
            tooltips: [
              {
                term: 'chiffrer',
                tip: "Piège d'examen : confondre chiffrement (confidentialité) et intégrité (preuve de non-modification). Le coffre-fort garantit l'intégrité, pas la confidentialité.",
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        type: 'qcm',
        question: "Pourquoi un simple email ne constitue-t-il pas une preuve recevable juridiquement ?",
        options: [
          "Parce qu'il n'est pas écrit sur du papier.",
          "Parce qu'il ne garantit ni l'intégrité du contenu ni l'identité de l'auteur de façon certaine.",
          "Parce qu'il est trop facile à supprimer.",
          "Parce qu'il n'a aucune valeur en droit français.",
        ],
        answer: 1,
        explanation:
          "L'écrit électronique a la même valeur que l'écrit papier (loi 2000) à condition de garantir l'identification de l'auteur ET l'intégrité du document. Un simple email ne remplit aucune des deux.",
      },
      {
        type: 'qcm',
        question: "Quel niveau de signature électronique (eIDAS) est équivalent à la signature manuscrite ?",
        options: ['Simple', 'Avancée', 'Qualifiée', 'Aucune'],
        answer: 2,
        explanation:
          "Seule la signature qualifiée (basée sur un certificat qualifié délivré par un prestataire de confiance) est juridiquement équivalente à la signature manuscrite.",
      },
      {
        type: 'tf',
        question: "Le coffre-fort numérique a pour objectif principal de chiffrer les données pour les rendre confidentielles.",
        answer: false,
        explanation:
          "Faux. Le coffre-fort numérique garantit l'intégrité (non-modification) et la pérennité, PAS la confidentialité. C'est un piège classique.",
      },
      {
        type: 'qcm',
        question: "Quelle est la date d'entrée en vigueur de la loi reconnaissant la force probante de l'écrit électronique en France ?",
        options: ['13 mars 1881', '13 mars 2000', '25 mai 2018', '14 mars 2011'],
        answer: 1,
        explanation:
          "Loi du 13 mars 2000. C'est une date à retenir : elle aligne la valeur juridique de l'écrit électronique sur celle du papier.",
      },
      {
        type: 'qcm',
        question: "Parmi les fonctions de la signature électronique, laquelle interdit au signataire de nier avoir signé ?",
        options: [
          'Manifestation du consentement',
          "Garantie d'intégrité",
          'Non-répudiation',
          'Authentification',
        ],
        answer: 2,
        explanation:
          "La non-répudiation lie définitivement le signataire à l'acte. Mnémo : 'répudier' = nier/rejeter ; 'non-répudiation' = impossibilité de nier.",
      },
    ],
    recap: {
      definitions: [
        { term: 'Force probante', def: 'Valeur juridique de la preuve. Depuis 2000 pour l\'écrit électronique.' },
        { term: 'Authentification', def: "Vérification fiable de l'identité d'une personne." },
        { term: 'Intégrité', def: "Garantie que le document n'a pas été modifié." },
        { term: 'Non-répudiation', def: "Impossibilité de nier avoir réalisé une action." },
        { term: 'eIDAS', def: "Règlement européen définissant 3 niveaux de signature : simple, avancée, qualifiée." },
        { term: 'Coffre-fort numérique', def: "Stockage garantissant intégrité et pérennité dans le temps." },
      ],
      examTraps: [
        "Croire qu'un email ou SMS suffit comme preuve juridique.",
        "Confondre les niveaux eIDAS : seule la signature qualifiée vaut manuscrite.",
        "Confondre coffre-fort (intégrité) et chiffrement (confidentialité).",
        "Oublier la date de la loi : 13 mars 2000.",
      ],
      keyPoints: [
        "Depuis 2000, l'écrit électronique a la même valeur que l'écrit papier sous conditions.",
        'Les 2 conditions : identification de l\'auteur + intégrité du document.',
        "Un SMS ou email seul ne constitue PAS une preuve recevable.",
        "La signature électronique assure : consentement, intégrité, non-répudiation.",
        '3 niveaux eIDAS : simple, avancée, qualifiée.',
        'Seule la signature qualifiée équivaut à la signature manuscrite.',
        "Le coffre-fort numérique garantit l'intégrité dans le temps, pas le chiffrement.",
      ],
    },
  },

  // ============================================================
  // CHAPITRE 4 — Cryptographie
  // ============================================================
  {
    id: 4,
    slug: 'cryptographie',
    icon: 'Lock',
    title: 'La Cryptographie',
    objective:
      "Comprendre les mécanismes cryptographiques fondamentaux : hachage, chiffrement symétrique, chiffrement asymétrique et leurs applications concrètes.",
    steps: [
      {
        title: 'Les piliers de la SSI et le principe de Kerckhoffs',
        blocks: [
          {
            type: 'paragraph',
            text: "La sécurité des systèmes d'information (SSI) repose sur 6 piliers fondamentaux.",
            bold: ['6 piliers'],
            tooltips: [
              {
                term: '6 piliers',
                tip: "Mnémo : DICTAN — Disponibilité, Intégrité, Confidentialité, Traçabilité, Authentification, Non-répudiation.",
              },
            ],
          },
          {
            type: 'definitionList',
            items: [
              { term: 'Disponibilité', def: "Le système est accessible quand on en a besoin." },
              { term: 'Intégrité', def: "Les données n'ont pas été modifiées de manière non autorisée." },
              { term: 'Confidentialité', def: 'Seules les personnes autorisées accèdent aux données.' },
              { term: 'Traçabilité', def: 'Les actions sont enregistrées et imputables.' },
              { term: 'Authentification', def: "L'identité des utilisateurs est vérifiée." },
              { term: 'Non-répudiation', def: "Un acteur ne peut nier avoir réalisé une action." },
            ],
          },
          {
            type: 'paragraph',
            text: "Principe de Kerckhoffs : La sécurité d'un cryptosystème doit reposer uniquement sur le secret de la clé, et non sur le secret de l'algorithme. Un algorithme public, étudié et audité par la communauté, est toujours préférable à un algorithme 'maison' gardé secret.",
            bold: ['Principe de Kerckhoffs', 'secret de la clé'],
            tooltips: [
              {
                term: 'Kerckhoffs',
                tip: "Formulé en 1883. L'inverse est la 'sécurité par l'obscurité', considérée comme une mauvaise pratique.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Si un système de chiffrement n'est sûr que parce que personne ne connaît l'algorithme, il est fondamentalement vulnérable. C'est la clé qui doit être secrète, pas la méthode.",
          },
        ],
      },
      {
        title: 'Le hachage',
        blocks: [
          {
            type: 'paragraph',
            text: "Le hachage est une fonction à sens unique (irréversible) qui transforme une donnée de taille variable en une empreinte (condensat) de taille fixe.",
            bold: ['sens unique', 'empreinte'],
            tooltips: [
              {
                term: 'sens unique',
                tip: "Impossible de remonter de l'empreinte à la donnée. On peut comparer deux empreintes, jamais inverser.",
              },
            ],
          },
          {
            type: 'list',
            title: 'Caractéristiques',
            items: [
              "Irréversible : impossible de retrouver la donnée originale à partir de l'empreinte.",
              "Déterministe : la même entrée produit toujours la même empreinte.",
              "Sensible : un changement minime dans l'entrée produit une empreinte complètement différente (effet avalanche).",
              "Résistante aux collisions : il est quasi impossible de trouver deux entrées produisant la même empreinte.",
            ],
            tooltips: [
              {
                term: 'effet avalanche',
                tip: "Changer une seule lettre du message change ~50% des bits de l'empreinte. C'est cette propriété qui rend le hachage utilisable pour l'intégrité.",
              },
            ],
          },
          {
            type: 'definitionList',
            title: 'Algorithmes courants',
            items: [
              { term: 'MD5', def: '128 bits — obsolète, vulnérable aux collisions.' },
              { term: 'SHA-1', def: '160 bits — déprécié.' },
              { term: 'SHA-256', def: '256 bits — standard actuel recommandé.' },
            ],
          },
          {
            type: 'paragraph',
            text: "Pour stocker un mot de passe de manière sécurisée, on ajoute un 'sel' (salt) — un élément aléatoire unique par utilisateur — et on effectue plusieurs tours (itérations) de la fonction de hachage. Cela rend les attaques par force brute et par tables arc-en-ciel (rainbow tables) beaucoup plus coûteuses.",
            bold: ['sel', 'plusieurs tours'],
            tooltips: [
              {
                term: 'sel',
                tip: "Le sel est unique par utilisateur. Même si deux utilisateurs ont le même mot de passe, leurs empreintes seront différentes.",
              },
              {
                term: 'rainbow tables',
                tip: "Tables précalculées qui associent des empreintes à leurs préimages. Le sel les rend inutiles car il faudrait une table par sel.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Le hachage n'est PAS du chiffrement — on ne peut pas 'déhacher' une empreinte. C'est une fonction à sens unique.",
          },
        ],
      },
      {
        title: 'Cryptographie symétrique',
        blocks: [
          {
            type: 'paragraph',
            text: "La cryptographie symétrique repose sur une seule clé secrète partagée entre l'émetteur et le destinataire pour chiffrer et déchiffrer.",
            bold: ['une seule clé secrète partagée'],
          },
          {
            type: 'paragraph',
            text: "Chiffrement par bloc (AES, DES) : les données sont découpées en blocs de taille fixe puis chiffrés.",
            bold: ['Chiffrement par bloc'],
          },
          {
            type: 'definitionList',
            items: [
              {
                term: 'Mode ECB (Electronic Code Book)',
                def: 'Chaque bloc est chiffré indépendamment. DÉCONSEILLÉ car des blocs clairs identiques produisent des blocs chiffrés identiques, ce qui révèle des motifs.',
                tooltip: "L'exemple classique en examen : le pingouin Linux chiffré en ECB où on voit encore la forme vs CBC où c'est du bruit.",
              },
              {
                term: 'Mode CBC (Cipher Block Chaining)',
                def: 'Chaque bloc est combiné (XOR) avec le bloc chiffré précédent avant d\'être chiffré. RECOMMANDÉ car il introduit un vecteur d\'initialisation (IV) qui rend chaque chiffrement unique.',
                tooltip: "L'IV n'est pas secret mais doit être unique pour chaque message. On le transmet en clair avec le chiffré.",
              },
            ],
          },
          {
            type: 'paragraph',
            text: "Chiffrement par flot (RC4) : les données sont chiffrées en continu, bit par bit ou octet par octet, grâce à un générateur pseudo-aléatoire (PRNG) et une opération XOR.",
            bold: ['Chiffrement par flot'],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "En symétrique, le problème majeur est la distribution de la clé — comment transmettre la clé secrète à son correspondant de manière sécurisée ?",
          },
        ],
      },
      {
        title: 'Cryptographie asymétrique',
        blocks: [
          {
            type: 'paragraph',
            text: "La cryptographie asymétrique repose sur un système de bi-clé : une clé publique (connue de tous) et une clé privée (gardée secrète).",
            bold: ['bi-clé', 'clé publique', 'clé privée'],
            tooltips: [
              {
                term: 'clé publique',
                tip: "Astuce : publique = cadenas ouvert (tout le monde peut fermer), privée = la clé du cadenas (seul le propriétaire peut ouvrir).",
              },
            ],
          },
          {
            type: 'list',
            title: 'Pour la confidentialité',
            items: [
              "L'émetteur chiffre le message avec la clé publique du destinataire.",
              'Le destinataire déchiffre avec sa clé privée.',
              'Seul le détenteur de la clé privée peut lire le message.',
            ],
          },
          {
            type: 'list',
            title: "Pour l'authentification / signature",
            items: [
              'Le signataire chiffre l\'empreinte (hash) du document avec sa clé privée.',
              "N'importe qui peut vérifier la signature avec la clé publique du signataire.",
              "Cela prouve l'identité du signataire et l'intégrité du document.",
            ],
          },
          {
            type: 'paragraph',
            text: "Algorithmes courants : RSA, ECC (Elliptic Curve Cryptography).",
          },
          {
            type: 'paragraph',
            text: "PFS (Perfect Forward Secrecy) : implémentée par des algorithmes comme Diffie-Hellman (DHE), la PFS garantit que même si une clé privée est compromise dans le futur, les communications passées restent sécurisées. Chaque session utilise une clé éphémère unique.",
            bold: ['PFS', 'Diffie-Hellman'],
            tooltips: [
              {
                term: 'PFS',
                tip: "Si un attaquant enregistre le trafic chiffré et vole la clé privée plus tard, PFS empêche le déchiffrement rétroactif.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "En asymétrique, on chiffre avec la clé publique du destinataire (confidentialité) et on signe avec sa propre clé privée (authentification). Ne pas confondre les deux usages.",
          },
        ],
      },
      {
        title: 'Les outils cryptographiques',
        blocks: [
          {
            type: 'paragraph',
            text: "GPG (GNU Privacy Guard) : implémentation libre du standard OpenPGP. Permet de chiffrer et signer des messages ou des fichiers.",
            bold: ['GPG', 'OpenPGP'],
            tooltips: [
              {
                term: 'GPG',
                tip: "GPG est l'implémentation libre. OpenPGP est le standard (RFC 4880). PGP était l'outil commercial original de Phil Zimmermann (1991).",
              },
            ],
          },
          {
            type: 'definitionList',
            title: 'Outils associés',
            items: [
              { term: 'Kleopatra', def: 'Interface graphique pour la gestion de clés GPG.' },
              { term: 'VeraCrypt', def: 'Création de volumes chiffrés (conteneurs ou partitions entières).' },
              { term: 'Thunderbird', def: 'Client de messagerie supportant le chiffrement et la signature des emails via GPG.' },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "GPG repose sur un modèle de confiance décentralisé (Web of Trust) contrairement aux certificats X.509 qui reposent sur des autorités de certification centralisées.",
            tooltips: [
              {
                term: 'Web of Trust',
                tip: "Modèle décentralisé : chaque utilisateur signe les clés des autres pour attester de leur identité. Pas d'autorité centrale.",
              },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        type: 'tf',
        question: "Le mode ECB est recommandé pour le chiffrement par bloc.",
        answer: false,
        explanation:
          "Faux. ECB est DÉCONSEILLÉ car deux blocs clairs identiques produisent deux blocs chiffrés identiques (motifs visibles, ex : pingouin Linux). On préfère CBC qui chaîne les blocs avec un IV.",
      },
      {
        type: 'match',
        question: "Associe chaque concept cryptographique à sa définition.",
        terms: [
          { id: 'h', label: 'Hachage' },
          { id: 's', label: 'Symétrique' },
          { id: 'a', label: 'Asymétrique' },
        ],
        defs: [
          { id: 'h', text: 'Fonction à sens unique produisant une empreinte de taille fixe.' },
          { id: 's', text: 'Une seule clé secrète partagée entre émetteur et destinataire.' },
          { id: 'a', text: 'Une bi-clé : clé publique pour chiffrer/vérifier, clé privée pour déchiffrer/signer.' },
        ],
        explanation:
          "Le hachage est irréversible. Le symétrique est rapide mais pose le problème de distribution de la clé. L'asymétrique résout ce problème mais est plus lent.",
      },
      {
        type: 'qcm',
        question: "Que signifie le principe de Kerckhoffs ?",
        options: [
          "L'algorithme doit être secret pour assurer la sécurité.",
          "La sécurité doit reposer uniquement sur le secret de la clé, pas de l'algorithme.",
          "Il faut changer de clé tous les jours.",
          "Le chiffrement doit toujours être asymétrique.",
        ],
        answer: 1,
        explanation:
          "Kerckhoffs (1883) : un cryptosystème doit rester sûr même si tout, sauf la clé, est connu. L'inverse est la 'sécurité par l'obscurité', considérée comme une mauvaise pratique.",
      },
      {
        type: 'qcm',
        question: "Pourquoi ajoute-t-on un 'sel' (salt) lors du hachage d'un mot de passe ?",
        options: [
          "Pour rendre le hachage plus rapide.",
          "Pour pouvoir déchiffrer le mot de passe en cas de besoin.",
          "Pour rendre les attaques par tables arc-en-ciel (rainbow tables) inefficaces.",
          "Pour utiliser un algorithme plus récent.",
        ],
        answer: 2,
        explanation:
          "Le sel est aléatoire et unique par utilisateur. Il rend les rainbow tables inefficaces : il faudrait une table par sel. Deux mêmes mots de passe ont alors des empreintes différentes.",
      },
      {
        type: 'qcm',
        question: "Quelle propriété garantit la Perfect Forward Secrecy (PFS) ?",
        options: [
          "Le chiffrement reste valable même si l'algorithme est révélé.",
          "Les communications passées restent sécurisées même si la clé privée est compromise plus tard.",
          "Toutes les communications futures sont protégées par une seule clé.",
          "Les communications sont signées par l'émetteur.",
        ],
        answer: 1,
        explanation:
          "PFS (via Diffie-Hellman éphémère, DHE) génère une clé de session unique pour chaque échange. Une compromission ultérieure de la clé privée ne permet pas de déchiffrer rétroactivement.",
      },
    ],
    recap: {
      definitions: [
        { term: 'SSI — DICTAN', def: 'Disponibilité, Intégrité, Confidentialité, Traçabilité, Authentification, Non-répudiation.' },
        { term: 'Kerckhoffs', def: 'La sécurité repose sur la clé, pas sur l\'algorithme.' },
        { term: 'Hachage', def: 'Fonction à sens unique, empreinte de taille fixe.' },
        { term: 'Sel (salt)', def: 'Valeur aléatoire unique par utilisateur, anti-rainbow tables.' },
        { term: 'Symétrique', def: 'Une clé partagée — rapide, mais problème de distribution.' },
        { term: 'Asymétrique', def: 'Bi-clé publique/privée — résout la distribution, plus lent.' },
        { term: 'PFS', def: 'Perfect Forward Secrecy — protège les sessions passées.' },
        { term: 'GPG / OpenPGP', def: 'Outil et standard de chiffrement avec Web of Trust.' },
      ],
      examTraps: [
        "Croire que le hachage est du chiffrement — c'est irréversible.",
        "Penser que ECB est sûr — il révèle les motifs (pingouin Linux).",
        "Confondre les usages clé publique / clé privée en asymétrique.",
        "Oublier que SHA-1 et MD5 sont obsolètes ; SHA-256 est le standard.",
      ],
      keyPoints: [
        'Les 6 piliers SSI : Disponibilité, Intégrité, Confidentialité, Traçabilité, Authentification, Non-répudiation.',
        'Principe de Kerckhoffs : la sécurité repose sur la clé, pas sur l\'algorithme.',
        "Hachage = fonction à sens unique, ce n'est PAS du chiffrement.",
        'SHA-256 est le standard actuel, MD5 et SHA-1 sont obsolètes.',
        'Sel + tours = protection contre force brute et rainbow tables.',
        'Symétrique : une clé partagée, problème = distribution de la clé.',
        'ECB déconseillé (motifs visibles), CBC recommandé (chaînage + IV).',
        'Asymétrique : clé publique pour chiffrer, clé privée pour signer.',
        'PFS (Diffie-Hellman) protège les sessions passées même si la clé privée est compromise.',
        'GPG = OpenPGP, modèle décentralisé (Web of Trust).',
      ],
    },
  },

  // ============================================================
  // CHAPITRE 5 — PKI et Audits
  // ============================================================
  {
    id: 5,
    slug: 'pki-audits',
    icon: 'KeyRound',
    title: 'PKI, Certificats et Audits',
    objective:
      "Comprendre le fonctionnement d'une infrastructure à clés publiques (PKI), le rôle des certificats numériques, le protocole TLS et les principes de l'audit SSI.",
    steps: [
      {
        title: 'PKI et certificats numériques',
        blocks: [
          {
            type: 'paragraph',
            text: "La PKI (Public Key Infrastructure / Infrastructure à Clés Publiques) est un ensemble de composants permettant de gérer les certificats numériques et les clés publiques de manière sécurisée.",
            bold: ['PKI'],
            tooltips: [
              {
                term: 'PKI',
                tip: "Une PKI comprend : l'AC (Autorité de Certification), l'AE (Autorité d'Enregistrement), un annuaire des certificats, et un service de révocation.",
              },
            ],
          },
          {
            type: 'list',
            title: "L'Autorité de Certification (CA ou AC)",
            items: [
              "La CA signe les certificats numériques, garantissant l'identité du titulaire.",
              "Une CA Root (racine) possède un certificat auto-signé — elle se certifie elle-même.",
              "La CA Root signe les certificats des CA Intermediate (intermédiaires).",
              "Cela forme une chaîne de confiance : CA Root → CA Intermediate → Certificat final.",
            ],
            tooltips: [
              {
                term: 'CA Root',
                tip: "Auto-signée = elle se fait confiance à elle-même. C'est le point de départ de toute la chaîne. Si elle est compromise, tout s'effondre.",
              },
              {
                term: 'chaîne de confiance',
                tip: "Le navigateur vérifie chaque maillon : le certificat du site est-il signé par une CA intermediate, elle-même signée par une CA Root connue ? Si oui, confiance établie.",
              },
            ],
          },
          {
            type: 'paragraph',
            text: "La CRL (Certificate Revocation List) : liste des certificats révoqués avant leur date d'expiration, par exemple en cas de compromission de la clé privée. Les navigateurs vérifient la CRL avant de faire confiance à un certificat.",
            bold: ['CRL'],
            tooltips: [
              {
                term: 'CRL',
                tip: "Alternative moderne : OCSP (Online Certificate Status Protocol), qui vérifie en temps réel au lieu de télécharger une liste entière.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "La chaîne de confiance remonte toujours jusqu'à une CA Root. Si la CA Root est compromise, toute la chaîne s'effondre.",
          },
        ],
      },
      {
        title: 'Le protocole TLS',
        blocks: [
          {
            type: 'paragraph',
            text: "Le protocole TLS (Transport Layer Security) sécurise la couche transport TCP, transformant par exemple HTTP en HTTPS.",
            bold: ['TLS', 'HTTPS'],
            tooltips: [
              {
                term: 'TLS',
                tip: "TLS est le successeur de SSL. Versions actuelles recommandées : TLS 1.2 (avec ciphersuites sûres) et TLS 1.3.",
              },
            ],
          },
          {
            type: 'list',
            title: 'La Ciphersuite',
            items: [
              "Un algorithme d'échange de clés (ex : DHE, ECDHE)",
              "Un algorithme d'authentification (ex : RSA, ECDSA)",
              "Un algorithme de chiffrement (ex : AES-256-CBC, ChaCha20)",
              "Un algorithme d'intégrité (ex : SHA-256, SHA-384)",
            ],
            tooltips: [
              {
                term: 'Ciphersuite',
                tip: "Mnémo : ECHI — Échange, Chiffrement, Hachage, Identification. C'est la combinaison négociée entre client et serveur.",
              },
            ],
          },
          {
            type: 'list',
            title: 'Le Handshake TLS',
            items: [
              "Le client envoie les ciphersuites supportées.",
              "Le serveur choisit et envoie son certificat.",
              "Le client vérifie la signature du certificat en remontant la chaîne de confiance.",
              "Les clés de session sont échangées.",
              "La communication chiffrée commence.",
            ],
            tooltips: [
              {
                term: 'handshake',
                tip: "Le handshake utilise l'asymétrique (lent mais sûr) juste pour échanger la clé de session, puis bascule en symétrique (rapide) pour les données.",
              },
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "Le handshake TLS utilise la cryptographie asymétrique pour l'échange de clés, puis bascule en cryptographie symétrique pour le transfert de données (plus rapide).",
          },
        ],
      },
      {
        title: "L'audit SSI",
        blocks: [
          {
            type: 'paragraph',
            text: "L'audit de sécurité des systèmes d'information est une démarche structurée d'évaluation.",
          },
          {
            type: 'paragraph',
            text: "L'analyse des risques se base sur deux variables : gravité (impact potentiel si le risque se concrétise) et probabilité / vraisemblance (chance que le risque se produise). La combinaison des deux donne le niveau de risque.",
            bold: ['gravité', 'probabilité'],
            tooltips: [
              {
                term: 'gravité',
                tip: "C'est la matrice de risques : gravité × probabilité. Un risque très grave mais quasi impossible peut être moins prioritaire qu'un risque modéré mais très fréquent.",
              },
            ],
          },
          {
            type: 'list',
            title: "Définition de l'audit",
            items: [
              "C'est une expertise menée par des personnes impartiales.",
              "Son but est de vérifier la conformité à une norme (ISO 27001, RGPD, etc.).",
              "Il identifie les points faibles et propose des axes d'amélioration.",
              "Il produit des résultats objectifs pour aider à la prise de décision.",
            ],
            tooltips: [
              {
                term: 'ISO 27001',
                tip: "Norme internationale de gestion de la sécurité de l'information (SMSI). Souvent demandée en audit de conformité.",
              },
            ],
          },
          {
            type: 'list',
            title: "Ce qu'un audit n'est PAS",
            items: [
              "Un audit n'a pas vocation à surveiller les employés.",
              "Un audit n'a pas vocation à sanctionner.",
              "Un audit n'est pas une opération de contrôle hiérarchique.",
            ],
          },
          {
            type: 'concept',
            title: 'Point clé',
            text: "L'audit est un outil d'amélioration continue, pas un outil de sanction. Il doit être mené par des personnes indépendantes et impartiales.",
          },
        ],
      },
    ],
    quiz: [
      {
        type: 'qcm',
        question: "Que se passe-t-il si une CA Root est compromise ?",
        options: [
          "Seuls les certificats récents sont affectés.",
          "Toute la chaîne de confiance qui en dépend s'effondre — tous les certificats émis deviennent non fiables.",
          "Aucun impact, car la CA Intermediate prend le relais.",
          "Les communications restent sécurisées grâce à PFS.",
        ],
        answer: 1,
        explanation:
          "Une CA Root est auto-signée et constitue le point de départ de la confiance. Si elle est compromise, l'attaquant peut signer des certificats arbitraires et toute la chaîne s'écroule.",
      },
      {
        type: 'qcm',
        question: "Dans une connexion TLS, à quoi sert la cryptographie asymétrique ?",
        options: [
          'À chiffrer toutes les données échangées.',
          "À échanger la clé de session, qui sera ensuite utilisée en symétrique pour les données.",
          "À authentifier l'utilisateur.",
          "À hacher les mots de passe.",
        ],
        answer: 1,
        explanation:
          "Le handshake TLS utilise l'asymétrique (RSA, ECDHE) pour authentifier le serveur et échanger une clé de session. Ensuite, la communication bascule en symétrique (AES, ChaCha20) — plus rapide.",
      },
      {
        type: 'tf',
        question: "L'audit SSI a pour but principal de surveiller les employés et de sanctionner les manquements.",
        answer: false,
        explanation:
          "Faux. L'audit est un outil d'amélioration continue mené par des personnes impartiales. Il ne sert ni à surveiller ni à sanctionner.",
      },
      {
        type: 'qcm',
        question: "Quels sont les 4 composants d'une ciphersuite TLS ?",
        options: [
          "Compression, chiffrement, hachage, signature.",
          "Échange de clés, authentification, chiffrement, intégrité.",
          'Login, password, IP, port.',
          "Symétrique, asymétrique, hachage, certificat.",
        ],
        answer: 1,
        explanation:
          "Une ciphersuite combine 4 algorithmes : échange de clés (DHE/ECDHE), authentification (RSA/ECDSA), chiffrement (AES/ChaCha20), intégrité (SHA-256/SHA-384).",
      },
      {
        type: 'qcm',
        question: "À quoi sert la CRL (Certificate Revocation List) ?",
        options: [
          'À lister tous les certificats valides du monde entier.',
          'À lister les certificats révoqués avant leur date d\'expiration (compromission, etc.).',
          'À déchiffrer les certificats.',
          "À remplacer les certificats expirés automatiquement.",
        ],
        answer: 1,
        explanation:
          "La CRL liste les certificats révoqués avant leur expiration normale (compromission de clé privée, par exemple). Alternative moderne : OCSP, qui vérifie en temps réel.",
      },
    ],
    recap: {
      definitions: [
        { term: 'PKI', def: 'Infrastructure à clés publiques gérant certificats et CA.' },
        { term: 'CA Root', def: "Autorité racine, auto-signée, point de départ de la chaîne de confiance." },
        { term: 'CRL', def: "Liste des certificats révoqués (compromission, etc.)." },
        { term: 'OCSP', def: "Vérification temps réel de la validité d'un certificat (alternative à CRL)." },
        { term: 'TLS', def: "Sécurise la couche transport. HTTP → HTTPS." },
        { term: 'Ciphersuite', def: "Échange + Auth + Chiffrement + Intégrité." },
        { term: 'Handshake', def: "Phase de négociation : asymétrique pour l'échange, puis symétrique pour les données." },
        { term: 'Risque', def: 'Gravité × Probabilité.' },
      ],
      examTraps: [
        "Croire qu'une CA Intermediate compromise = chaîne entière compromise (faux : c'est la CA Root qui est critique).",
        "Penser que le TLS utilise UNIQUEMENT l'asymétrique — il bascule en symétrique pour les données.",
        "Confondre audit (amélioration, impartial) et contrôle hiérarchique (sanction).",
        "Oublier que CRL est devenue OCSP dans les usages modernes.",
      ],
      keyPoints: [
        'La PKI gère les certificats et clés publiques via des autorités de certification (CA).',
        "Chaîne de confiance : CA Root (auto-signée) → CA Intermediate → Certificat final.",
        "La CRL liste les certificats révoqués (compromission de clé privée, etc.).",
        'TLS sécurise la couche transport (HTTP → HTTPS).',
        "La ciphersuite combine : échange de clés + authentification + chiffrement + intégrité.",
        'Le handshake TLS démarre en asymétrique puis bascule en symétrique.',
        "Audit = expertise impartiale, vérification de conformité, identification des faiblesses.",
        'Analyse des risques = gravité × probabilité.',
        "L'audit n'est jamais un outil de surveillance ou de sanction.",
      ],
    },
  },
]

export const totalSteps = chapters.reduce((sum, c) => sum + c.steps.length, 0)
