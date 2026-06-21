import type { Translation } from '@/types'

export const fr: Translation = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Ajouter',
      edit: 'Modifier',
      editMode: 'Mode édition',
      delete: 'Supprimer',
      save: 'Enregistrer',
      cancel: 'Annuler',
      close: 'Fermer',
      show: 'Afficher',
      hide: 'Masquer',
      done: 'Terminé',
    },
    ui: {
      selectPlaceholder: 'Sélectionnez une option',
      language: 'Langue',
    },
    toggle: {
      yes: 'Oui',
      no: 'Non',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      "L'application ne collecte aucune donnée utilisateur. Toutes les données sont stockées localement dans votre navigateur. La suppression des données du navigateur supprimera également vos listes.",
    licenseInfo: 'Sous licence AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'Vos listes',
    },
    actions: {
      addList: 'Ajouter une liste',
      addItem: 'Ajouter un élément',
      createList: 'Créer une liste',
      createNewList: 'Créer une nouvelle liste',
      pin: 'Épingler',
      unpin: 'Désépingler',
      archive: 'Archiver',
      unarchive: 'Désarchiver',
    },
    sections: {
      pinnedLists: 'Listes épinglées',
      archivedLists: 'Listes archivées',
    },
    empty: {
      noLists: 'Aucune liste',
      noItems: 'Aucun élément',
    },
    display: {
      itemsNumber: "Nombre d'éléments : {count}",
      ratingValue: 'Note : {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Nom',
      nameWithColon: 'Nom :',
      listName: 'Nom de la liste',
      listNameWithColon: 'Nom de la liste :',
      emoji: 'Icône :',
      rating: 'Note',
      ratingWithColon: 'Note :',
      descriptionWithColon: 'Description (facultative) :',
      descriptionPlaceholder: "Courte description, jusqu'à 160 caractères...",
      listType: 'Type de liste',
      listTypeWithColon: 'Type de liste :',
    },
    listType: {
      rating: 'Liste avec notes',
      tier: 'Liste de niveaux',
      type: 'Type de liste',
    },
    emojiCategories: {
      popular: 'Populaire',
      food: 'Nourriture',
      activity: 'Activité',
      objects: 'Objets',
      symbols: 'Symboles',
    },
    fileInput: {
      dragAndDrop: 'Glissez-déposez vos fichiers ici',
      orClickToUpload: 'ou cliquez pour télécharger',
    },
  },

  // Search functionality
  search: {
    label: 'Rechercher :',
    placeholder: 'Tapez pour rechercher...',
  },

  // Sort options
  sort: {
    label: 'Trier par :',
    options: {
      ratingDesc: 'Note ↓',
      ratingAsc: 'Note ↑',
      createdDesc: 'Date ajoutée ↓',
      createdAsc: 'Date ajoutée ↑',
      nameAZ: 'Nom A–Z',
      nameZA: 'Nom Z–A',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Sélection du thème',
    lightMode: 'Mode clair',
    darkMode: 'Mode sombre',
  },

  // Background selector
  background: {
    selection: "Sélection de l'arrière-plan",
    'violet-gradient': 'Dégradé violet',
    'midnight-gradient': 'Dégradé minuit',
    'sunset-gradient': 'Dégradé coucher de soleil',
    'dark-solid': 'Sombre uni',
    'blue-solid': 'Bleu uni',
    'lavender-gradient': 'Dégradé lavande',
  },

  // User messages
  messages: {
    errors: {
      loadFailed: 'Impossible de charger vos listes. Vos données pourraient être inaccessibles.',
      saveFailed: 'Impossible de sauvegarder vos modifications. Veuillez réessayer.',
    },
    validation: {
      nameEmpty: 'Le nom ne peut pas être vide',
      nameTooLong: 'Le nom ne peut pas dépasser 200 caractères',
      ratingInvalid: 'La note doit être un nombre de 0 à 10',
      tierInvalid: 'Tier invalide',
      listNameEmpty: 'Le nom de la liste ne peut pas être vide',
      listNameTooLong: 'Le nom de la liste ne peut pas dépasser 100 caractères',
      tierComingSoon: 'La liste de niveaux sera bientôt disponible !',
      imageTooLarge: 'La taille de l’image doit être inférieure à {maxSize} Mo',
      descriptionTooLong: 'La description ne peut pas dépasser 160 caractères',
    },
    confirmation: {
      deleteList:
        'Êtes-vous sûr de vouloir supprimer cette liste ? Cette action ne peut pas être annulée.',
      deleteItem: 'Êtes-vous sûr de vouloir supprimer cet élément ?',
    },
  },
  // Error UI
  errors: {
    title: 'Erreur',
    closeLabel: 'Fermer l’erreur',
    pageTitle: 'Quelque chose s’est mal passé',
    pageMessage:
      'L’application a rencontré une erreur inattendue. Veuillez actualiser la page pour continuer.',
    refreshButton: 'Actualiser la page',
    technicalDetails: 'Détails techniques',
  },
  // Tier list specific
  tierList: {
    moveTo: 'Déplacer vers',
    customTierNamesLabel: 'Noms de niveaux personnalisés (optionnel) :',
    customTierNamesPlaceholder: 'Saisir un nom...',
    resetCustomTierName: 'Rétablir le nom par défaut',
    untieredSection: 'Sans niveau (non assigné)',
    untieredPlaceholder: 'Faites glisser des éléments ici pour leur attribuer un niveau plus tard',
    tierLabel: 'Niveau (optionnel) :',
    assignTierNow: 'Attribuer le niveau immédiatement',
    imageLabel: 'Image (optionnel) :',
    imageFormats: 'Formats autorisés :',
    imageMaxSize: 'Taille max : 10 Mo.',
    imageResize: 'Les images seront redimensionnées à 150x150 px.',
    imageCompressing: 'Compression en cours...',
    presentationMode: 'Mode présentation',
    exitPresentation: 'Quitter',
    downloadScreenshot: 'Télécharger la capture',
  },
  // Accessibility
  a11y: {
    menuLabel: 'Menu',
  },
}
