import type { Translation } from '@/types'

export const it: Translation = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Aggiungi',
      edit: 'Modifica',
      editMode: 'Modalità modifica',
      delete: 'Elimina',
      save: 'Salva',
      cancel: 'Annulla',
      close: 'Chiudi',
      show: 'Mostra',
      hide: 'Nascondi',
      done: 'Fatto',
    },
    ui: {
      selectPlaceholder: "Seleziona un'opzione",
      language: 'Lingua',
    },
    toggle: {
      yes: 'Sì',
      no: 'No',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      "L'applicazione non raccoglie alcun dato utente. Tutti i dati sono memorizzati localmente nel tuo browser. Cancellando i dati del browser, eliminerai anche le tue liste.",
    licenseInfo: 'Concesso in licenza sotto AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'Le tue liste',
    },
    actions: {
      addList: 'Aggiungi lista',
      addItem: 'Aggiungi elemento',
      createList: 'Crea lista',
      createNewList: 'Crea nuova lista',
      pin: 'Fissa',
      unpin: 'Rimuovi',
      archive: 'Archivia',
      unarchive: 'Ripristina',
    },
    sections: {
      pinnedLists: 'Liste fissate',
      archivedLists: 'Liste archiviate',
    },
    empty: {
      noLists: 'Nessuna lista',
      noItems: 'Nessun elemento',
    },
    display: {
      itemsNumber: 'Numero di elementi: {count}',
      ratingValue: 'Valutazione: {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Nome',
      nameWithColon: 'Nome:',
      listName: 'Nome della lista',
      listNameWithColon: 'Nome della lista:',
      emoji: 'Icona:',
      rating: 'Valutazione',
      ratingWithColon: 'Valutazione:',
      descriptionWithColon: 'Descrizione (opzionale):',
      descriptionPlaceholder: 'Breve descrizione, fino a 160 caratteri...',
      listType: 'Tipo di lista',
      listTypeWithColon: 'Tipo di lista:',
    },
    listType: {
      rating: 'Lista con valutazioni',
      tier: 'Lista a livelli',
      type: 'Tipo di lista',
    },
    emojiCategories: {
      popular: 'Popolare',
      food: 'Cibo',
      activity: 'Attività',
      objects: 'Oggetti',
      symbols: 'Simboli',
    },
    fileInput: {
      dragAndDrop: 'Trascina i tuoi file qui',
      orClickToUpload: 'o clicca per caricare',
    },
  },

  // Search functionality
  search: {
    label: 'Cerca:',
    placeholder: 'Digita per cercare...',
  },

  // Sort options
  sort: {
    label: 'Ordina per:',
    options: {
      ratingDesc: 'Valutazione ↓',
      ratingAsc: 'Valutazione ↑',
      createdDesc: 'Data aggiunta ↓',
      createdAsc: 'Data aggiunta ↑',
      nameAZ: 'Nome A–Z',
      nameZA: 'Nome Z–A',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Selezione tema',
    lightMode: 'Modalità chiara',
    darkMode: 'Modalità scura',
  },

  // Background selector
  background: {
    selection: 'Selezione dello sfondo',
    'violet-gradient': 'Gradiente violetto',
    'midnight-gradient': 'Gradiente mezzanotte',
    'sunset-gradient': 'Gradiente tramonto',
    'dark-solid': 'Scuro solido',
    'blue-solid': 'Blu solido',
    'lavender-gradient': 'Gradiente lavanda',
  },

  // User messages
  messages: {
    errors: {
      loadFailed: 'Impossibile caricare le liste. I tuoi dati potrebbero non essere accessibili.',
      saveFailed: 'Impossibile salvare le modifiche. Riprova.',
    },
    validation: {
      nameEmpty: 'Il nome non può essere vuoto',
      nameTooLong: 'Il nome non può superare i 200 caratteri',
      ratingInvalid: 'La valutazione deve essere un numero da 0 a 10',
      tierInvalid: 'Tier non valido',
      listNameEmpty: 'Il nome della lista non può essere vuoto',
      listNameTooLong: 'Il nome della lista non può superare i 100 caratteri',
      tierComingSoon: 'La lista a livelli sarà disponibile presto!',
      imageTooLarge: 'La dimensione dell\u2019immagine deve essere inferiore a {maxSize} MB',
      descriptionTooLong: 'La descrizione non può superare i 160 caratteri',
    },
    confirmation: {
      deleteList:
        'Sei sicuro di voler eliminare questa lista? Questa azione non può essere annullata.',
      deleteItem: 'Sei sicuro di voler eliminare questo elemento?',
    },
  },

  // Error UI
  errors: {
    title: 'Errore',
    closeLabel: 'Chiudi errore',
    pageTitle: 'Qualcosa è andato storto',
    pageMessage:
      'L\u2019applicazione ha incontrato un errore imprevisto. Aggiorna la pagina per continuare.',
    refreshButton: 'Aggiorna pagina',
    technicalDetails: 'Dettagli tecnici',
  },

  // Tier list specific
  tierList: {
    moveTo: 'Sposta in',
    customTierNamesLabel: 'Nomi di livelli personalizzati (opzionale):',
    customTierNamesPlaceholder: 'Inserisci il nome...',
    resetCustomTierName: 'Ripristina il nome predefinito',
    untieredSection: 'Senza livello (non assegnato)',
    untieredPlaceholder: 'Trascina gli elementi qui per assegnare il livello in seguito',
    tierLabel: 'Livello (opzionale):',
    assignTierNow: 'Assegna livello immediatamente',
    imageLabel: 'Immagine (opzionale):',
    imageFormats: 'Formati consentiti:',
    imageMaxSize: 'Dim. max: 10 MB.',
    imageResize: 'Le immagini verranno ridimensionate a 150x150 px.',
    imageCompressing: 'Compressione immagine...',
    presentationMode: 'Modalità presentazione',
    exitPresentation: 'Esci',
    downloadScreenshot: 'Scarica screenshot',
  },

  // Accessibility
  a11y: {
    menuLabel: 'Menu',
  },
}
