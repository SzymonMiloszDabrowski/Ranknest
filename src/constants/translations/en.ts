import type { Translation } from '@/types'

export const en: Translation = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Add',
      edit: 'Edit',
      editMode: 'Edit mode',
      delete: 'Delete',
      save: 'Save',
      cancel: 'Cancel',
      close: 'Close',
      show: 'Show',
      hide: 'Hide',
      done: 'Done',
    },
    ui: {
      selectPlaceholder: 'Select an option',
      language: 'Language',
    },
    toggle: {
      yes: 'Yes',
      no: 'No',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      'The app does not collect any user data. All data is stored locally in your browser. Clearing your browser data will also delete your lists.',
    licenseInfo: 'Licensed under AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'Your lists',
    },
    actions: {
      addList: 'Add list',
      addItem: 'Add item',
      createList: 'Create list',
      createNewList: 'Create new list',
      pin: 'Pin',
      unpin: 'Unpin',
      archive: 'Archive',
      unarchive: 'Unarchive',
    },
    sections: {
      pinnedLists: 'Pinned lists',
      archivedLists: 'Archived lists',
    },
    empty: {
      noLists: 'No lists',
      noItems: 'No items',
    },
    display: {
      itemsNumber: 'Number of items: {count}',
      ratingValue: 'Rating: {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Name',
      nameWithColon: 'Name:',
      listName: 'List name',
      listNameWithColon: 'List name:',
      emoji: 'Icon:',
      rating: 'Rating',
      ratingWithColon: 'Rating:',
      descriptionWithColon: 'Description (optional):',
      descriptionPlaceholder: 'Short description, up to 160 characters...',
      listType: 'List type',
      listTypeWithColon: 'List type:',
    },
    listType: {
      rating: 'Rating list',
      tier: 'Tier list',
      type: 'List type',
    },
    emojiCategories: {
      popular: 'Popular',
      food: 'Food',
      activity: 'Activity',
      objects: 'Objects',
      symbols: 'Symbols',
    },
    fileInput: {
      dragAndDrop: 'Drag & drop your files here',
      orClickToUpload: 'or click to upload',
    },
  },

  // Search functionality
  search: {
    label: 'Search:',
    placeholder: 'Type to search...',
  },

  // Sort options
  sort: {
    label: 'Sort by:',
    options: {
      ratingDesc: 'Rating ↓',
      ratingAsc: 'Rating ↑',
      createdDesc: 'Date added ↓',
      createdAsc: 'Date added ↑',
      nameAZ: 'Name A–Z',
      nameZA: 'Name Z–A',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Theme selection',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
  },

  // Background selector
  background: {
    selection: 'Background selection',
    'violet-gradient': 'Violet gradient',
    'midnight-gradient': 'Midnight gradient',
    'sunset-gradient': 'Sunset gradient',
    'dark-solid': 'Dark solid',
    'blue-solid': 'Blue solid',
    'lavender-gradient': 'Lavender gradient',
  },

  // User messages
  messages: {
    errors: {
      loadFailed: 'Failed to load your lists. Your data might not be accessible.',
      saveFailed: 'Failed to save your changes. Please try again.',
    },
    validation: {
      nameEmpty: 'Name cannot be empty',
      nameTooLong: 'Name cannot be longer than 200 characters',
      ratingInvalid: 'Rating must be a number from 0 to 10',
      tierInvalid: 'Invalid tier',
      listNameEmpty: 'List name cannot be empty',
      listNameTooLong: 'List name cannot be longer than 100 characters',
      tierComingSoon: 'Tier list will be available soon!',
      imageTooLarge: 'Image size must be less than {maxSize} MB',
      descriptionTooLong: 'Description cannot be longer than 160 characters',
    },
    confirmation: {
      deleteList: 'Are you sure you want to delete this list? This action cannot be undone.',
      deleteItem: 'Are you sure you want to delete this item?',
    },
  },

  // Error UI
  errors: {
    title: 'Error',
    closeLabel: 'Close error',
    pageTitle: 'Something went wrong',
    pageMessage:
      'The application encountered an unexpected error. Please refresh the page to continue.',
    refreshButton: 'Refresh Page',
    technicalDetails: 'Technical details',
  },

  // Tier list specific
  tierList: {
    moveTo: 'Move to',
    customTierNamesLabel: 'Custom tier names (optional):',
    customTierNamesPlaceholder: 'Enter tier name...',
    resetCustomTierName: 'Reset to default',
    untieredSection: 'No tier (unassigned)',
    untieredPlaceholder: 'Drag items here to assign their tier later',
    tierLabel: 'Tier (optional):',
    assignTierNow: 'Assign tier immediately',
    imageLabel: 'Image (optional):',
    imageFormats: 'Allowed formats:',
    imageMaxSize: 'Max size: 10 MB.',
    imageResize: 'Images will be resized to 150x150 px.',
    imageCompressing: 'Compressing image...',
    presentationMode: 'Presentation mode',
    exitPresentation: 'Exit',
    downloadScreenshot: 'Download screenshot',
  },

  // Accessibility
  a11y: {
    menuLabel: 'Menu',
  },
}
