export type Locale = 'fr' | 'en'
export type StatusKey = 'built' | 'tested' | 'planned'

export const statusKeys: StatusKey[] = ['built', 'tested', 'planned']
// Date à laquelle les statuts ci-dessous ont été vérifiés dans les PROJECT_STATE.md des dépôts.
export const statusCheckedOn = '2026-10-24'

type Localized = Record<Locale, string>

export type DecisionCategory = 'security' | 'reliability' | 'scope' | 'transparency' | 'user' | 'business' | 'data'
export type Decision = { category: DecisionCategory, text: Localized, trace?: { label: string, url: string } }
export type UserNeed = { who: Localized, need: Localized }
export type ProjectScreenshot = {
  src: string
  width: number
  height: number
  alt: Localized
  caption: Localized
}
// runnable : exécutée et vérifiée ; online : consultable en ligne ; preparing : pas encore réalisable publiquement.
// video : fichiers public/demos/{file}-{fr|en}.mp4 et {file}-{fr|en}-poster.webp, à n'ajouter qu'une fois enregistrés et contrôlés.
export type Demo = {
  title: Localized, detail: Localized, objective?: Localized, limits?: Localized, steps?: Record<Locale, string[]>,
  state: 'runnable' | 'online' | 'preparing', stateLabel?: Localized, filmed: boolean, link?: string,
  video?: { file: string, duration: Localized },
  screenshot?: ProjectScreenshot,
}

export type CaseStudy = {
  id: string
  number: string
  title: string
  featured?: boolean
  screenshot?: ProjectScreenshot
  category: Record<Locale, string>
  stage: Record<Locale, string>
  description: Record<Locale, string>
  highlights: Record<Locale, string[]>
  problem: Record<Locale, string>
  role: Record<Locale, string>
  productExperiment?: { title: Localized, paragraphs: Localized[] }
  users: UserNeed[]
  usersNote?: Localized
  decisions: Decision[]
  demos: Demo[]
  status: Record<StatusKey, Record<Locale, string[]>>
  statusCheckedOn?: string
  statusSourceLabel?: Localized
  // Absent pour MES : aucun lien vers ce dépôt n'est affiché (confidentialité).
  statusSource?: string
  proof: Record<Locale, string>
  limit: Record<Locale, string>
  tags: string[]
  repoUrl?: string
  repoButton?: boolean
  releaseUrl?: string
  releaseTag?: string
}

const workflowbenchScreenshot: ProjectScreenshot = {
  src: '/assets/workflowbench-comparison.png',
  width: 1440,
  height: 1040,
  alt: {
    fr: 'Capture de l’interface React de WorkflowBench comparant deux rapports sur 20 cas : le cas no-order-reference est signalé en régression, avec le champ /orderId absent dans la version de référence (PASS) et égal à "ORD-0000" dans la version candidate (FAIL).',
    en: 'Screenshot of the WorkflowBench React interface comparing two 20-case reports: the no-order-reference case is flagged as a regression, with /orderId absent in the baseline (PASS) and set to "ORD-0000" in the candidate (FAIL).',
  },
  caption: {
    fr: 'Comparaison côte à côte sur 20 cas : le champ /orderId est absent en référence (PASS), mais la version candidate invente "ORD-0000" (FAIL).',
    en: 'Side-by-side comparison across 20 cases: /orderId is absent in baseline (PASS), while the candidate invents "ORD-0000" (FAIL).',
  },
}

export const cases: CaseStudy[] = [
  {
    id: 'kinsaya',
    number: '01',
    title: 'Kin’Saya Studio',
    featured: true,
    category: { fr: 'Projet client · PWA full-stack IA', en: 'Client project · Full-stack AI PWA' },
    stage: { fr: 'Préproduction · livraison prévue fin décembre 2026', en: 'Pre-production · delivery planned for late December 2026' },
    description: {
      fr: 'Mon premier projet client réel : un studio de communication sur mesure pour les dirigeants d’un restaurant. Il réunit leurs connaissances, leurs ressources de marque, la création assistée par IA, la validation et l’historique des publications.',
      en: 'My first real client project: a custom communication studio for the managers of a restaurant. It brings together their knowledge, brand assets, AI-assisted content creation, approval and publication history.',
    },
    highlights: {
      fr: [
        'Validation humaine imposée en base de données : aucun contenu n’est marqué publié sans l’accord nominatif d’un dirigeant.',
        'Consigne IA construite automatiquement à partir des seules connaissances confirmées du restaurant : aucun prompt à écrire.',
        'Recette locale du 9 décembre 2026 au vert : 890 tests unitaires, 563 contrôles SQL/RLS, 73 tests d’intégration et 222 tests de bout en bout.',
      ],
      en: [
        'Human approval enforced in the database: no content is marked as published without a named manager’s approval.',
        'AI prompt built automatically from the restaurant’s confirmed knowledge only: no prompt to write.',
        'Local acceptance run of 9 December 2026 passing: 890 unit tests, 563 SQL/RLS checks, 73 integration tests and 222 end-to-end tests.',
      ],
    },
    problem: {
      fr: 'Pour chaque publication (plat du jour, nouveauté, horaires, événement), les dirigeants changeaient d’outil, réexpliquaient le contexte du restaurant à ChatGPT et vérifiaient la charte graphique à la main. Les ressources étaient dispersées et rien ne gardait la trace de ce qui avait été validé ou publié.',
      en: 'For every post (dish of the day, new item, opening hours, event), the managers switched tools, re-explained the restaurant’s context to ChatGPT and checked the brand guidelines by hand. Assets were scattered and nothing recorded what had been approved or published.',
    },
    role: {
      fr: 'Seul interlocuteur technique du client, j’ai mené le projet de bout en bout : discovery avec les trois dirigeants, PRD et critères d’acceptation mesurables, roadmap par phases, registre de décisions d’architecture, design system et maquettes, puis développement full-stack (React, TypeScript, PostgreSQL, Edge Functions), stratégie de tests et exploitation (sauvegardes, déploiements versionnés, surveillance). J’ai développé avec des agents IA (Claude Code, Gemini), en relisant chaque changement et en le validant par une recette avant fusion.',
      en: 'As the client’s sole technical contact, I led the project end to end: discovery with the three managers, PRD and measurable acceptance criteria, phased roadmap, architecture decision log, design system and mockups, then full-stack development (React, TypeScript, PostgreSQL, Edge Functions), test strategy and operations (backups, versioned deployments, monitoring). I built with AI agents (Claude Code, Gemini), reviewing every change and validating it through an acceptance run before merging.',
    },
    users: [
      {
        who: { fr: 'Trois dirigeants du restaurant', en: 'Three restaurant managers' },
        need: {
          fr: 'Créer, faire valider et publier un contenu fidèle à la marque depuis leur smartphone, sans compétence technique ni prompt à rédiger.',
          en: 'Create, approve and publish on-brand content from their smartphone, with no technical skills and no prompt to write.',
        },
      },
      {
        who: { fr: 'Administrateur technique (mon rôle)', en: 'Technical administrator (my role)' },
        need: {
          fr: 'Gérer les comptes, les sauvegardes, les mises à jour et le diagnostic à distance, sans aucun droit sur les contenus éditoriaux.',
          en: 'Manage accounts, backups, updates and remote diagnostics, with no rights over editorial content.',
        },
      },
    ],
    usersNote: {
      fr: 'L’identité des personnes, les données du restaurant et ses ressources de marque ne sont volontairement pas présentées.',
      en: 'The identity of the people involved, the restaurant’s data and its brand assets are deliberately not disclosed.',
    },
    decisions: [
      {
        category: 'user',
        text: {
          fr: 'Faire de la simplicité un critère d’acceptation bloquant : aucun prompt à écrire, trois étapes au plus par opération courante, autonomie des trois dirigeants.',
          en: 'Make simplicity a blocking acceptance criterion: no prompt to write, at most three steps per everyday task, full autonomy for the three managers.',
        },
      },
      {
        category: 'security',
        text: {
          fr: 'Imposer en base, et pas seulement dans l’interface, la validation humaine et la garde commerciale avant toute publication (Row Level Security, déclencheurs, fonctions dédiées).',
          en: 'Enforce human approval and the commercial safeguard before any publication in the database, not just in the UI (Row Level Security, triggers, dedicated functions).',
        },
      },
      {
        category: 'transparency',
        text: {
          fr: 'Utiliser ChatGPT, Canva et CapCut en mode assisté, avec les abonnements du client : l’application prépare, copie et ouvre, sans simuler de connexion. Des adaptateurs isolent ce mode pour brancher une intégration directe plus tard sans changer les écrans.',
          en: 'Use ChatGPT, Canva and CapCut in assisted mode, with the client’s own subscriptions: the app prepares, copies and opens, without faking a connection. Adapters isolate this mode so a direct integration can be plugged in later without changing the screens.',
        },
      },
      {
        category: 'data',
        text: {
          fr: 'Construire la consigne IA uniquement à partir des connaissances confirmées et à jour, puis découper la réponse et contrôler prix, mentions obligatoires et expressions interdites.',
          en: 'Build the AI prompt only from confirmed, up-to-date knowledge, then split the answer and check prices, mandatory notices and banned wording.',
        },
      },
      {
        category: 'security',
        text: {
          fr: 'Comptes nominatifs sur inscription fermée, double authentification TOTP obligatoire, fichiers privés lus par liens signés de cinq minutes et contenu réel vérifié côté serveur.',
          en: 'Named accounts with closed sign-up, mandatory TOTP two-factor authentication, private files read through five-minute signed links and actual content verified server-side.',
        },
      },
      {
        category: 'reliability',
        text: {
          fr: 'Rendre l’application maintenable à distance : déploiements versionnés avec retour arrière, sauvegardes chiffrées hors site et restauration testée.',
          en: 'Make the app maintainable remotely: versioned deployments with rollback, encrypted off-site backups and a tested restore.',
        },
      },
      {
        category: 'business',
        text: {
          fr: 'Viser zéro euro de coût ajouté pour le périmètre actuel : offres gratuites d’hébergement et abonnements déjà détenus, sans appel d’API payant. Ce montant vaut dans les conditions actuelles des fournisseurs et pour le volume du pilote ; il peut évoluer si l’un ou l’autre change.',
          en: 'Target zero added cost for the current scope: free hosting tiers and subscriptions the client already has, with no paid API calls. This holds under the providers’ current terms and the pilot’s volume; it may change if either changes.',
        },
      },
    ],
    demos: [
      {
        title: { fr: 'Démonstration en préparation', en: 'Demo in preparation' },
        detail: {
          fr: 'Parcours prévu : connaissance confirmée, création assistée en trois étapes, validation par un dirigeant, publication déclarée puis historique. Elle utilisera le mode démonstration de l’application, avec des données fictives. Aucune capture n’est publiée sans l’accord du client.',
          en: 'Planned walkthrough: confirmed knowledge, three-step assisted creation, approval by a manager, declared publication, then history. It will use the app’s demo mode with fictional data. No screenshot is published without the client’s consent.',
        },
        state: 'preparing', filmed: false,
      },
    ],
    status: {
      built: {
        fr: [
          'PWA installable : connaissances sourcées et historisées, bibliothèque de médias privée, atelier de création en trois étapes, validation collaborative, calendrier éditorial et historique.',
          'Parcours IA assisté : consigne générée, aller-retour avec ChatGPT, découpage et contrôles de la réponse, kits visuel (Canva) et vidéo (CapCut, sous-titres .srt).',
          'Sécurité : comptes nominatifs, double authentification TOTP, rôles et Row Level Security sur toutes les tables métier, quotas de stockage imposés en base.',
          'Exploitation : déploiements versionnés avec retour arrière, sauvegardes chiffrées incrémentales, surveillance et diagnostic à distance, mises à jour PWA contrôlées.',
        ],
        en: [
          'Installable PWA: sourced, versioned knowledge, private media library, three-step creation workshop, collaborative approval, editorial calendar and history.',
          'Assisted AI flow: generated prompt, round trip with ChatGPT, answer splitting and checks, visual (Canva) and video (CapCut, .srt subtitles) kits.',
          'Security: named accounts, TOTP two-factor authentication, roles and Row Level Security on every business table, storage quotas enforced in the database.',
          'Operations: versioned deployments with rollback, encrypted incremental backups, remote monitoring and diagnostics, controlled PWA updates.',
        ],
      },
      tested: {
        fr: [
          'Recette consolidée locale du 09/12/2026 (commit df1b7f1) : 890 tests unitaires et de composants, 563 contrôles SQL/RLS, 18 scénarios de concurrence et 73 tests d’intégration sur Supabase local.',
          'Même recette du 09/12/2026 : 222 tests de bout en bout Playwright (Chromium et WebKit) couvrant le mode démonstration, les parcours connectés, les mises à jour et le retour arrière.',
          'Même recette du 09/12/2026 : 0 violation WCAG 2.2 AA (axe-core), 0 débordement sur 84 combinaisons d’écrans de 360 à 1 920 px, 0 cible tactile sous 44 px, 0 vulnérabilité npm, 0 secret détecté, JavaScript initial sous le budget de 135 Ko gzip, déploiement à blanc réussi.',
          'Rejoué le 12/12/2026 sur le même code : 890/890 tests unitaires et de composants réussis. Les autres suites n’ont pas été relancées depuis la recette du 9 décembre.',
        ],
        en: [
          'Consolidated local acceptance run on 2026-12-09 (commit df1b7f1): 890 unit and component tests, 563 SQL/RLS checks, 18 concurrency scenarios and 73 integration tests on local Supabase.',
          'Same 2026-12-09 run: 222 Playwright end-to-end tests (Chromium and WebKit) covering demo mode, signed-in flows, updates and rollback.',
          'Same 2026-12-09 run: 0 WCAG 2.2 AA violations (axe-core), 0 overflow across 84 screen combinations from 360 to 1,920 px, 0 touch target under 44 px, 0 npm vulnerabilities, 0 secrets detected, initial JavaScript under the 135 KB gzip budget, dry-run deployment successful.',
          'Re-run on 2026-12-12 on the same code: 890/890 unit and component tests passed. The other suites have not been re-run since the 9 December acceptance run.',
        ],
      },
      planned: {
        fr: [
          'Déploiement cloud en cours de préparation : aucune mise en production à ce jour, recette en production à mener avant la livraison.',
          'Aucun test sur un vrai iPhone ou un vrai Mac à ce stade : WebKit sous Playwright ne remplace pas ces essais.',
          'Pilote d’un mois avec les dirigeants après la livraison : adoption, autonomie et temps gagné ne sont pas encore mesurés.',
          'Aucune connexion directe à ChatGPT, Canva ou CapCut : elle dépend des conditions officielles de chaque fournisseur.',
        ],
        en: [
          'Cloud deployment being prepared: nothing in production yet; a production acceptance run is due before delivery.',
          'No testing on a real iPhone or Mac yet: WebKit under Playwright does not replace those trials.',
          'One-month pilot with the managers after delivery: adoption, autonomy and time saved are not measured yet.',
          'No direct connection to ChatGPT, Canva or CapCut: it depends on each provider’s official terms.',
        ],
      },
    },
    statusCheckedOn: '2026-12-12',
    statusSourceLabel: {
      fr: 'Sources : recette consolidée et documentation du dépôt privé du projet, vérifiées le',
      en: 'Sources: consolidated acceptance run and documentation of the project’s private repository, checked on',
    },
    proof: {
      fr: 'PWA React 19, TypeScript strict et Vite ; Supabase (PostgreSQL, Row Level Security, Auth avec double authentification, Storage privé, Edge Functions) ; hébergement statique Cloudflare ; tests Vitest, Playwright et contrôles SQL. Décisions d’architecture et critères d’acceptation documentés et datés.',
      en: 'React 19, strict TypeScript and Vite PWA; Supabase (PostgreSQL, Row Level Security, Auth with two-factor authentication, private Storage, Edge Functions); Cloudflare static hosting; Vitest, Playwright and SQL checks. Architecture decisions and acceptance criteria documented and dated.',
    },
    limit: {
      fr: 'Projet en préproduction : toutes les fonctionnalités et tous les tests cités ont été validés en local, pas encore en production. Aucun gain de temps n’est revendiqué tant que le pilote ne l’a pas mesuré. Le code est privé : aucun lien vers le dépôt n’est publié.',
      en: 'Pre-production project: every feature and test listed was validated locally, not yet in production. No time savings are claimed until the pilot measures them. The code is private: no link to the repository is published.',
    },
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL RLS', 'PWA', 'Playwright'],
  },
  {
    id: 'workflowbench',
    number: '02',
    title: 'WorkflowBench',
    featured: true,
    screenshot: workflowbenchScreenshot,
    category: { fr: 'Outil open source · Tests IA', en: 'Open-Source Tool · AI Testing' },
    stage: { fr: 'Open source · v0.1.0', en: 'Open source · v0.1.0' },
    description: {
      fr: 'Outil open source pour tester les réponses JSON d’un workflow IA et comparer les résultats entre deux versions.',
      en: 'Open-source tool to test the JSON outputs of an AI workflow and compare results between two versions.',
    },
    highlights: {
      fr: [
        'Démo sur 20 cas : la version candidate corrige deux erreurs de classement, mais invente le numéro de commande ORD-0000 alors que le champ devrait être absent.',
        'L’interface React montre cet écart côte à côte entre la version de référence et la version candidate.',
        'La CLI peut faire échouer la CI dès qu’un test échoue.',
      ],
      en: [
        '20-case demo: the candidate version fixes two classification errors, but invents the order number ORD-0000 when the field should be absent.',
        'The React interface shows this difference side by side between the baseline and candidate versions.',
        'The CLI can fail CI as soon as a test fails.',
      ],
    },
    problem: {
      fr: 'Modifier un prompt, un modèle ou une branche d’un workflow IA peut corriger une erreur connue tout en introduisant une régression silencieuse dans le JSON renvoyé — par exemple un champ inventé qui respecte pourtant le schéma.',
      en: 'Changing a prompt, model or branch in an AI workflow can fix a known issue while introducing a silent regression in the returned JSON — such as an invented field that still satisfies the schema.',
    },
    role: {
      fr: 'J’ai conçu le produit, cadré le format des suites et des rapports versionnés, défini le cas concret de démonstration sur 20 cas et piloté l’implémentation de la CLI Node.js, du comparateur React local et de la CI GitHub Actions jusqu’à la release open source v0.1.0.',
      en: 'I designed the product, scoped the versioned suite and report format, defined the 20-case demo scenario and led the implementation of the Node.js CLI, the local React comparator and GitHub Actions CI through the open-source v0.1.0 release.',
    },
    users: [
      {
        who: { fr: 'Développeur ou Product Builder IA', en: 'AI developer or Product Builder' },
        need: {
          fr: 'Tester automatiquement le contrat JSON d’un workflow HTTP après une modification de prompt, de modèle ou de logique, et bloquer la CI en cas d’échec.',
          en: 'Automatically test an HTTP workflow’s JSON contract after a prompt, model or logic change, and fail CI on any test failure.',
        },
      },
      {
        who: { fr: 'Équipe produit ou QA en revue', en: 'Product or QA team during review' },
        need: {
          fr: 'Comparer deux rapports localement pour isoler les corrections et les régressions champ par champ, sans envoyer de données à un service tiers.',
          en: 'Compare two reports locally to isolate fixes and regressions field by field, without uploading data to a third-party service.',
        },
      },
    ],
    decisions: [
      {
        category: 'reliability',
        text: {
          fr: 'Distinguer strictement un champ absent d’une valeur null ou inventée : sur le cas no-order-reference, le schéma accepte "ORD-0000", mais l’assertion absent détecte la régression.',
          en: 'Strictly separate an absent field from null or an invented value: on no-order-reference, the schema accepts "ORD-0000", while the absent assertion catches the regression.',
        },
        trace: { label: 'README.md', url: 'https://github.com/bouillaultalex-max/workflowbench/blob/main/README.md#assertions-and-semantics' },
      },
      {
        category: 'reliability',
        text: {
          fr: 'Pré-valider la suite et compiler chaque schéma JSON draft-07 avec Ajv avant toute requête HTTP, sans coercition ni mutation des réponses.',
          en: 'Pre-validate the suite and compile every JSON Schema draft-07 definition with Ajv before sending any HTTP request, with zero coercion or response mutation.',
        },
        trace: { label: 'src/cli.ts', url: 'https://github.com/bouillaultalex-max/workflowbench/blob/main/src/cli.ts' },
      },
      {
        category: 'reliability',
        text: {
          fr: 'Rendre les codes de sortie CLI déterministes (0 réussite, 1 échec de cas, 2 erreur d’usage) afin de faire échouer la CI dès qu’un test échoue tout en écrivant le rapport.',
          en: 'Provide deterministic CLI exit codes (0 pass, 1 case failure, 2 usage error) so CI fails as soon as a test fails while still writing the report.',
        },
        trace: { label: 'ci.yml', url: 'https://github.com/bouillaultalex-max/workflowbench/blob/main/.github/workflows/ci.yml' },
      },
      {
        category: 'security',
        text: {
          fr: 'Refuser les URL contenant des identifiants intégrés, retirer les paramètres de requête des rapports et traiter les redirections 3xx comme erreurs sans les suivre.',
          en: 'Reject URLs with embedded credentials, strip query parameters from reports and treat 3xx redirects as errors without following them.',
        },
        trace: { label: 'Release v0.1.0', url: 'https://github.com/bouillaultalex-max/workflowbench/releases/tag/v0.1.0' },
      },
      {
        category: 'transparency',
        text: {
          fr: 'Faire tourner l’interface React de comparaison 100 % en local dans le navigateur, sans envoi serveur ni télémétrie, avec les deux rapports de démonstration prêts à charger.',
          en: 'Run the React comparison interface 100% locally in the browser, with no server uploads and no telemetry, bundling the two demo reports ready to load.',
        },
        trace: { label: 'web/src/App.tsx', url: 'https://github.com/bouillaultalex-max/workflowbench/blob/main/web/src/App.tsx' },
      },
    ],
    demos: [
      {
        title: { fr: 'Démo locale — Tri d’e-mails sur 20 cas (baseline vs candidate)', en: 'Local demo — 20-case email triage (baseline vs candidate)' },
        stateLabel: { fr: 'Exécutable · vérifiée le 28/11/2026', en: 'Runnable · verified on 2026-11-28' },
        objective: {
          fr: 'Montrer comment comparer deux versions d’un workflow IA sur 20 cas et repérer une régression silencieuse avant mise en production.',
          en: 'Show how to compare two versions of an AI workflow across 20 cases and spot a silent regression before release.',
        },
        detail: {
          fr: 'Sur 20 cas, la version candidate corrige deux erreurs de classement (billing-refund-duplicate-charge et billing-invoice-for-delivered-shipment), mais invente le numéro de commande ORD-0000 sur no-order-reference alors que le champ /orderId devrait être absent. L’interface React montre cet écart côte à côte, et la CLI retourne le code de sortie 1 pour faire échouer la CI.',
          en: 'Across 20 cases, the candidate version fixes two classification errors (billing-refund-duplicate-charge and billing-invoice-for-delivered-shipment), but invents the order number ORD-0000 on no-order-reference when /orderId should be absent. The React interface shows this difference side by side, and the CLI exits with code 1 to fail CI.',
        },
        limits: {
          fr: 'La démo fournie tourne localement contre un serveur déterministe avec sorties simulées et données fictives : aucune clé API ni appel à un modèle externe.',
          en: 'The bundled demo runs locally against a deterministic loopback server with simulated outputs and fictional data: no API keys and no external model calls.',
        },
        steps: {
          fr: [
            'Exécuter npm run demo pour lancer la CLI sur les 20 cas contre /baseline puis /candidate.',
            'Observer les 2 corrections de classement et la régression no-order-reference (code de sortie 1).',
            'Ouvrir l’interface React (npm run ui:preview) et charger la comparaison d’exemple sur 20 cas.',
            'Filtrer sur Regressions (1) et inspecter côte à côte Field absent (PASS) et "ORD-0000" (FAIL).',
          ],
          en: [
            'Run npm run demo to execute the CLI across all 20 cases against /baseline then /candidate.',
            'Observe the 2 classification fixes and the no-order-reference regression (exit code 1).',
            'Open the React interface (npm run ui:preview) and load the 20-case example comparison.',
            'Filter by Regressions (1) and inspect Field absent (PASS) side by side with "ORD-0000" (FAIL).',
          ],
        },
        state: 'runnable',
        filmed: false,
        screenshot: workflowbenchScreenshot,
        link: 'https://github.com/bouillaultalex-max/workflowbench#quick-start-clean-clone',
      },
      {
        title: { fr: 'Release v0.1.0 et intégration continue', en: 'Release v0.1.0 and continuous integration' },
        detail: {
          fr: 'Notes de version publiques v0.1.0 et workflow GitHub Actions vérifié sous Node.js 24 (npm ci, npm run check et npm run demo).',
          en: 'Public v0.1.0 release notes and GitHub Actions workflow verified on Node.js 24 (npm ci, npm run check and npm run demo).',
        },
        state: 'online',
        filmed: false,
        link: 'https://github.com/bouillaultalex-max/workflowbench/releases/tag/v0.1.0',
      },
    ],
    status: {
      built: {
        fr: [
          'CLI Node.js déterministe : exécution de suites JSON v1 en POST HTTP/HTTPS avec assertions equals, absent (JSON Pointer RFC 6901) et validation JSON Schema draft-07 via Ajv.',
          'Codes de sortie CI (0 réussite, 1 échec ou erreur de cas avec rapport écrit, 2 erreur d’arguments ou de schéma).',
          'Interface React + Vite 100 % locale : inspection d’un rapport et comparaison côte à côte de deux rapports par identifiant de cas.',
          'Démo locale autonome sur 20 cas de tri d’e-mails (/baseline et /candidate), sans clé API ni données réelles.',
        ],
        en: [
          'Deterministic Node.js CLI: runs v1 JSON suites over HTTP/HTTPS POST with equals, absent (RFC 6901 JSON Pointer) and JSON Schema draft-07 validation via Ajv.',
          'CI exit codes (0 pass, 1 case failure or error with report still written, 2 invalid arguments or schema).',
          '100% local React + Vite interface: single-report inspection and side-by-side comparison of two reports by stable case ID.',
          'Self-contained local 20-case email triage demo (/baseline and /candidate), with no API keys or real data.',
        ],
      },
      tested: {
        fr: [
          'Intégration continue GitHub Actions verte le 28/11/2026 sous Node.js 24 (npm ci, npm run check et npm run demo).',
          'Typage TypeScript strict (cœur et interface React), builds CLI + Vite et 4 suites de tests automatisés exécutés avec node --test.',
          'Démo vérifiée sur 20 cas : baseline 18 réussis / 2 échecs, candidate 19 réussis / 1 échec — 2 corrections de classement et 1 régression ("ORD-0000" inventé sur /orderId).',
          'Release open source v0.1.0 publiée sous licence MIT le 28/11/2026.',
        ],
        en: [
          'GitHub Actions CI passing on 2026-11-28 on Node.js 24 (npm ci, npm run check and npm run demo).',
          'Strict TypeScript typechecking (core and React UI), CLI + Vite builds and 4 automated test suites run with node --test.',
          '20-case demo verified: baseline 18 passed / 2 failed, candidate 19 passed / 1 failed — 2 classification fixes and 1 regression (invented "ORD-0000" on /orderId).',
          'Open-source v0.1.0 release published under the MIT license on 2026-11-28.',
        ],
      },
      planned: {
        fr: [
          'Hors périmètre v0.1.0 : comptes utilisateurs, service hébergé, base de données ou connecteurs propres à un fournisseur LLM.',
          'Mot-clé JSON Schema format accepté comme annotation et non validé en v1.',
          'Pas d’évaluation LLM-as-a-judge ni d’exécution de code arbitraire dans les suites.',
          'Aucun retour d’usage en production sur des workflows d’entreprises tierces documenté à ce stade.',
        ],
        en: [
          'Out of scope in v0.1.0: user accounts, hosted cloud service, database or vendor-specific LLM connectors.',
          'JSON Schema format keyword accepted as an annotation and not validated in v1.',
          'No LLM-as-a-judge evaluation and no arbitrary user code execution inside suites.',
          'No production usage feedback on third-party company workflows documented at this stage.',
        ],
      },
    },
    statusCheckedOn: '2026-11-28',
    statusSourceLabel: {
      fr: 'Sources : release v0.1.0, README.md et exécution CI GitHub Actions, vérifiés le',
      en: 'Sources: release v0.1.0, README.md and GitHub Actions CI run, checked on',
    },
    statusSource: 'https://github.com/bouillaultalex-max/workflowbench/releases/tag/v0.1.0',
    proof: {
      fr: 'Moteur de contrats et CLI en TypeScript strict (Node.js, Ajv), interface React + Vite exécutée localement dans le navigateur, tests node --test et intégration continue GitHub Actions publique.',
      en: 'Strict TypeScript contract engine and CLI (Node.js, Ajv), local browser-only React + Vite interface, node --test suites and public GitHub Actions CI.',
    },
    limit: {
      fr: 'Première release v0.1.0 dédiée aux tests déterministes de contrats JSON HTTP en local et en CI. Ne couvre pas l’évaluation sémantique libre (LLM-as-a-judge), les comptes hébergés ni la validation du mot-clé format. La démo fournie utilise des réponses simulées déterministes et des données fictives.',
      en: 'Initial v0.1.0 release focused on deterministic HTTP JSON contract testing locally and in CI. Does not cover free-form semantic evaluation (LLM-as-a-judge), hosted accounts or JSON Schema format validation. The bundled demo uses deterministic simulated outputs and fictional data.',
    },
    tags: ['TypeScript', 'Node.js', 'React', 'Vite', 'Ajv', 'GitHub Actions'],
    repoUrl: 'https://github.com/bouillaultalex-max/workflowbench',
    repoButton: true,
    releaseUrl: 'https://github.com/bouillaultalex-max/workflowbench/releases/tag/v0.1.0',
    releaseTag: 'v0.1.0',
  },
  {
    id: 'jarvis',
    number: '03',
    title: 'JARVIS',
    category: { fr: 'Agents IA · Orchestration', en: 'AI Agents · Orchestration' },
    stage: { fr: 'Prototype personnel · non livré', en: 'Personal prototype · not released' },
    description: {
      fr: 'Un assistant personnel orienté missions qui explore la coordination d’agents, les permissions, les outils et la vérification des résultats.',
      en: 'A mission-driven personal assistant exploring agent coordination, permissions, tools and outcome verification.',
    },
    highlights: {
      fr: ['Permissions refusées par défaut, confirmation explicite', 'Vérification du résultat démontrée sur un envoi simulé', '3 298 tests · CI Linux verte · 61 échecs sous Windows'],
      en: ['Deny-by-default permissions, explicit confirmation', 'Outcome verification demonstrated on a simulated send', '3,298 tests · Linux CI passing · 61 failures on Windows'],
    },
    problem: {
      fr: 'Les assistants IA peuvent produire une réponse convaincante sans démontrer que l’action demandée a réellement réussi, ni qu’elle était autorisée.',
      en: 'AI assistants can produce a convincing answer without proving that the requested action actually succeeded, or that it was authorized.',
    },
    role: {
      fr: 'J’ai cadré les besoins, défini les fonctionnalités, priorisé la roadmap et piloté leur implémentation avec l’assistance de Claude Code. Les vérifications documentées combinent tests automatisés, démonstrations simulées et essais personnels en conditions réelles. JARVIS est mon assistant personnel et n’a pas d’utilisateurs externes.',
      en: 'I scoped the needs, defined the features, prioritized the roadmap and led their implementation with Claude Code’s assistance. The documented checks combine automated tests, simulated demos and personal trials in a real setup. JARVIS is my personal assistant and has no external users.',
    },
    productExperiment: {
      title: { fr: 'Tester une fiche pour reprendre une décision produit', en: 'Testing a project brief to resume product work' },
      paragraphs: [
        {
          fr: 'En passant entre Codex et T3 Code, je devais retrouver la dernière décision, sa preuve et l’action suivante. Les tests réels de recherche et de lecture Obsidian avaient confirmé que les empreintes du vault restaient identiques avant et après les commandes. J’ai pris cette intégration comme premier cas pratique de ma mission Product Builder.',
          en: 'Working across Codex and T3 Code, I needed to recover the latest decision, its evidence and the next action. Real-world tests of Obsidian search and read confirmed that vault hashes matched before and after each command. I used this integration as the first case for my Product Builder workflow.',
        },
        {
          fr: 'J’ai comparé un récapitulatif dans le chat à une fiche projet minimale et choisi de tester la fiche. Mon objectif était de retrouver ces trois éléments en moins de deux minutes, avant de rouvrir l’ancien chat.',
          en: 'I compared a chat recap with a minimal project brief and chose to test the brief. My goal was to recover those three elements in under two minutes, before reopening the old chat.',
        },
        {
          fr: 'J’ai relevé trois temps : 2 min 38 s avec une relance de la commande, puis 45 s, et enfin 20 s après une pause, à partir de la fiche seule.',
          en: 'I recorded three times: 2 min 38 s with a command retry, then 45 s, and finally 20 s after a break, using the brief alone.',
        },
        {
          fr: 'Chaque essai a été chronométré une seule fois. Un lancement plus fiable et ma familiarité avec la fiche ont pu contribuer à l’écart. Sur un projet moins familier, je mesurerais aussi le nombre de messages transférés entre outils.',
          en: 'I timed each attempt once. A more reliable launch and my familiarity with the brief may have contributed to the difference. On a less familiar project, I would also count message transfers between tools.',
        },
      ],
    },
    users: [
      {
        who: { fr: 'Moi, au quotidien', en: 'Myself, day to day' },
        need: {
          fr: 'Trier et résumer ma boîte de réception, préparer une réponse, et ne rien envoyer sans mon accord explicite.',
          en: 'Triage and summarize my inbox, draft a reply, and send nothing without my explicit approval.',
        },
      },
      {
        who: { fr: 'Moi, en cadrage produit', en: 'Myself, when scoping a product' },
        need: {
          fr: 'Structurer faits, hypothèses, questions et décisions avec leurs sources, sans qu’une réponse devienne une décision par accident.',
          en: 'Structure facts, assumptions, questions and decisions with their sources, without an answer silently becoming a decision.',
        },
      },
    ],
    usersNote: {
      fr: 'JARVIS est un assistant personnel : il n’a pas d’utilisateurs externes.',
      en: 'JARVIS is a personal assistant: it has no external users.',
    },
    decisions: [
      {
        category: 'security',
        text: { fr: 'Faire passer chaque action par un point de contrôle unique, avec refus par défaut.', en: 'Route every action through a single checkpoint, denied by default.' },
        trace: { label: 'ADR 0005', url: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/docs/adr/0005-tool-executor-and-confirmation.md' },
      },
      {
        category: 'security',
        text: { fr: 'Lier une confirmation à un seul outil et au contenu exact de l’action.', en: 'Bind a confirmation to one tool and to the exact content of the action.' },
        trace: { label: 'ADR 0006', url: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/docs/adr/0006-confirmation-fingerprint-for-execute-actions.md' },
      },
      {
        category: 'security',
        text: { fr: 'Conserver les secrets dans le trousseau du système, jamais dans la configuration ni dans les échanges avec le modèle.', en: 'Keep secrets in the OS keychain, never in configuration or in exchanges with the model.' },
        trace: { label: 'ADR 0002', url: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/docs/adr/0002-secret-store-separation.md' },
      },
      {
        category: 'reliability',
        text: { fr: 'Distinguer le statut technique « exécuté » du verdict « résultat vérifié ».', en: 'Separate the technical “executed” status from the “outcome verified” verdict.' },
        trace: { label: 'run-verify-demo.ts', url: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/apps/desktop/src/run-verify-demo.ts' },
      },
      {
        category: 'scope',
        text: { fr: 'Recherche juridique limitée : budget fixe de requêtes, aucune source présentée comme droit applicable.', en: 'Limited legal search: fixed query budget, no source presented as applicable law.' },
        trace: { label: 'ADR 0016', url: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/docs/adr/0016-legal-retrieval-budget.md' },
      },
      {
        category: 'transparency',
        text: { fr: 'Documenter l’état réel du produit plutôt que présenter la roadmap comme déjà livrée.', en: 'Document actual implementation status instead of presenting the roadmap as delivered.' },
        trace: { label: 'PROJECT_STATE.md', url: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/PROJECT_STATE.md' },
      },
    ],
    demos: [
      {
        title: { fr: 'Démo A — Exécution et vérification', en: 'Demo A — Execution and verification' },
        objective: {
          fr: 'Montrer qu’une action n’est exécutée qu’après confirmation, puis que son résultat est vérifié.',
          en: 'Show that an action only runs after confirmation, and that its outcome is then verified.',
        },
        detail: {
          fr: 'Une session réelle de la commande verify-demo : envoi simulé confirmé, verdict de vérification « satisfied », puis même demande refusée, sans aucun effet (code de sortie 1).',
          en: 'A real session of the verify-demo command: a confirmed simulated send, a “satisfied” verification verdict, then the same request refused with no effect (exit code 1).',
        },
        limits: {
          fr: 'Le client e-mail est simulé en mémoire : aucun service externe n’est appelé et aucun envoi Gmail réel n’est démontré. Les sorties du terminal sont en français.',
          en: 'The mail client is simulated in memory: no external service is called and no real Gmail send is demonstrated. Terminal output is in French.',
        },
        steps: {
          fr: ['Mission simulée : envoyer un message de démonstration.', 'Action autorisée : l’utilisateur confirme ; résultat technique « executed ».', 'VERIFY : verdict « satisfied », observé dans le client simulé.', 'Action refusée : « zéro effet », code de sortie 1.'],
          en: ['Simulated mission: send a demo message.', 'Allowed action: the user confirms; technical result “executed”.', 'VERIFY: “satisfied” verdict, observed in the simulated client.', 'Refused action: “zéro effet” (zero effect), exit code 1.'],
        },
        state: 'runnable', filmed: true,
        link: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/apps/desktop/src/run-verify-demo.ts',
        video: { file: 'jarvis-demo-a-verify', duration: { fr: '45 s', en: '45 s' } },
      },
      {
        title: { fr: 'Démo B — Du besoin à la décision validée', en: 'Demo B — From need to validated decision' },
        objective: {
          fr: 'Montrer comment JARVIS structure un cadrage produit et protège une décision validée.',
          en: 'Show how JARVIS structures product scoping and protects a validated decision.',
        },
        detail: {
          fr: 'Une session réelle sur un projet fictif : fiche, source, besoin utilisateur, fait, hypothèse, décision justifiée puis validée. La modification ultérieure de sa justification est refusée et la fiche reste à la révision 8.',
          en: 'A real session on a fictional project: brief, source, user need, fact, assumption, a decision justified then validated. A later change to its justification is refused and the brief stays at revision 8.',
        },
        limits: {
          fr: 'Aucune action externe : la fiche est enregistrée localement, dans un dossier temporaire. Règles déterministes, sans modèle de langage. Les sources sont déclarées, jamais vérifiées par JARVIS. Aucun usage par des tiers. Les sorties du terminal sont en français.',
          en: 'No external action: the brief is stored locally, in a temporary folder. Deterministic rules, no language model. Sources are declared, never verified by JARVIS. No third-party usage. Terminal output is in French.',
        },
        steps: {
          fr: ['Créer une fiche projet fictive.', 'Déclarer une source, puis un besoin utilisateur relié à cette source.', 'Distinguer un fait d’une hypothèse.', 'Formaliser une décision et la justifier par un fait.', 'Valider la décision.', 'Tenter de modifier sa justification : refus « invalid_transition ».', 'Vérifier que la fiche est inchangée (révision 8).'],
          en: ['Create a fictional project brief.', 'Declare a source, then a user need linked to it.', 'Keep a fact apart from an assumption.', 'Record a decision and justify it with a fact.', 'Validate the decision.', 'Try to change its justification: “invalid_transition” refusal.', 'Check that the brief is unchanged (revision 8).'],
        },
        state: 'runnable', filmed: true,
        link: 'https://github.com/bouillaultalex-max/Jarvis/tree/main/packages/project-briefs',
        video: { file: 'jarvis-demo-b-product', duration: { fr: '60 s', en: '60 s' } },
      },
      {
        title: { fr: 'Tests et intégration continue', en: 'Tests and continuous integration' },
        detail: {
          fr: 'Historique public des exécutions de la CI sur GitHub (Linux).',
          en: 'Public history of CI runs on GitHub (Linux).',
        },
        state: 'online', filmed: false,
        link: 'https://github.com/bouillaultalex-max/Jarvis/actions/workflows/ci.yml',
      },
    ],
    status: {
      built: {
        fr: [
          'Boucle d’agent bornée : chaque outil passe par un point de contrôle unique des permissions.',
          'Connecteur Gmail : lecture, classification de la boîte de réception, envoi uniquement après confirmation.',
          'Commandes terminal : chat local, fiches projet persistantes, recherche Légifrance en lecture seule.',
          'Démonstration locale de vérification du résultat après exécution d’une action.',
        ],
        en: [
          'Bounded agent loop: every tool goes through a single permission checkpoint.',
          'Gmail connector: reading, inbox classification, sending only after confirmation.',
          'Terminal commands: local chat, persistent project briefs, read-only Légifrance search.',
          'Local demo verifying the outcome after an action is executed.',
        ],
      },
      tested: {
        fr: [
          '3 298 tests exécutés le 24/10/2026 sous Windows : 3 234 réussis, 61 échecs, 3 ignorés. Les échecs sont des problèmes de portabilité Windows (chemins, permissions de fichiers).',
          'Intégration continue GitHub sous Linux verte les 22 et 23/10/2026 ; typage strict validé.',
          'Démonstration de vérification exécutée sans clé ni donnée réelle : action confirmée vérifiée, action refusée sans effet.',
          'Invariants de sécurité couverts par les tests : un outil refusé n’est jamais exécuté, une confirmation ne contourne pas un refus.',
        ],
        en: [
          '3,298 tests run on 2026-10-24 on Windows: 3,234 passed, 61 failed, 3 skipped. The failures are Windows portability issues (paths, file permissions).',
          'GitHub continuous integration on Linux passing on 2026-10-22 and 2026-10-23; strict type-checking passes.',
          'Verification demo run with no key and no real data: a confirmed action is verified, a refused action has no effect.',
          'Security invariants covered by tests: a denied tool never runs, a confirmation never overrides a denial.',
        ],
      },
      planned: {
        fr: [
          'Gmail : testé avec des doubles ; aucun usage réel documenté dans le dépôt.',
          'Mémoire contrôlée et appel d’outils par le modèle : modules non branchés dans une application.',
          'Légifrance : essai réel rapporté mais non archivé. WhatsApp : mode réel non validé.',
          'Suite de tests non portable sous Windows (61 échecs à corriger).',
        ],
        en: [
          'Gmail: tested with test doubles; no real usage documented in the repository.',
          'Controlled memory and model-driven tool calling: modules not wired into an application.',
          'Légifrance: real trial reported but not archived. WhatsApp: real mode not validated.',
          'Test suite not portable to Windows (61 failures to fix).',
        ],
      },
    },
    statusSource: 'https://github.com/bouillaultalex-max/Jarvis/blob/main/PROJECT_STATE.md',
    proof: {
      fr: 'Monorepo TypeScript strict (npm workspaces) : serveur Fastify, client terminal, abstraction LLM, connecteurs, classification d’e-mails et fiches projet. Décisions d’architecture (ADR) et état réel documentés dans le dépôt.',
      en: 'Strict TypeScript monorepo (npm workspaces): Fastify server, terminal client, LLM abstraction, connectors, email classification and project briefs. Architecture decisions (ADRs) and actual status are documented in the repository.',
    },
    limit: {
      fr: 'Prototype personnel, sans utilisateurs externes ni mesure d’impact à grande échelle. Plusieurs intégrations restent simulées ou non vérifiées en conditions réelles. Il ne s’agit pas d’un assistant commercialisé.',
      en: 'Personal prototype, with no external users or impact measurement at scale. Several integrations remain simulated or unverified in real conditions. This is not a commercial assistant.',
    },
    tags: ['TypeScript', 'AI Agents', 'Claude Code', 'Workflows'],
    repoUrl: 'https://github.com/bouillaultalex-max/Jarvis',
  },
  {
    id: 'mes',
    number: '04',
    title: 'MES',
    category: { fr: 'Produit métier · Industrie', en: 'B2B Product · Manufacturing' },
    stage: { fr: 'Prototype personnel V0.9 · non déployé', en: 'Personal V0.9 prototype · not deployed' },
    description: {
      fr: 'Un prototype de MES (Manufacturing Execution System) conçu pour centraliser les stocks, la préparation, le suivi de production et la traçabilité des lots.',
      en: 'A MES (Manufacturing Execution System) prototype designed to centralize inventory, preparation, production tracking and batch traceability.',
    },
    highlights: {
      fr: ['Faisabilité vérifiée avant chaque lot', 'Traçabilité des lots finis', 'Testée par deux utilisateurs métier'],
      en: ['Feasibility checked before each batch', 'Finished-lot traceability', 'Tested by two business users'],
    },
    problem: {
      fr: 'Des processus de préparation basés sur des tableurs rendent plus difficile l’anticipation des ruptures et la traçabilité des lots.',
      en: 'Spreadsheet-based preparation workflows make stock shortage anticipation and lot traceability harder.',
    },
    role: {
      fr: 'J’ai cadré les besoins à partir de mon expérience des opérations de production, défini les fonctionnalités et les règles métier, priorisé la roadmap et piloté leur implémentation avec l’assistance de Claude Code. J’ai assuré les vérifications fonctionnelles documentées et intégré les retours des deux premiers utilisateurs métier.',
      en: 'I scoped the needs from my experience of production operations, defined the features and business rules, prioritized the roadmap and led their implementation with Claude Code’s assistance. I carried out the documented functional checks and incorporated feedback from the first two business users.',
    },
    productExperiment: {
      title: { fr: 'Tester un choix de périmètre pour l’assistant MES', en: 'Testing a scope decision for the MES assistant' },
      paragraphs: [
        {
          fr: 'Pour la première version, j’ai limité l’assistant IA à la consultation des données métier. Après avoir identifié les outils de lecture lors d’une inspection du code, j’ai testé le parcours sur une instance isolée, avec des données fictives et un compte en lecture seule. Le fournisseur de test fonctionnait sans service d’IA externe.',
          en: 'For the first version, I limited the AI assistant to consulting business data. After identifying the read tools during a code review, I tested the flow on an isolated instance, with fictional data and a read-only account. The test provider ran without any external AI service.',
        },
        {
          fr: 'L’outil de synthèse du tableau de bord s’est exécuté avec succès. Les instantanés triés des 29 tables métier étaient identiques avant et après l’échange. Les tables de suivi de l’assistant, l’historique de connexion et le journal des migrations étaient hors de cette comparaison. Le suivi de l’assistant a enregistré les écritures prévues : une conversation et trois messages. L’historique de connexion est resté stable pendant l’échange.',
          en: 'The dashboard summary tool ran successfully. Sorted snapshots of the 29 business tables were identical before and after the exchange. The assistant’s tracking tables, the login history and the migration log were outside this comparison. The assistant’s tracking recorded the expected writes: one conversation and three messages. The login history remained unchanged during the exchange.',
        },
        {
          fr: 'Cet essai unique couvre un outil et un compte. Le fournisseur de test a confirmé l’exécution de l’outil. L’exactitude d’une réponse en langage naturel reste à vérifier. Le prochain test comparerait les chiffres donnés par un modèle aux valeurs de référence du jeu fictif. Le choix entre un modèle local et un service hébergé déterminera si ces données doivent sortir de l’environnement de test.',
          en: 'This single trial covers one tool and one account. The test provider confirmed that the tool ran. The accuracy of a natural-language answer remains to be verified. The next test would compare the figures given by a model with the reference values of the fictional dataset. The choice between a local model and a hosted service will determine whether this data has to leave the test environment.',
        },
      ],
    },
    users: [
      {
        who: { fr: 'Responsable de production', en: 'Production manager' },
        need: {
          fr: 'Préparer et lancer des lots sans mauvaise surprise de stock, et retrouver rapidement un article ou un ingrédient.',
          en: 'Prepare and launch batches without stock surprises, and quickly find an item or ingredient.',
        },
      },
      {
        who: { fr: 'Responsable adjoint et administrateur (mon rôle)', en: 'Assistant manager and administrator (my role)' },
        need: {
          fr: 'Fiabiliser recettes, stocks et imports, et gérer les comptes et leurs droits.',
          en: 'Make recipes, inventory and imports reliable, and manage accounts and permissions.',
        },
      },
      {
        who: { fr: 'Direction des opérations', en: 'Operations management' },
        need: {
          fr: 'Consulter, en lecture seule, l’état des stocks, les rapports et les tableaux de bord, sans accès aux écrans de saisie.',
          en: 'Consult stock status, reports and dashboards in read-only mode, with no access to data-entry screens.',
        },
      },
    ],
    decisions: [
      {
        category: 'user',
        text: { fr: 'Bloquer côté serveur le lancement d’un lot si le stock est insuffisant, en indiquant le composant limitant.', en: 'Block a batch launch server-side when stock is insufficient, showing the limiting component.' },
      },
      {
        category: 'user',
        text: { fr: 'Sauvegarder automatiquement les brouillons de recette, sans jamais les publier seuls.', en: 'Autosave recipe drafts without ever publishing them automatically.' },
      },
      {
        category: 'user',
        text: { fr: 'Rendre la recherche d’articles instantanée et insensible aux accents avant la montée en volume du catalogue.', en: 'Make item search instant and accent-insensitive before the catalogue grows.' },
      },
      {
        category: 'business',
        text: { fr: 'Relier chaque lot fini aux lots de matières consommés.', en: 'Link each finished lot to the material lots it consumed.' },
      },
      {
        category: 'data',
        text: { fr: 'Prévisualiser puis confirmer les imports, avec une seconde vérification côté serveur.', en: 'Preview then confirm imports, with a second server-side check.' },
      },
      {
        category: 'security',
        text: { fr: 'Limiter l’assistant IA à la lecture : aucune écriture dans les données métier.', en: 'Restrict the AI assistant to read-only access: no writes to business data.' },
      },
    ],
    demos: [
      {
        title: { fr: 'Démonstration en préparation', en: 'Demo in preparation' },
        detail: {
          fr: 'Parcours prévu : contrôle de faisabilité avant le lancement d’un lot, import avec aperçu, traçabilité d’un lot. Elle sera réalisée avec un thème neutre et des données fictives, après validation des droits de diffusion. Aucune capture n’est publiée d’ici là.',
          en: 'Planned walkthrough: feasibility check before a batch launch, import with preview, lot traceability. It will use a neutral theme and fictional data, once distribution rights are confirmed. No screenshot is published until then.',
        },
        state: 'preparing', filmed: false,
      },
    ],
    status: {
      built: {
        fr: [
          'Catalogue, recettes versionnées, stocks, préparation des lots et suivi de production.',
          'Lancement d’un lot bloqué côté serveur si le stock est insuffisant, avec le composant limitant indiqué.',
          'Traçabilité : généalogie des lots finis et recherche inverse par lot fournisseur.',
          'Imports de tableurs avec aperçu et confirmation ; comptes et rôles ; assistant IA en lecture seule.',
        ],
        en: [
          'Catalogue, versioned recipes, inventory, batch preparation and production tracking.',
          'Batch launch blocked server-side when stock is insufficient, with the limiting component shown.',
          'Traceability: finished-lot genealogy and reverse lookup by supplier lot.',
          'Spreadsheet imports with preview and confirmation; accounts and roles; read-only AI assistant.',
        ],
      },
      tested: {
        fr: [
          '868 tests unitaires de l’API et 124 tests frontend réussis, exécutés le 24/10/2026. Une suite n’a pas pu s’exécuter faute de configuration locale.',
          '171 tests de bout en bout documentés au 11/08/2026, non relancés depuis (base de test requise).',
          'Testée par deux utilisateurs métier en juillet 2026 : quatre évolutions documentées en découlent, dont le blocage d’un lot en cas de stock insuffisant.',
          'Assistant IA en lecture seule : essai unique le 08/11/2026 sur une instance isolée avec des données fictives (un outil, un compte) ; données métier comparées identiques avant et après l’échange.',
        ],
        en: [
          '868 API unit tests and 124 frontend tests passed, run on 2026-10-24. One suite could not run without local configuration.',
          '171 end-to-end tests documented on 2026-08-11, not re-run since (test database required).',
          'Tested by two business users in July 2026: four documented changes resulted, including blocking a batch when stock is insufficient.',
          'Read-only AI assistant: single trial on 2026-11-08 on an isolated instance with fictional data (one tool, one account); compared business data identical before and after the exchange.',
        ],
      },
      planned: {
        fr: [
          'Aucun déploiement en production validé ; configuration Docker non testée en conditions réelles.',
          'Qualité et coûts : implémentés côté serveur, sans écran dédié.',
          'Sauvegardes automatiques testées en développement uniquement.',
          'Assistant IA : aucun essai en atelier ; exactitude d’une réponse en langage naturel non vérifiée.',
          'Pas d’intégration continue ; compte rendu des tests utilisateurs non formalisé.',
        ],
        en: [
          'No validated production deployment; Docker setup not tested in real conditions.',
          'Quality and costing: implemented server-side, no dedicated screen.',
          'Automatic backups tested in development only.',
          'AI assistant: no trial in the workshop; accuracy of a natural-language answer not verified.',
          'No continuous integration; user test report not formalized.',
        ],
      },
    },
    proof: {
      fr: 'Monolithe modulaire : application React/Vite, API NestJS, PostgreSQL et Prisma, contrats TypeScript partagés. Décisions d’architecture et état de livraison documentés et datés.',
      en: 'Modular monolith: React/Vite app, NestJS API, PostgreSQL and Prisma, shared TypeScript contracts. Architecture decisions and delivery status documented and dated.',
    },
    limit: {
      fr: 'Prototype personnel, testé par deux utilisateurs métier en juillet 2026, non déployé en production. Ces essais ne constituent pas un usage opérationnel par l’employeur. Aucun gain chiffré n’est revendiqué faute de mesure. L’identité de l’entreprise et des personnes concernées n’est volontairement pas présentée.',
      en: 'Personal prototype, tested by two business users in July 2026, not deployed in production. These trials do not constitute operational use by the employer. No quantified gains are claimed, as none were measured. The identity of the company and the people involved is deliberately not disclosed.',
    },
    tags: ['React', 'NestJS', 'PostgreSQL', 'Product Discovery'],
  },
]

export const copy = {
  fr: {
    meta: {
      title: 'Alexandre Bouillault — Product Builder IA',
      description: 'Portfolio d’Alexandre Bouillault, Product Builder spécialisé dans les produits numériques et les agents IA. Découvrez Kin’Saya Studio, WorkflowBench, JARVIS, MES et son approche produit.',
    },
    skip: 'Aller au contenu', brandLabel: 'Alexandre Bouillault — accueil', navLabel: 'Navigation principale', languageLabel: 'Langue',
    nav: { projects: 'Projets', approach: 'Méthode', about: 'À propos', contact: 'Contact' },
    openMenu: 'Ouvrir la navigation', closeMenu: 'Fermer la navigation',
    status: 'En recherche de poste · Product Builder IA',
    heroEyebrow: 'PRODUCT BUILDER · IA APPLIQUÉE',
    heroTitleA: 'Du problème métier', heroTitleB: 'au produit qui fonctionne.',
    heroText: 'Je relie la réalité du terrain, la réflexion produit et les outils d’intelligence artificielle pour concevoir des solutions utiles, testables et évolutives.',
    heroPrimary: 'Explorer mes projets', heroSecondary: 'Découvrir ma méthode',
    heroVisualCaption: 'Schéma de méthode — pas une capture de produit',
    location: 'Basé à Marseille · Ouvert au remote',
    proofLabel: 'Une approche ancrée dans la pratique',
    proofTitle: 'Des besoins réels. Des choix expliqués. Des prototypes vérifiables.',
    proofText: 'Ma valeur ne se limite pas à utiliser des outils d’IA : elle est dans le choix du problème, la définition du bon périmètre et l’évaluation du résultat.',
    projectsEyebrow: '01 / TRAVAUX SÉLECTIONNÉS', projectsTitle: 'Quatre projets, quatre angles complémentaires.',
    projectsText: 'Un premier projet client en préproduction, un outil open source de test de workflows IA, une architecture d’agents et un logiciel métier industriel. Chaque étude de cas distingue ce qui existe de ce qui reste à construire.',
    seeCase: 'Voir l’étude de cas', source: 'Voir le dépôt', sourceAria: 'Dépôt GitHub de',
    viewCode: 'Voir le code', viewCodeAria: 'Code source GitHub de',
    releaseLabel: 'Release', releaseAria: 'Notes de release GitHub de',
    realScreenshotBadge: 'CAPTURE RÉELLE',
    statusLegend: 'Légende des études de cas',
    statusLabels: { built: 'Implémenté', tested: 'Testé', planned: 'Non livré / à vérifier' },
    statusHelp: 'Implémenté : présent dans le code, au stade de prototype. Testé : résultat vérifié, avec sa date. Non livré / à vérifier : absent, partiel ou non vérifié en conditions réelles.',
    statusTitle: 'État réel du projet',
    statusSourceLabel: 'Sources : tests exécutés et PROJECT_STATE.md du dépôt, vérifiés le',
    statusSourceInternal: 'Sources : tests exécutés et documentation interne du projet, vérifiés le',
    usersTitle: 'Pour qui, quel besoin',
    decisionCategories: { security: 'Sécurité', reliability: 'Fiabilité', scope: 'Périmètre', transparency: 'Transparence', user: 'Retour utilisateur', business: 'Règle métier', data: 'Intégrité des données' },
    traceLabel: 'Trace publique :',
    demosTitle: 'Démonstrations',
    demoStates: { runnable: 'Exécutable · vérifiée le 24/10/2026', online: 'Consultable en ligne', preparing: 'En préparation' },
    demoNotFilmed: 'Pas encore filmée',
    demoFilmed: 'Vidéo du 24/10/2026',
    demoRealScreenshot: 'Capture réelle',
    colon: ' : ',
    demoObjective: 'Objectif', demoShows: 'Ce qu’elle montre réellement', demoLimits: 'Limites',
    demoSteps: 'Déroulé de la démonstration',
    demoVideoLabel: 'Vidéo de démonstration sans son',
    demoVideoFallback: 'Votre navigateur ne lit pas cette vidéo :',
    demoDownload: 'télécharger le fichier MP4',
    demoOpen: 'Voir le code',
    demoOpenOnline: 'Ouvrir',
    projectNote: 'WorkflowBench présente une capture réelle de son interface locale ; Kin’Saya Studio, JARVIS et MES sont illustrés par des schémas conceptuels.',
    approachEyebrow: '02 / MA MÉTHODE', approachTitle: 'Penser produit avant de penser outil.',
    approachText: 'Une méthode qui privilégie la clarté, les petits incréments et les preuves de fonctionnement.',
    steps: [
      { number:'01', label:'Comprendre', detail:'Identifier l’utilisateur, son besoin et ses contraintes.' },
      { number:'02', label:'Cadrer', detail:'Transformer le problème en périmètre, critères et roadmap.' },
      { number:'03', label:'Construire', detail:'Prototyper et orchestrer le développement avec l’IA.' },
      { number:'04', label:'Vérifier', detail:'Tester les comportements et leurs résultats réels.' },
      { number:'05', label:'Améliorer', detail:'Itérer à partir des retours et des limites observées.' },
    ],
    aboutEyebrow: '03 / PARCOURS', aboutTitle: 'Le terrain d’abord. La technologie ensuite.',
    aboutP1: 'Mon parcours s’est construit en laboratoire de production, comme responsable adjoint : gestion du laboratoire, coordination d’équipe, préparation et production, au plus près des contraintes opérationnelles. J’y ai appris à partir des irritants concrets plutôt que d’une technologie à placer.',
    aboutP2: 'J’ai engagé une reconversion vers le Product Building et je me forme avec Uncode School. Je mets cette méthode en pratique sur des projets concrets : un premier projet client (Kin’Saya Studio, studio de communication assisté par IA pour un restaurant), un outil open source de test de workflows IA (WorkflowBench), un MES de gestion de production et un assistant IA personnel.',
    aboutP3: 'J’utilise Claude Code pour piloter les réalisations techniques : je cadre, je priorise, je fais implémenter et je vérifie. Les choix produit et les validations restent sous ma responsabilité.',
    pathTitle: 'Parcours en trois étapes',
    path: [
      { label: 'Gestion de laboratoire', detail: 'Responsable adjoint d’un laboratoire de production : coordination d’équipe, préparation, stocks et traçabilité.' },
      { label: 'Reconversion Product Building', detail: 'Formation Uncode School : cadrage métier, roadmap, prototypage et IA appliquée.' },
      { label: 'Réalisations produit et IA', detail: 'Quatre projets : Kin’Saya Studio (premier projet client, en préproduction), WorkflowBench (outil open source v0.1.0), MES (prototype de gestion de production testé par deux utilisateurs) et JARVIS, assistant IA (voir Projets).' },
    ],
    skillsTitle: 'Compétences',
    skills: ['Cadrage métier & discovery', 'Roadmap & priorisation', 'Prototypage IA & agents', 'Automatisation de workflows', 'Pilotage de Claude Code', 'Coordination d’équipe', 'React / TypeScript (assisté par IA)'],
    transparencyTitle: 'Ma façon de travailler', transparency: 'Je distingue les prototypes des fonctionnalités livrées et documente les limites. Je ne revendique pas une maîtrise autonome de toutes les technologies utilisées dans mes projets.',
    contactEyebrow: '04 / ÉCHANGEONS', contactTitle: 'Un défi produit à résoudre ?',
    contactText: 'Je recherche des opportunités de Product Building et de conception de solutions IA, dans une équipe qui valorise la compréhension métier et l’expérimentation concrète.',
    contactEmail: 'Me contacter', contactLinkedin: 'Mon LinkedIn',
    cvDownload: 'Télécharger mon CV (PDF)', cvOtherLanguage: '(version anglaise)',
    newTab: '(nouvel onglet)',
    demoMethod: 'Méthode : commandes réellement exécutées sur une copie isolée de JARVIS (commit fdcd940), sorties enregistrées sans modification puis rejouées dans un émulateur de terminal (xterm.js). Seules la frappe animée et les légendes sont ajoutées.',
    demoMethodLabel: 'Enregistrement',
    demosCta: 'Voir les démos vidéo',
    footer: 'Conçu comme un produit : clair, itératif et vérifiable.', backTop: 'Retour en haut',
    caseEyebrow: 'ÉTUDE DE CAS', problem: 'Le problème', role: 'Mon rôle', decisions: 'Décisions produit', evidence: 'Stack & architecture', boundaries: 'Limites & transparence',
    caseClose: 'Fermer l’étude de cas',
  },
  en: {
    meta: {
      title: 'Alexandre Bouillault — AI Product Builder',
      description: 'Portfolio of Alexandre Bouillault, Product Builder focused on digital products and AI agents. Explore Kin’Saya Studio, WorkflowBench, JARVIS, MES and his product approach.',
    },
    skip: 'Skip to content', brandLabel: 'Alexandre Bouillault — home', navLabel: 'Primary navigation', languageLabel: 'Language',
    nav: { projects: 'Projects', approach: 'Method', about: 'About', contact: 'Contact' },
    openMenu: 'Open navigation', closeMenu: 'Close navigation',
    status: 'Open to roles · AI Product Builder',
    heroEyebrow: 'PRODUCT BUILDER · APPLIED AI',
    heroTitleA: 'From business problem', heroTitleB: 'to working product.',
    heroText: 'I connect field reality, product thinking and AI tools to design solutions that are useful, testable and built to evolve.',
    heroPrimary: 'Explore my projects', heroSecondary: 'Discover my method',
    heroVisualCaption: 'Method diagram — not a product screenshot',
    location: 'Based in Marseille · Open to remote',
    proofLabel: 'A practical approach',
    proofTitle: 'Real needs. Explicit decisions. Verifiable prototypes.',
    proofText: 'My value goes beyond using AI tools: it lies in selecting the right problem, defining the right scope, and evaluating outcomes.',
    projectsEyebrow: '01 / SELECTED PROJECTS', projectsTitle: 'Four projects, four complementary perspectives.',
    projectsText: 'A first client project in pre-production, an open-source AI workflow testing tool, an agent architecture and an industrial business application. Each case study separates what exists from what still needs to be built.',
    seeCase: 'Read case study', source: 'View repository', sourceAria: 'GitHub repository for',
    viewCode: 'View code', viewCodeAria: 'GitHub source code for',
    releaseLabel: 'Release', releaseAria: 'GitHub release notes for',
    realScreenshotBadge: 'REAL SCREENSHOT',
    statusLegend: 'Case study legend',
    statusLabels: { built: 'Implemented', tested: 'Tested', planned: 'Not delivered / to verify' },
    statusHelp: 'Implemented: present in the code, at prototype stage. Tested: verified result, with its date. Not delivered / to verify: missing, partial or not verified in real conditions.',
    statusTitle: 'Actual project status',
    statusSourceLabel: 'Sources: tests run and repository PROJECT_STATE.md, checked on',
    statusSourceInternal: 'Sources: tests run and internal project documentation, checked on',
    usersTitle: 'Who it is for, what they need',
    decisionCategories: { security: 'Security', reliability: 'Reliability', scope: 'Scope', transparency: 'Transparency', user: 'User feedback', business: 'Business rule', data: 'Data integrity' },
    traceLabel: 'Public trace:',
    demosTitle: 'Demos',
    demoStates: { runnable: 'Runnable · verified on 2026-10-24', online: 'Available online', preparing: 'In preparation' },
    demoNotFilmed: 'Not filmed yet',
    demoFilmed: 'Video from 2026-10-24',
    demoRealScreenshot: 'Real screenshot',
    colon: ': ',
    demoObjective: 'Goal', demoShows: 'What it actually shows', demoLimits: 'Limitations',
    demoSteps: 'Demo walkthrough',
    demoVideoLabel: 'Silent demo video',
    demoVideoFallback: 'Your browser cannot play this video:',
    demoDownload: 'download the MP4 file',
    demoOpen: 'View code',
    demoOpenOnline: 'Open',
    projectNote: 'WorkflowBench shows a real screenshot of its local interface; Kin’Saya Studio, JARVIS and MES use concept illustrations.',
    approachEyebrow: '02 / MY METHOD', approachTitle: 'Product thinking before tooling.',
    approachText: 'A process built around clarity, small increments and evidence of working behavior.',
    steps: [
      { number:'01', label:'Discover', detail:'Understand users, needs and constraints.' },
      { number:'02', label:'Scope', detail:'Turn problems into requirements, success criteria and roadmap.' },
      { number:'03', label:'Build', detail:'Prototype and orchestrate AI-assisted development.' },
      { number:'04', label:'Verify', detail:'Test behavior and actual outcomes.' },
      { number:'05', label:'Improve', detail:'Iterate on feedback and known limitations.' },
    ],
    aboutEyebrow: '03 / BACKGROUND', aboutTitle: 'Business reality first. Technology second.',
    aboutP1: 'My background was built in a production laboratory, as assistant manager: running the lab, coordinating a team, preparation and production, close to operational constraints. It taught me to start from real friction, not from a technology looking for a use case.',
    aboutP2: 'I am transitioning into Product Building and training with Uncode School. I apply this method to concrete projects: a first client project (Kin’Saya Studio, an AI-assisted communication studio for a restaurant), an open-source AI workflow testing tool (WorkflowBench), a manufacturing execution system and a personal AI assistant.',
    aboutP3: 'I use Claude Code to lead technical delivery: I scope, prioritize, have it implemented and verify. Product choices and validation remain my responsibility.',
    pathTitle: 'My path in three steps',
    path: [
      { label: 'Laboratory management', detail: 'Assistant manager of a production laboratory: team coordination, preparation, inventory and traceability.' },
      { label: 'Transition to Product Building', detail: 'Uncode School training: business scoping, roadmapping, prototyping and applied AI.' },
      { label: 'Product & AI projects', detail: 'Four projects: Kin’Saya Studio (first client project, in pre-production), WorkflowBench (v0.1.0 open-source tool), MES (a production management prototype tested by two users) and JARVIS, an AI assistant (see Projects).' },
    ],
    skillsTitle: 'Skills',
    skills: ['Business scoping & discovery', 'Roadmapping & prioritization', 'AI prototyping & agents', 'Workflow automation', 'Leading Claude Code', 'Team coordination', 'React / TypeScript (AI-assisted)'],
    transparencyTitle: 'How I approach delivery', transparency: 'I distinguish prototypes from delivered features and document limitations. I do not claim independent mastery of every technology used in my projects.',
    contactEyebrow: '04 / GET IN TOUCH', contactTitle: 'Have a product challenge?',
    contactText: 'I am exploring opportunities in Product Building and AI solutions, with teams that value business understanding and hands-on experimentation.',
    contactEmail: 'Contact me', contactLinkedin: 'My LinkedIn',
    cvDownload: 'Download my résumé (PDF)', cvOtherLanguage: '(French version)',
    newTab: '(opens in a new tab)',
    demoMethod: 'Method: commands actually run on an isolated copy of JARVIS (commit fdcd940), output recorded unedited then replayed in a terminal emulator (xterm.js). Only the animated typing and captions are added.',
    demoMethodLabel: 'Recording',
    demosCta: 'Watch the video demos',
    footer: 'Designed as a product: clear, iterative and verifiable.', backTop: 'Back to top',
    caseEyebrow: 'CASE STUDY', problem: 'The problem', role: 'My role', decisions: 'Product decisions', evidence: 'Stack & architecture', boundaries: 'Limitations & transparency',
    caseClose: 'Close case study',
  },
} as const
