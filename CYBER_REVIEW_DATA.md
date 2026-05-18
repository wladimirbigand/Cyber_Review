# Révisions Cybersécurité — BTS SIO

## Contexte général

**Matière** : Cybersécurité — Protection des données, identité numérique, cryptographie et infrastructures de confiance.

**Objectif** : Maîtriser les concepts fondamentaux de la sécurité des systèmes d'information pour l'épreuve du BTS SIO. Ce programme couvre la réglementation (RGPD), l'identité numérique, la preuve électronique, les mécanismes cryptographiques et les infrastructures à clés publiques (PKI).

**Organisation** : 5 chapitres progressifs, du cadre juridique aux outils techniques.

---

## Chapitre 1 — RGPD et Protection des Données

### Objectif
Comprendre le cadre réglementaire du RGPD et ses implications pour la gestion des données personnelles dans les systèmes d'information.

### Étape 1 : Finalités des traitements

Le RGPD (Règlement Général sur la Protection des Données) encadre la gestion des données personnelles au sein de l'Union Européenne.

**Principe fondamental :** Chaque traitement de données (par exemple : étude de marché, gestion de clientèle, newsletter) doit reposer sur une **base légale** claire et explicite.

**Les 6 bases légales possibles :**
- Le consentement de la personne concernée
- L'exécution d'un contrat
- L'obligation légale
- La sauvegarde des intérêts vitaux
- L'exécution d'une mission d'intérêt public
- L'intérêt légitime du responsable de traitement

**Point clé :** La base légale la plus courante en contexte web est le **consentement**, qui doit être libre, spécifique, éclairé et univoque.

### Étape 2 : Droits des utilisateurs

Le RGPD confère aux utilisateurs un ensemble de droits fondamentaux sur leurs données personnelles :

- **Droit d'accès** : l'utilisateur peut demander quelles données sont détenues sur lui.
- **Droit de rectification** : l'utilisateur peut faire corriger des données inexactes.
- **Droit à l'effacement** (droit à l'oubli) : l'utilisateur peut demander la suppression de ses données.
- **Droit à la portabilité** : l'utilisateur peut récupérer ses données dans un format structuré.
- **Droit d'opposition** : l'utilisateur peut s'opposer à un traitement.
- **Retrait du consentement** : l'utilisateur peut retirer son consentement à tout moment, aussi facilement qu'il l'a donné.

**Point clé :** Le responsable de traitement doit mettre en place une procédure de suppression effective et répondre aux demandes dans un délai d'un mois maximum.

### Étape 3 : Conservation des données

La durée de conservation des données doit être définie précisément pour chaque type de données recueillies.

**Règle :** Les données ne sont conservées que pour la durée strictement nécessaire aux finalités pour lesquelles elles ont été collectées.

**Exemples de durées :**
- Données de prospection commerciale : 3 ans après le dernier contact
- Données contractuelles : durée du contrat + archives légales
- Logs de connexion : 1 an maximum (obligation légale)
- Cookies : 13 mois maximum

**Point clé :** Une fois la finalité atteinte, les données doivent être supprimées ou anonymisées. Conserver des données "au cas où" est une infraction au RGPD.

### Étape 4 : Sécurité et infrastructures

Le RGPD impose de mettre en œuvre des mesures de sécurité adaptées au risque :

- Les dispositifs de sécurité (pare-feux, IDS/IPS) doivent être **régulièrement audités**.
- Il est recommandé d'utiliser des équipements de nouvelle génération incluant un **système de prévention des intrusions (IPS)**.
- L'**archivage local des logs** permet la traçabilité et l'investigation en cas d'incident.
- Les **accès aux données doivent être limités** au strict nécessaire (principe du moindre privilège).

**Point clé :** La sécurité n'est pas un état mais un processus continu : auditer, corriger, surveiller, recommencer.

### Points clés à retenir — Chapitre 1
- Le RGPD s'applique à tout traitement de données personnelles dans l'UE
- Chaque traitement doit avoir une base légale définie (consentement, contrat, obligation légale, etc.)
- Les utilisateurs disposent de droits : accès, rectification, effacement, portabilité, opposition
- Le consentement doit être libre, spécifique, éclairé et univoque
- La durée de conservation doit être proportionnée à la finalité
- Les mesures de sécurité doivent être auditées régulièrement
- Le principe du moindre privilège s'applique aux accès aux données

---

## Chapitre 2 — Identité Numérique, E-Réputation et Risques

### Objectif
Comprendre les composantes de l'identité numérique, les risques liés à l'e-réputation et les recours juridiques en cas d'atteinte.

### Étape 1 : Les 3 composantes de l'identité numérique

L'identité numérique d'une organisation (ou d'un individu) correspond à l'ensemble des traces diffusées, volontairement ou non, sur le Web.

**Identité déclarative :**
Ce sont les données partagées volontairement par l'utilisateur ou l'organisation.
Exemples : nom, logo, biographie, posts sur les réseaux sociaux, site web officiel.

**Identité agissante :**
Ce sont les métadonnées de navigation générées par l'activité en ligne.
Exemples : cookies, géolocalisation, adresse IP, historique de navigation, habitudes d'achat.

**Identité calculée :**
Ce sont les données extrapolées par des algorithmes à partir des deux identités précédentes.
Exemples : nombre de likes, score de réputation, suggestions de contacts, publicités ciblées.

**Point clé :** Même sans publier activement, un utilisateur génère de l'identité numérique via ses métadonnées de navigation (identité agissante).

### Étape 2 : L'E-Réputation et les recours juridiques

L'e-réputation est l'image véhiculée ou subie sur Internet : avis clients, commentaires, articles, piratage.

**La diffamation :**
- Définition : allégation publique d'un fait non vérifié portant atteinte à l'honneur ou à l'image.
- Délai d'action : **3 mois** à compter de la publication.
- Cadre : loi sur la liberté de la presse de 1881.

**Le dénigrement :**
- Définition : atteinte portée aux produits ou services d'une entreprise ayant un impact sur sa clientèle.
- Délai d'action : **5 ans**.
- Cadre : responsabilité civile (article 1240 du Code civil).

**Point clé :** La différence entre diffamation et dénigrement tient à la cible — la diffamation vise la personne (honneur/image), le dénigrement vise les produits/services.

### Étape 3 : Usurpation d'identité et cyberattaques

**Usurpation d'identité numérique :**
- Pénalisée par la loi **LOPPSI 2** : **1 an d'emprisonnement** et **15 000 € d'amende**.
- Pour la prouver, il faut réunir deux éléments :
  - **Élément matériel** : utilisation d'un nom, logo, marque appartenant à autrui.
  - **Élément intentionnel** : volonté délibérée de nuire ou de tromper.

**Cyberattaques courantes :**

- **Phishing (hameçonnage)** : technique d'ingénierie sociale visant à récupérer des identifiants en se faisant passer pour un tiers de confiance (banque, administration, etc.).
- **Defacement (défiguration)** : modification non autorisée de la page d'accueil d'un site web, exploitant une vulnérabilité, dans le but d'impacter l'image de l'organisation.
- **Vol de mots de passe via FTP** : le manque de filtrage d'adresses IP sur un service FTP est une vulnérabilité fréquemment exploitée pour dérober des identifiants.

**Point clé :** Le phishing reste l'attaque la plus répandue car elle exploite le facteur humain, pas une faille technique.

### Points clés à retenir — Chapitre 2
- L'identité numérique a 3 composantes : déclarative, agissante, calculée
- L'identité agissante se génère même sans action volontaire de l'utilisateur
- Diffamation = atteinte à la personne (délai 3 mois) / Dénigrement = atteinte aux produits (délai 5 ans)
- Usurpation d'identité numérique : loi LOPPSI 2, 1 an + 15 000 €
- Preuve d'usurpation = élément matériel + élément intentionnel
- Les attaques courantes : phishing, defacement, vol FTP
- Le facteur humain reste la première vulnérabilité exploitée

---

## Chapitre 3 — La Preuve Électronique et la Signature

### Objectif
Comprendre la valeur juridique de la preuve électronique, les conditions de sa recevabilité et le rôle de la signature électronique.

### Étape 1 : Force probante de l'écrit électronique

Depuis la loi du **13 mars 2000**, l'écrit électronique possède une **valeur juridique (force probante) identique à l'écrit papier**, à condition que certaines conditions soient respectées.

**Conditions de recevabilité :**
- **Identification de la personne** : l'auteur du document doit être authentifié de manière fiable (authentification).
- **Intégrité de la preuve** : le document ne doit pas avoir été modifié depuis sa création.

**Point clé :** Un simple SMS ou courriel ne constitue PAS une preuve recevable car il ne garantit ni l'intégrité du contenu ni l'identité de l'auteur de façon certaine.

### Étape 2 : La signature électronique

La signature électronique remplit trois fonctions essentielles :

- **Manifester le consentement** : elle prouve que le signataire a approuvé le contenu du document.
- **Garantir l'intégrité** : elle assure que le document n'a pas été altéré après signature.
- **Assurer la non-répudiation** : le signataire ne peut pas nier avoir signé le document.

**Les 3 niveaux de signature électronique (eIDAS) :**
- **Simple** : clic sur "J'accepte", scan de signature manuscrite. Faible valeur probante.
- **Avancée** : liée au signataire de manière univoque, créée sous son contrôle exclusif. Valeur probante moyenne.
- **Qualifiée** : basée sur un certificat qualifié délivré par un prestataire de confiance. Équivalente à la signature manuscrite.

**Point clé :** La non-répudiation est un concept fondamental — une fois signé électroniquement (signature qualifiée), le signataire ne peut plus contester sa signature.

### Étape 3 : Le coffre-fort numérique

Le coffre-fort numérique est un espace de stockage sécurisé ayant pour objectif principal de **conserver les données intactes dans le temps**.

**Caractéristiques :**
- Garantit l'**intégrité** des informations avant restitution.
- Assure la **pérennité** du stockage.
- Contrôle les **accès** de manière stricte.
- Trace toutes les **opérations** effectuées (dépôt, consultation, suppression).

**Point clé :** Le coffre-fort numérique ne sert pas à chiffrer les données mais à garantir qu'elles n'ont pas été modifiées entre le moment du dépôt et celui de la restitution (intégrité).

### Points clés à retenir — Chapitre 3
- Depuis 2000, l'écrit électronique a la même valeur que l'écrit papier sous conditions
- Les 2 conditions : identification de l'auteur + intégrité du document
- Un SMS ou email seul ne constitue PAS une preuve recevable
- La signature électronique assure : consentement, intégrité, non-répudiation
- 3 niveaux eIDAS : simple, avancée, qualifiée
- Seule la signature qualifiée équivaut à la signature manuscrite
- Le coffre-fort numérique garantit l'intégrité dans le temps, pas le chiffrement

---

## Chapitre 4 — La Cryptographie

### Objectif
Comprendre les mécanismes cryptographiques fondamentaux : hachage, chiffrement symétrique, chiffrement asymétrique et leurs applications concrètes.

### Étape 1 : Les piliers de la SSI et le principe de Kerckhoffs

La sécurité des systèmes d'information (SSI) repose sur **6 piliers** fondamentaux :
- **Disponibilité** : le système est accessible quand on en a besoin.
- **Intégrité** : les données n'ont pas été modifiées de manière non autorisée.
- **Confidentialité** : seules les personnes autorisées accèdent aux données.
- **Traçabilité** : les actions sont enregistrées et imputables.
- **Authentification** : l'identité des utilisateurs est vérifiée.
- **Non-répudiation** : un acteur ne peut nier avoir réalisé une action.

**Principe de Kerckhoffs :**
La sécurité d'un cryptosystème doit reposer **uniquement sur le secret de la clé**, et non sur le secret de l'algorithme. Un algorithme public, étudié et audité par la communauté, est toujours préférable à un algorithme "maison" gardé secret.

**Point clé :** Si un système de chiffrement n'est sûr que parce que personne ne connaît l'algorithme, il est fondamentalement vulnérable. C'est la clé qui doit être secrète, pas la méthode.

### Étape 2 : Le hachage

Le hachage est une **fonction à sens unique (irréversible)** qui transforme une donnée de taille variable en une **empreinte (condensat) de taille fixe**.

**Caractéristiques :**
- **Irréversible** : impossible de retrouver la donnée originale à partir de l'empreinte.
- **Déterministe** : la même entrée produit toujours la même empreinte.
- **Sensible** : un changement minime dans l'entrée produit une empreinte complètement différente (effet avalanche).
- **Résistante aux collisions** : il est quasi impossible de trouver deux entrées produisant la même empreinte.

**Algorithmes courants :**
- **MD5** : 128 bits — obsolète, vulnérable aux collisions.
- **SHA-1** : 160 bits — déprécié.
- **SHA-256** : 256 bits — standard actuel recommandé.

**Protection des mots de passe :**
Pour stocker un mot de passe de manière sécurisée, on ajoute un **"sel" (salt)** — un élément aléatoire unique par utilisateur — et on effectue **plusieurs tours** (itérations) de la fonction de hachage. Cela rend les attaques par force brute et par tables arc-en-ciel (rainbow tables) beaucoup plus coûteuses.

**Point clé :** Le hachage n'est PAS du chiffrement — on ne peut pas "déhacher" une empreinte. C'est une fonction à sens unique.

### Étape 3 : Cryptographie symétrique

La cryptographie symétrique repose sur **une seule clé secrète partagée** entre l'émetteur et le destinataire pour chiffrer et déchiffrer.

**Chiffrement par bloc (AES, DES) :**
Les données sont découpées en blocs de taille fixe puis chiffrés.

- **Mode ECB (Electronic Code Book)** : chaque bloc est chiffré indépendamment. **DÉCONSEILLÉ** car des blocs clairs identiques produisent des blocs chiffrés identiques, ce qui révèle des motifs.
- **Mode CBC (Cipher Block Chaining)** : chaque bloc est combiné (XOR) avec le bloc chiffré précédent avant d'être chiffré. **RECOMMANDÉ** car il introduit un **vecteur d'initialisation (IV)** qui rend chaque chiffrement unique.

**Chiffrement par flot (RC4) :**
Les données sont chiffrées en continu, bit par bit ou octet par octet, grâce à un **générateur pseudo-aléatoire (PRNG)** et une opération **XOR**.

**Point clé :** En symétrique, le problème majeur est la distribution de la clé — comment transmettre la clé secrète à son correspondant de manière sécurisée ?

### Étape 4 : Cryptographie asymétrique

La cryptographie asymétrique repose sur un système de **bi-clé** : une **clé publique** (connue de tous) et une **clé privée** (gardée secrète).

**Pour la confidentialité :**
- L'émetteur chiffre le message avec la **clé publique du destinataire**.
- Le destinataire déchiffre avec sa **clé privée**.
- Seul le détenteur de la clé privée peut lire le message.

**Pour l'authentification / signature :**
- Le signataire chiffre l'empreinte (hash) du document avec sa **clé privée**.
- N'importe qui peut vérifier la signature avec la **clé publique** du signataire.
- Cela prouve l'identité du signataire et l'intégrité du document.

**Algorithmes courants :** RSA, ECC (Elliptic Curve Cryptography).

**PFS (Perfect Forward Secrecy) :**
Implémentée par des algorithmes comme **Diffie-Hellman (DHE)**, la PFS garantit que même si une clé privée est compromise dans le futur, les communications passées restent sécurisées. Chaque session utilise une clé éphémère unique.

**Point clé :** En asymétrique, on chiffre avec la clé publique du destinataire (confidentialité) et on signe avec sa propre clé privée (authentification). Ne pas confondre les deux usages.

### Étape 5 : Les outils cryptographiques

**GPG (GNU Privacy Guard) :**
Implémentation libre du standard **OpenPGP**. Permet de chiffrer et signer des messages ou des fichiers.

**Outils associés :**
- **Kleopatra** : interface graphique pour la gestion de clés GPG.
- **VeraCrypt** : création de volumes chiffrés (conteneurs ou partitions entières).
- **Thunderbird** : client de messagerie supportant le chiffrement et la signature des emails via GPG.

**Point clé :** GPG repose sur un modèle de confiance décentralisé (Web of Trust) contrairement aux certificats X.509 qui reposent sur des autorités de certification centralisées.

### Points clés à retenir — Chapitre 4
- Les 6 piliers SSI : Disponibilité, Intégrité, Confidentialité, Traçabilité, Authentification, Non-répudiation
- Principe de Kerckhoffs : la sécurité repose sur la clé, pas sur l'algorithme
- Hachage = fonction à sens unique, ce n'est PAS du chiffrement
- SHA-256 est le standard actuel, MD5 et SHA-1 sont obsolètes
- Sel + tours = protection contre force brute et rainbow tables
- Symétrique : une clé partagée, problème = distribution de la clé
- ECB déconseillé (motifs visibles), CBC recommandé (chaînage + IV)
- Asymétrique : clé publique pour chiffrer, clé privée pour signer
- PFS (Diffie-Hellman) protège les sessions passées même si la clé privée est compromise
- GPG = OpenPGP, modèle décentralisé (Web of Trust)

---

## Chapitre 5 — PKI, Certificats et Audits

### Objectif
Comprendre le fonctionnement d'une infrastructure à clés publiques (PKI), le rôle des certificats numériques, le protocole TLS et les principes de l'audit SSI.

### Étape 1 : PKI et certificats numériques

La **PKI (Public Key Infrastructure / Infrastructure à Clés Publiques)** est un ensemble de composants permettant de gérer les certificats numériques et les clés publiques de manière sécurisée.

**L'Autorité de Certification (CA ou AC) :**
- La CA **signe les certificats** numériques, garantissant l'identité du titulaire.
- Une **CA Root (racine)** possède un certificat **auto-signé** — elle se certifie elle-même.
- La CA Root signe les certificats des **CA Intermediate (intermédiaires)**.
- Cela forme une **chaîne de confiance** : CA Root → CA Intermediate → Certificat final.

**La CRL (Certificate Revocation List) :**
Liste des certificats révoqués avant leur date d'expiration, par exemple en cas de compromission de la clé privée. Les navigateurs vérifient la CRL avant de faire confiance à un certificat.

**Point clé :** La chaîne de confiance remonte toujours jusqu'à une CA Root. Si la CA Root est compromise, toute la chaîne s'effondre.

### Étape 2 : Le protocole TLS

Le protocole **TLS (Transport Layer Security)** sécurise la couche transport TCP, transformant par exemple HTTP en **HTTPS**.

**La Ciphersuite :**
La sécurité d'une connexion TLS dépend de la combinaison d'algorithmes négociée (ciphersuite) qui inclut :
- Un algorithme d'**échange de clés** (ex : DHE, ECDHE)
- Un algorithme d'**authentification** (ex : RSA, ECDSA)
- Un algorithme de **chiffrement** (ex : AES-256-CBC, ChaCha20)
- Un algorithme d'**intégrité** (ex : SHA-256, SHA-384)

**Le Handshake TLS :**
La communication sécurisée démarre par une phase de négociation (handshake) durant laquelle :
1. Le client envoie les ciphersuites supportées.
2. Le serveur choisit et envoie son certificat.
3. Le client **vérifie la signature du certificat** en remontant la chaîne de confiance.
4. Les clés de session sont échangées.
5. La communication chiffrée commence.

**Point clé :** Le handshake TLS utilise la cryptographie asymétrique pour l'échange de clés, puis bascule en cryptographie symétrique pour le transfert de données (plus rapide).

### Étape 3 : L'audit SSI

L'audit de sécurité des systèmes d'information est une démarche structurée d'évaluation.

**L'analyse des risques :**
Se base sur deux variables :
- **Gravité** : l'impact potentiel si le risque se concrétise.
- **Probabilité (vraisemblance)** : la chance que le risque se produise.
La combinaison des deux donne le **niveau de risque** et permet de prioriser les actions.

**Définition de l'audit :**
- C'est une **expertise menée par des personnes impartiales**.
- Son but est de **vérifier la conformité à une norme** (ISO 27001, RGPD, etc.).
- Il identifie les **points faibles** et propose des **axes d'amélioration**.
- Il produit des **résultats objectifs** pour aider à la prise de décision.

**Ce qu'un audit n'est PAS :**
- Un audit n'a **pas vocation à surveiller** les employés.
- Un audit n'a **pas vocation à sanctionner**.
- Un audit n'est **pas une opération de contrôle hiérarchique**.

**Point clé :** L'audit est un outil d'amélioration continue, pas un outil de sanction. Il doit être mené par des personnes indépendantes et impartiales.

### Points clés à retenir — Chapitre 5
- La PKI gère les certificats et clés publiques via des autorités de certification (CA)
- Chaîne de confiance : CA Root (auto-signée) → CA Intermediate → Certificat final
- La CRL liste les certificats révoqués (compromission de clé privée, etc.)
- TLS sécurise la couche transport (HTTP → HTTPS)
- La ciphersuite combine : échange de clés + authentification + chiffrement + intégrité
- Le handshake TLS démarre en asymétrique puis bascule en symétrique
- Audit = expertise impartiale, vérification de conformité, identification des faiblesses
- Analyse des risques = gravité × probabilité
- L'audit n'est jamais un outil de surveillance ou de sanction
