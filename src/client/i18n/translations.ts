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
    legacy: 'Legacy',
    alpha: 'ALPHA'
  },
  theme: {
    light: 'Light mode',
    dark: 'Dark mode',
    switchToEnglish: 'Switch to English',
    switchToFrench: 'Passer en Français',
    languageAria: 'Change language, current is English'
  },
  auth: {
    signInTitle: 'AptiSpace',
    signInSubtitle: 'Sign in with your GitHub account to continue.',
    signInWithGithub: 'Sign in with GitHub',
    authenticating: 'Signing in...',
    signOut: 'Sign out',
    adminNotice: 'GitHub user @aptitek receives Admin role by default.',
    loginFailed: 'Login failed. Please check your credentials.',
    devQuickLoginTitle: 'Instant Persona Access',
    devQuickLoginSubtitle: 'Pre-seeded roles with isolated permissions and realistic student data',
    loginAsAdmin: 'Log in as Admin (Aptitek)',
    loginAsStudent: 'Log in as Student (Elena Rostova)',
    adminRoleBadge: 'ADMIN',
    studentRoleBadge: 'STUDENT',
    devBadge: 'DEV MODE',
    orDivider: 'OR INSTANT PERSONAS'
  },
  onboarding: {
    cadetPassport: 'CADET PASSPORT',
    firstName: 'First Name',
    firstNamePlaceholder: 'First name',
    familyName: 'Family Name',
    familyNamePlaceholder: 'FAMILY NAME',
    affiliationCohorts: 'Affiliation & Cohorts',
    emailSuffix: 'Email',
    clickToEdit: 'Click to edit',
    usernamePlaceholder: 'username',
    emptySchoolPrompt: 'Select school(s) above to configure institutional email(s)',
    passportComplete: 'Passport Complete',
    fillAllFields: 'Fill all fields',
    nextStepAria: 'Next Step',
    completeButtonTitle: 'Complete Onboarding & Enter AptiSpace',
    ready: 'Ready',
    next: 'Next'
  },
  schools: {
    manageTitle: 'Manage Schools & Cohorts',
    manageDescription: 'You can affiliate with multiple schools and join multiple cohorts.',
    enrolled: 'Enrolled',
    join: 'Join',
    selectCohortsFor: 'Select Cohort(s) for {school}:',
    apply: 'Apply Affiliations',
    editTooltip: 'Click to edit cohorts or schools',
    noCohortSelected: 'No cohort selected',
    removeSchool: 'Remove {name}',
    selectSchoolsAndCohorts: 'Select Schools & Cohorts',
    selectSchoolFirst: 'Select School > Cohort(s)',
    addSchool: 'Add School'
  },
  avatar: {
    updatePhoto: 'Update Cadet Photo',
    tabUpload: 'Upload',
    tabUrl: 'Image URL',
    tabClipboard: 'Clipboard',
    dropzoneTitle: 'Click to browse or drop an image',
    dropzoneSubtitle: 'Select or drop an image file',
    uploading: 'Uploading image...',
    urlPlaceholder: 'https://example.com/avatar.jpg',
    applyUrl: 'Apply Image URL',
    clipboardInstructions: 'Copy any image (from web, screenshot, or Figma) and click below or press Ctrl+V.',
    pasteButton: 'Paste from Clipboard',
    errorInvalidImage: 'Please select a valid image file.',
    errorNoImageClipboard: 'No image or image URL found in clipboard.',
    errorClipboardAccess: 'Could not access clipboard. Please paste an image URL or use file upload.',
    tooltip: 'Click to change profile picture',
    alt: 'Cadet Avatar'
  },
  editable: {
    clickToEdit: 'Click to edit {field}',
    defaultField: 'field',
    placeholder: 'Click to edit...',
    saveTooltip: 'Save changes (Enter)',
    cancelTooltip: 'Cancel (Esc)'
  },
  card: {
    flipTooltip: 'Flip Card (Recto / Verso)',
    flipAria: 'Flip Card',
    placeholderTitle: 'Playing Card Face (Recto)',
    placeholderDesc: 'Solid 3D card stock with standard 5:7 playing card ratio, holographic sheen, and unified layer rotation.'
  },
  footer: {
    madeBy: 'Made by',
    copyright: '• Copyright 2026'
  },
  bridge: {
    synced: 'All changes synced',
    saving: 'Saving changes...',
    savedLocally: 'Saved locally',
    offline: 'Offline mode (changes stored locally)',
    error: 'Sync error (will retry)',
    quotaSaved: '{count} requests saved by edge bridge',
    flushNow: 'Sync now'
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
    legacy: 'Hérité',
    alpha: 'ALPHA'
  },
  theme: {
    light: 'Mode clair',
    dark: 'Mode sombre',
    switchToEnglish: 'Switch to English',
    switchToFrench: 'Passer en Français',
    languageAria: 'Changer de langue, langue actuelle : Français'
  },
  auth: {
    signInTitle: 'AptiSpace',
    signInSubtitle: 'Connectez-vous avec votre compte GitHub pour continuer.',
    signInWithGithub: 'Se connecter avec GitHub',
    authenticating: 'Connexion en cours...',
    signOut: 'Déconnexion',
    adminNotice: "L'utilisateur GitHub @aptitek reçoit le rôle Admin par défaut.",
    loginFailed: 'Échec de la connexion. Veuillez vérifier vos identifiants.',
    devQuickLoginTitle: 'Accès Rapide Personas',
    devQuickLoginSubtitle: 'Rôles pré-configurés avec permissions dédiées et données étudiantes réalistes',
    loginAsAdmin: 'Connexion Admin (Aptitek)',
    loginAsStudent: 'Connexion Étudiante (Elena Rostova)',
    adminRoleBadge: 'ADMIN',
    studentRoleBadge: 'ÉTUDIANTE',
    devBadge: 'MODE DEV',
    orDivider: 'OU PERSONAS IMMÉDIATS'
  },
  onboarding: {
    cadetPassport: 'PASSEPORT CADET',
    firstName: 'Prénom',
    firstNamePlaceholder: 'Prénom',
    familyName: 'Nom de famille',
    familyNamePlaceholder: 'NOM DE FAMILLE',
    affiliationCohorts: 'Affiliation & Promotions',
    emailSuffix: 'Email',
    clickToEdit: 'Cliquer pour modifier',
    usernamePlaceholder: 'identifiant',
    emptySchoolPrompt: 'Sélectionnez un ou plusieurs établissements pour configurer votre email institutionnel',
    passportComplete: 'Passeport complet',
    fillAllFields: 'Remplir tous les champs',
    nextStepAria: 'Étape suivante',
    completeButtonTitle: 'Finaliser l’intégration et entrer dans AptiSpace',
    ready: 'Prêt',
    next: 'Suivant'
  },
  schools: {
    manageTitle: 'Gérer les établissements & promotions',
    manageDescription: 'Vous pouvez être affilié à plusieurs écoles et rejoindre plusieurs promotions.',
    enrolled: 'Inscrit',
    join: 'Rejoindre',
    selectCohortsFor: 'Sélectionnez la/les promotion(s) pour {school} :',
    apply: 'Appliquer les affiliations',
    editTooltip: 'Cliquer pour modifier les écoles ou promotions',
    noCohortSelected: 'Aucune promotion sélectionnée',
    removeSchool: 'Retirer {name}',
    selectSchoolsAndCohorts: 'Sélectionner écoles et promotions',
    selectSchoolFirst: 'Choisir École > Promotion(s)',
    addSchool: 'Ajouter une école'
  },
  avatar: {
    updatePhoto: 'Modifier la photo de profil',
    tabUpload: 'Téléverser',
    tabUrl: 'URL de l’image',
    tabClipboard: 'Presse-papiers',
    dropzoneTitle: 'Cliquer pour parcourir ou déposer une image',
    dropzoneSubtitle: 'Sélectionnez ou déposez un fichier image',
    uploading: 'Téléversement de l’image...',
    urlPlaceholder: 'https://example.com/avatar.jpg',
    applyUrl: 'Appliquer l’URL',
    clipboardInstructions: 'Copiez une image (du web, capture ou Figma) puis cliquez ci-dessous ou faites Ctrl+V.',
    pasteButton: 'Coller depuis le presse-papiers',
    errorInvalidImage: 'Veuillez sélectionner un fichier image valide.',
    errorNoImageClipboard: 'Aucune image ou URL d’image trouvée dans le presse-papiers.',
    errorClipboardAccess: 'Impossible d’accéder au presse-papiers. Veuillez coller une URL ou téléverser un fichier.',
    tooltip: 'Cliquer pour modifier la photo de profil',
    alt: 'Avatar Cadet'
  },
  editable: {
    clickToEdit: 'Cliquer pour modifier {field}',
    defaultField: 'champ',
    placeholder: 'Cliquer pour modifier...',
    saveTooltip: 'Enregistrer (Entrée)',
    cancelTooltip: 'Annuler (Échap)'
  },
  card: {
    flipTooltip: 'Retourner la carte (Recto / Verso)',
    flipAria: 'Retourner la carte',
    placeholderTitle: 'Face de la carte (Recto)',
    placeholderDesc: 'Support de carte 3D physique au format standard 5:7, reflets holographiques et rotation unifiée.'
  },
  footer: {
    madeBy: 'Réalisé par',
    copyright: '• Copyright 2026'
  },
  bridge: {
    synced: 'Toutes les modifications sont synchronisées',
    saving: 'Enregistrement en cours...',
    savedLocally: 'Enregistré localement',
    offline: 'Mode hors ligne (modifications conservées localement)',
    error: 'Erreur de synchronisation (nouvel essai prévu)',
    quotaSaved: '{count} requêtes économisées par le pont edge',
    flushNow: 'Synchroniser maintenant'
  }
}
