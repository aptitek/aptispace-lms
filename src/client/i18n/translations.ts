export type Locale = 'fr' | 'en'

export const en = {
  common: {
    loading: 'Loading...',
    shimmering: 'Shimmering...',
    explore: 'Explore',
    close: 'Close',
    back: 'Back',
    save: 'Save',
    cancel: 'Cancel',
    search: 'Search',
    all: 'All',
    admin: 'Admin',
    student: 'Student',
    instructor: 'Instructor',
    legacy: 'Legacy'
  },
  theme: {
    light: 'Light mode',
    dark: 'Dark mode'
  },
  auth: {
    signInTitle: 'AptiSpace',
    signInSubtitle: 'Sign in with your GitHub account to continue.',
    signInWithGithub: 'Sign in with GitHub',
    authenticating: 'Signing in...',
    signOut: 'Sign out',
    adminNotice: 'GitHub user @aptitek receives Admin role by default.',
    loginFailed: 'Login failed. Please check your credentials.'
  },
  navbar: {
    activities: 'Activities Hub',
    catalog: 'Catalogs & Modules',
    planning: 'Planning & Séances',
    students: 'Students & Cohorts'
  },
  activities: {
    heroBadge: 'M3 Motion • Container Transform • Shared Axis',
    heroTitlePrefix: 'Central',
    heroTitleHighlight: 'Activities Hub',
    heroDescription: 'Explore atoms (theory), labs (hands-on workshops), and evaluations unified in one pedagogical catalog with physics-based spring animations.',
    searchPlaceholder: 'Filter by title, module, tag or keyword...',
    searchLabel: 'Search learning activities',
    allCount: 'All Activities',
    atomsCount: 'Atoms',
    labsCount: 'Labs',
    evaluationsCount: 'Evaluations',
    emptyTitle: 'No activities found',
    emptyDescription: 'No learning activities match your current search query or filter. Try clearing your filters.',
    simulateReload: 'Simulate Skeleton Reload',
    openSourceFile: 'Open Source File',
    attachToSeance: 'Attach to Séance',
    tabs: {
      content: 'Content (MD/QMD)',
      rubric: 'Grading Rubric',
      planning: 'Séances',
      submissions: 'Submissions'
    }
  },
  catalogs: {
    titlePrefix: 'Course',
    titleHighlight: 'Catalogs & Modules',
    viewModules: 'View Modules'
  },
  planning: {
    titlePrefix: 'Calendar',
    titleHighlight: 'Planning & Séances',
    seance: 'Séance',
    attachedActivities: 'Attached activities'
  },
  students: {
    titlePrefix: 'Academic',
    titleHighlight: 'Students & Cohorts',
    cohort: 'Cohort'
  },
  footer: {
    madeBy: 'Made by',
    copyright: '• Copyright 2026'
  }
}

export type TranslationSchema = typeof en

export const fr: TranslationSchema = {
  common: {
    loading: 'Chargement...',
    shimmering: 'Scintillement...',
    explore: 'Explorer',
    close: 'Fermer',
    back: 'Retour',
    save: 'Enregistrer',
    cancel: 'Annuler',
    search: 'Rechercher',
    all: 'Tous',
    admin: 'Admin',
    student: 'Étudiant',
    instructor: 'Formateur',
    legacy: 'Hérité'
  },
  theme: {
    light: 'Mode clair',
    dark: 'Mode sombre'
  },
  auth: {
    signInTitle: 'AptiSpace',
    signInSubtitle: 'Connectez-vous avec votre compte GitHub pour continuer.',
    signInWithGithub: 'Se connecter avec GitHub',
    authenticating: 'Connexion en cours...',
    signOut: 'Déconnexion',
    adminNotice: "L'utilisateur GitHub @aptitek reçoit le rôle Admin par défaut.",
    loginFailed: 'Échec de la connexion. Veuillez vérifier vos identifiants.'
  },
  navbar: {
    activities: 'Hub Activités',
    catalog: 'Catalogues & Modules',
    planning: 'Planning & Séances',
    students: 'Étudiants & Promotions'
  },
  activities: {
    heroBadge: 'M3 Mouvement • Transformation de Conteneur • Axe Partagé',
    heroTitlePrefix: 'Hub Central des',
    heroTitleHighlight: 'Activités',
    heroDescription: 'Explorez les atomes (théorie), labs (ateliers pratiques) et évaluations unifiés au sein d’un même catalogue pédagogique avec animations physiques à ressort.',
    searchPlaceholder: 'Filtrer par titre, module, tag ou mot-clé...',
    searchLabel: 'Rechercher une activité pédagogique',
    allCount: 'Toutes les activités',
    atomsCount: 'Atomes',
    labsCount: 'Labs',
    evaluationsCount: 'Évaluations',
    emptyTitle: 'Aucune activité trouvée',
    emptyDescription: 'Aucune activité ne correspond à vos critères de recherche. Essayez de réinitialiser vos filtres.',
    simulateReload: 'Simuler le chargement squelette',
    openSourceFile: 'Ouvrir le fichier source',
    attachToSeance: 'Attacher à une séance',
    tabs: {
      content: 'Contenu (MD/QMD)',
      rubric: 'Grille de notation',
      planning: 'Séances',
      submissions: 'Rendus'
    }
  },
  catalogs: {
    titlePrefix: 'Catalogues de',
    titleHighlight: 'Cours & Modules',
    viewModules: 'Voir les modules'
  },
  planning: {
    titlePrefix: 'Planning &',
    titleHighlight: 'Séances de Cours',
    seance: 'Séance',
    attachedActivities: 'Activités rattachées'
  },
  students: {
    titlePrefix: 'Annuaire des',
    titleHighlight: 'Étudiants & Promotions',
    cohort: 'Promotion'
  },
  footer: {
    madeBy: 'Réalisé par',
    copyright: '• Copyright 2026'
  }
}
