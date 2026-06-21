import type { Translation } from '@/types'

export const de: Translation = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Hinzufügen',
      edit: 'Bearbeiten',
      editMode: 'Bearbeitungsmodus',
      delete: 'Löschen',
      save: 'Speichern',
      cancel: 'Abbrechen',
      close: 'Schließen',
      show: 'Anzeigen',
      hide: 'Ausblenden',
      done: 'Fertig',
    },
    ui: {
      selectPlaceholder: 'Option auswählen',
      language: 'Sprache',
    },
    toggle: {
      yes: 'Ja',
      no: 'Nein',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      'Die App sammelt keine Benutzerdaten. Alle Daten werden lokal in Ihrem Browser gespeichert. Das Löschen Ihrer Browserdaten löscht auch Ihre Listen.',
    licenseInfo: 'Lizenziert unter AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'Ihre Listen',
    },
    actions: {
      addList: 'Liste hinzufügen',
      addItem: 'Element hinzufügen',
      createList: 'Liste erstellen',
      createNewList: 'Neue Liste erstellen',
      pin: 'Anheften',
      unpin: 'Loslösen',
      archive: 'Archivieren',
      unarchive: 'Wiederherstellen',
    },
    sections: {
      pinnedLists: 'Angeheftete Listen',
      archivedLists: 'Archivierte Listen',
    },
    empty: {
      noLists: 'Keine Listen',
      noItems: 'Keine Elemente',
    },
    display: {
      itemsNumber: 'Anzahl der Elemente: {count}',
      ratingValue: 'Bewertung: {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Name',
      nameWithColon: 'Name:',
      listName: 'Listenname',
      listNameWithColon: 'Listenname:',
      emoji: 'Symbol:',
      rating: 'Bewertung',
      ratingWithColon: 'Bewertung:',
      descriptionWithColon: 'Beschreibung (optional):',
      descriptionPlaceholder: 'Kurze Beschreibung, bis zu 160 Zeichen...',
      listType: 'Listentyp',
      listTypeWithColon: 'Listentyp:',
    },
    listType: {
      rating: 'Bewertungsliste',
      tier: 'Tier-Liste',
      type: 'Listentyp',
    },
    emojiCategories: {
      popular: 'Beliebt',
      food: 'Essen',
      activity: 'Aktivität',
      objects: 'Objekte',
      symbols: 'Symbole',
    },
    fileInput: {
      dragAndDrop: 'Ziehen Sie Ihre Dateien hierher',
      orClickToUpload: 'oder klicken Sie zum Hochladen',
    },
  },

  // Search functionality
  search: {
    label: 'Suchen:',
    placeholder: 'Zum Suchen eingeben...',
  },

  // Sort options
  sort: {
    label: 'Sortieren nach:',
    options: {
      ratingDesc: 'Bewertung ↓',
      ratingAsc: 'Bewertung ↑',
      createdDesc: 'Hinzugefügt ↓',
      createdAsc: 'Hinzugefügt ↑',
      nameAZ: 'Name A–Z',
      nameZA: 'Name Z–A',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Themenauswahl',
    lightMode: 'Heller Modus',
    darkMode: 'Dunkler Modus',
  },

  // Background selector
  background: {
    selection: 'Hintergrundauswahl',
    'violet-gradient': 'Violetter Gradient',
    'midnight-gradient': 'Mitternachts-Gradient',
    'sunset-gradient': 'Sonnenuntergangs-Gradient',
    'dark-solid': 'Dunkel einfarbig',
    'blue-solid': 'Blau einfarbig',
    'lavender-gradient': 'Lavendel-Gradient',
  },

  // User messages
  messages: {
    errors: {
      loadFailed:
        'Die Listen konnten nicht geladen werden. Ihre Daten sind möglicherweise nicht verfügbar.',
      saveFailed: 'Die Änderungen konnten nicht gespeichert werden. Bitte versuchen Sie es erneut.',
    },
    validation: {
      nameEmpty: 'Name darf nicht leer sein',
      nameTooLong: 'Name darf nicht länger als 200 Zeichen sein',
      ratingInvalid: 'Bewertung muss eine Zahl von 0 bis 10 sein',
      tierInvalid: 'Ungültiger Tier',
      listNameEmpty: 'Listenname darf nicht leer sein',
      listNameTooLong: 'Listenname darf nicht länger als 100 Zeichen sein',
      tierComingSoon: 'Tier-Liste wird bald verfügbar sein!',
      imageTooLarge: 'Die Bildgröße muss kleiner als {maxSize} MB sein',
      descriptionTooLong: 'Die Beschreibung darf nicht länger als 160 Zeichen sein',
    },
    confirmation: {
      deleteList:
        'Sind Sie sicher, dass Sie diese Liste löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.',
      deleteItem: 'Sind Sie sicher, dass Sie dieses Element löschen möchten?',
    },
  },

  // Error UI
  errors: {
    title: 'Fehler',
    closeLabel: 'Fehler schließen',
    pageTitle: 'Etwas ist schiefgelaufen',
    pageMessage:
      'Die Anwendung ist auf einen unerwarteten Fehler gestoßen. Bitte aktualisieren Sie die Seite.',
    refreshButton: 'Seite neu laden',
    technicalDetails: 'Technische Details',
  },

  // Tier list specific
  tierList: {
    moveTo: 'Verschieben nach',
    customTierNamesLabel: 'Benutzerdefinierte Tier-Namen (optional):',
    customTierNamesPlaceholder: 'Eigenen Namen eingeben...',
    resetCustomTierName: 'Standardname wiederherstellen',
    untieredSection: 'Kein Tier (nicht zugewiesen)',
    untieredPlaceholder: 'Elemente hierher ziehen, um den Tier später zuzuweisen',
    tierLabel: 'Tier (optional):',
    assignTierNow: 'Tier sofort zuweisen',
    imageLabel: 'Bild (optional):',
    imageFormats: 'Erlaubte Formate:',
    imageMaxSize: 'Max. Größe: 10 MB.',
    imageResize: 'Bilder werden auf 150x150 Pixel skaliert.',
    imageCompressing: 'Bild wird komprimiert...',
    presentationMode: 'Präsentationsmodus',
    exitPresentation: 'Beenden',
    downloadScreenshot: 'Screenshot herunterladen',
  },

  // Accessibility
  a11y: {
    menuLabel: 'Menü',
  },
}
