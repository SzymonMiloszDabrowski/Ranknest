export const pl = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Dodaj',
      edit: 'Edytuj',
      editMode: 'Tryb edycji',
      delete: 'Usuń',
      save: 'Zapisz',
      cancel: 'Anuluj',
      close: 'Zamknij',
      show: 'Pokaż',
      hide: 'Ukryj',
      done: 'Gotowe',
    },
    ui: {
      selectPlaceholder: 'Wybierz opcję',
      language: 'Język',
    },
    toggle: {
      yes: 'Tak',
      no: 'Nie',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      'Aplikacja nie zbiera żadnych danych użytkownika. Wszystkie dane są przechowywane lokalnie w Twojej przeglądarce. Usuwając dane przeglądarki, usuniesz również swoje listy.',
    licenseInfo: 'Licencja AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'Twoje listy',
    },
    actions: {
      addList: 'Dodaj listę',
      addItem: 'Dodaj element',
      createList: 'Utwórz listę',
      createNewList: 'Utwórz nową listę',
      pin: 'Przypnij',
      unpin: 'Odpnij',
      archive: 'Archiwizuj',
      unarchive: 'Przywróć',
    },
    sections: {
      pinnedLists: 'Przypięte listy',
      archivedLists: 'Zarchiwizowane listy',
    },
    empty: {
      noLists: 'Brak list',
      noItems: 'Brak elementów',
    },
    display: {
      itemsNumber: 'Liczba elementów: {count}',
      ratingValue: 'Ocena: {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Nazwa',
      nameWithColon: 'Nazwa:',
      listName: 'Nazwa listy',
      listNameWithColon: 'Nazwa listy:',
      emoji: 'Ikona:',
      rating: 'Ocena',
      ratingWithColon: 'Ocena:',
      descriptionWithColon: 'Opis (opcjonalnie):',
      descriptionPlaceholder: 'Krótki opis do 160 znaków...',
      listType: 'Rodzaj listy',
      listTypeWithColon: 'Rodzaj listy:',
    },
    listType: {
      rating: 'Lista z ocenami',
      tier: 'Tier list',
      type: 'Rodzaj listy',
    },
    emojiCategories: {
      popular: 'Popularne',
      food: 'Jedzenie',
      activity: 'Aktywności',
      objects: 'Obiekty',
      symbols: 'Symbole',
    },
    fileInput: {
      dragAndDrop: 'Przeciągnij i upuść pliki tutaj',
      orClickToUpload: 'lub kliknij aby wybrać',
    },
  },

  // Search functionality
  search: {
    label: 'Szukaj:',
    placeholder: 'Wpisz, aby wyszukać...',
  },

  // Sort options
  sort: {
    label: 'Sortowanie:',
    options: {
      ratingDesc: 'Rating ↓',
      ratingAsc: 'Rating ↑',
      createdDesc: 'Data dodania ↓',
      createdAsc: 'Data dodania ↑',
      nameAZ: 'Nazwa A–Z',
      nameZA: 'Nazwa Z–A',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Wybór motywu',
    lightMode: 'Tryb jasny',
    darkMode: 'Tryb ciemny',
  },

  // Background selector
  background: {
    selection: 'Wybór tła',
    'violet-gradient': 'Fioletowy gradient',
    'midnight-gradient': 'Gradient nocnego nieba',
    'sunset-gradient': 'Zachód słońca',
    'dark-solid': 'Ciemny jednolity',
    'blue-solid': 'Niebieski jednolity',
    'lavender-gradient': 'Lawendowy gradient',
  },

  // User messages
  messages: {
    errors: {
      loadFailed: 'Nie udało się wczytać list. Twoje dane mogą być niedostępne.',
      saveFailed: 'Nie udało się zapisać zmian. Spróbuj ponownie.',
    },
    validation: {
      nameEmpty: 'Nazwa nie może być pusta',
      nameTooLong: 'Nazwa nie może być dłuższa niż 200 znaków',
      ratingInvalid: 'Ocena musi być liczbą od 0 do 10',
      tierInvalid: 'Nieprawidłowy tier',
      listNameEmpty: 'Nazwa listy nie może być pusta',
      listNameTooLong: 'Nazwa listy nie może być dłuższa niż 100 znaków',
      tierComingSoon: 'Tier list będzie dostępna wkrótce!',
      imageTooLarge: 'Rozmiar obrazu musi być mniejszy niż {maxSize} MB',
      descriptionTooLong: 'Opis nie może być dłuższy niż 160 znaków',
    },
    confirmation: {
      deleteList: 'Czy na pewno chcesz usunąć tę listę? Tej operacji nie można cofnąć.',
      deleteItem: 'Czy na pewno chcesz usunąć ten element?',
    },
  },

  // Error UI
  errors: {
    title: 'Błąd',
    closeLabel: 'Zamknij błąd',
    pageTitle: 'Coś poszło nie tak',
    pageMessage: 'Aplikacja napotkała nieoczekiwany błąd. Odśwież stronę, aby kontynuować.',
    refreshButton: 'Odśwież stronę',
    technicalDetails: 'Szczegóły techniczne',
  },

  // Tier list specific
  tierList: {
    moveTo: 'Przenieś do',
    customTierNamesLabel: 'Niestandardowe nazwy tierów (opcjonalne):',
    customTierNamesPlaceholder: 'Wpisz swoją nazwę...',
    resetCustomTierName: 'Przywróć domyślną nazwę',
    untieredSection: 'Bez tieru (nieprzypisane)',
    untieredPlaceholder: 'Przeciągnij tu elementy, którym chcesz przypisać tier później',
    tierLabel: 'Tier (opcjonalny):',
    assignTierNow: 'Przydziel tier od razu',
    imageLabel: 'Obraz (opcjonalnie):',
    imageFormats: 'Dozwolone formaty:',
    imageMaxSize: 'Maks. rozmiar: 10 MB.',
    imageResize: 'Obrazy zostaną przeskalowane do 150x150 px.',
    imageCompressing: 'Kompresowanie obrazu...',
    presentationMode: 'Tryb prezentacji',
    exitPresentation: 'Wyjdź',
    downloadScreenshot: 'Pobierz screenshot',
  },

  // Accessibility
  a11y: {
    menuLabel: 'Menu',
  },
}
