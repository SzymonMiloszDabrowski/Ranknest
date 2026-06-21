import type { Translation } from '@/types'

export const es: Translation = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Añadir',
      edit: 'Editar',
      editMode: 'Modo de edición',
      delete: 'Eliminar',
      save: 'Guardar',
      cancel: 'Cancelar',
      close: 'Cerrar',
      show: 'Mostrar',
      hide: 'Ocultar',
      done: 'Hecho',
    },
    ui: {
      selectPlaceholder: 'Seleccione una opción',
      language: 'Idioma',
    },
    toggle: {
      yes: 'Sí',
      no: 'No',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      'La aplicación no recopila ningún dato de usuario. Todos los datos se almacenan localmente en tu navegador. Al borrar los datos del navegador, también eliminarás tus listas.',
    licenseInfo: 'Licenciado bajo AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'Tus listas',
    },
    actions: {
      addList: 'Añadir lista',
      addItem: 'Añadir elemento',
      createList: 'Crear lista',
      createNewList: 'Crear nueva lista',
      pin: 'Fijar',
      unpin: 'Desfijar',
      archive: 'Archivar',
      unarchive: 'Desarchivar',
    },
    sections: {
      pinnedLists: 'Listas fijadas',
      archivedLists: 'Listas archivadas',
    },
    empty: {
      noLists: 'Sin listas',
      noItems: 'Sin elementos',
    },
    display: {
      itemsNumber: 'Número de elementos: {count}',
      ratingValue: 'Puntuación: {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Nombre',
      nameWithColon: 'Nombre:',
      listName: 'Nombre de la lista',
      listNameWithColon: 'Nombre de la lista:',
      emoji: 'Icono:',
      rating: 'Puntuación',
      ratingWithColon: 'Puntuación:',
      descriptionWithColon: 'Descripción (opcional):',
      descriptionPlaceholder: 'Descripción corta, hasta 160 caracteres...',
      listType: 'Tipo de lista',
      listTypeWithColon: 'Tipo de lista:',
    },
    listType: {
      rating: 'Lista con puntuaciones',
      tier: 'Lista de niveles',
      type: 'Tipo de lista',
    },
    emojiCategories: {
      popular: 'Popular',
      food: 'Comida',
      activity: 'Actividad',
      objects: 'Objetos',
      symbols: 'Símbolos',
    },
    fileInput: {
      dragAndDrop: 'Arrastra y suelta tus archivos aquí',
      orClickToUpload: 'o haz clic para subir',
    },
  },

  // Search functionality
  search: {
    label: 'Buscar:',
    placeholder: 'Escribe para buscar...',
  },

  // Sort options
  sort: {
    label: 'Ordenar por:',
    options: {
      ratingDesc: 'Puntuación ↓',
      ratingAsc: 'Puntuación ↑',
      createdDesc: 'Fecha añadida ↓',
      createdAsc: 'Fecha añadida ↑',
      nameAZ: 'Nombre A–Z',
      nameZA: 'Nombre Z–A',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Selección de tema',
    lightMode: 'Modo claro',
    darkMode: 'Modo oscuro',
  },

  // Background selector
  background: {
    selection: 'Selección de fondo',
    'violet-gradient': 'Gradiente violeta',
    'midnight-gradient': 'Gradiente medianoche',
    'sunset-gradient': 'Gradiente atardecer',
    'dark-solid': 'Oscuro sólido',
    'blue-solid': 'Azul sólido',
    'lavender-gradient': 'Gradiente lavanda',
  },

  // User messages
  messages: {
    errors: {
      loadFailed: 'No se pudieron cargar las listas. Es posible que tus datos no sean accesibles.',
      saveFailed: 'No se pudieron guardar los cambios. Por favor, inténtalo de nuevo.',
    },
    validation: {
      nameEmpty: 'El nombre no puede estar vacío',
      nameTooLong: 'El nombre no puede tener más de 200 caracteres',
      ratingInvalid: 'La puntuación debe ser un número del 0 al 10',
      tierInvalid: 'Tier inválido',
      listNameEmpty: 'El nombre de la lista no puede estar vacío',
      listNameTooLong: 'El nombre de la lista no puede tener más de 100 caracteres',
      tierComingSoon: '¡La lista de niveles estará disponible pronto!',
      imageTooLarge: 'El tamaño de la imagen debe ser menor a {maxSize} MB',
      descriptionTooLong: 'La descripción no puede tener más de 160 caracteres',
    },
    confirmation: {
      deleteList:
        '¿Estás seguro de que quieres eliminar esta lista? Esta acción no se puede deshacer.',
      deleteItem: '¿Estás seguro de que quieres eliminar este elemento?',
    },
  },

  // Error UI
  errors: {
    title: 'Error',
    closeLabel: 'Cerrar error',
    pageTitle: 'Algo salió mal',
    pageMessage:
      'La aplicación encontró un error inesperado. Por favor, actualiza la página para continuar.',
    refreshButton: 'Actualizar página',
    technicalDetails: 'Detalles técnicos',
  },

  // Tier list specific
  tierList: {
    moveTo: 'Mover a',
    customTierNamesLabel: 'Nombres de niveles personalizados (opcional):',
    customTierNamesPlaceholder: 'Escribe tu nombre...',
    resetCustomTierName: 'Restablecer al nombre predeterminado',
    untieredSection: 'Sin nivel (sin asignar)',
    untieredPlaceholder: 'Arrastra elementos aquí para asignarles un nivel más tarde',
    tierLabel: 'Nivel (opcional):',
    assignTierNow: 'Asignar nivel inmediatamente',
    imageLabel: 'Imagen (opcional):',
    imageFormats: 'Formatos permitidos:',
    imageMaxSize: 'Tamaño máx.: 10 MB.',
    imageResize: 'Las imágenes se redimensionarán a 150x150 px.',
    imageCompressing: 'Comprimiendo imagen...',
    presentationMode: 'Modo presentación',
    exitPresentation: 'Salir',
    downloadScreenshot: 'Descargar captura',
  },

  // Accessibility
  a11y: {
    menuLabel: 'Menú',
  },
}
