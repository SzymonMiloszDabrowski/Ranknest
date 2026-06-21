import type { Translation } from '@/types'

export const pt: Translation = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Adicionar',
      edit: 'Editar',
      editMode: 'Modo de edição',
      delete: 'Eliminar',
      save: 'Guardar',
      cancel: 'Cancelar',
      close: 'Fechar',
      show: 'Mostrar',
      hide: 'Ocultar',
      done: 'Concluído',
    },
    ui: {
      selectPlaceholder: 'Selecione uma opção',
      language: 'Idioma',
    },
    toggle: {
      yes: 'Sim',
      no: 'Não',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      'A aplicação não recolhe quaisquer dados do utilizador. Todos os dados são armazenados localmente no seu navegador. Limpar os dados do navegador também eliminará as suas listas.',
    licenseInfo: 'Licenciado sob AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'As suas listas',
    },
    actions: {
      addList: 'Adicionar lista',
      addItem: 'Adicionar elemento',
      createList: 'Criar lista',
      createNewList: 'Criar nova lista',
      pin: 'Fixar',
      unpin: 'Desafixar',
      archive: 'Arquivar',
      unarchive: 'Desarquivar',
    },
    sections: {
      pinnedLists: 'Listas fixadas',
      archivedLists: 'Listas arquivadas',
    },
    empty: {
      noLists: 'Sem listas',
      noItems: 'Sem elementos',
    },
    display: {
      itemsNumber: 'Número de elementos: {count}',
      ratingValue: 'Classificação: {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Nome',
      nameWithColon: 'Nome:',
      listName: 'Nome da lista',
      listNameWithColon: 'Nome da lista:',
      emoji: 'Ícone:',
      rating: 'Classificação',
      ratingWithColon: 'Classificação:',
      descriptionWithColon: 'Descrição (opcional):',
      descriptionPlaceholder: 'Descrição curta, até 160 caracteres...',
      listType: 'Tipo de lista',
      listTypeWithColon: 'Tipo de lista:',
    },
    listType: {
      rating: 'Lista com classificações',
      tier: 'Lista de níveis',
      type: 'Tipo de lista',
    },
    emojiCategories: {
      popular: 'Popular',
      food: 'Comida',
      activity: 'Atividade',
      objects: 'Objetos',
      symbols: 'Símbolos',
    },
    fileInput: {
      dragAndDrop: 'Arraste e solte seus arquivos aqui',
      orClickToUpload: 'ou clique para fazer upload',
    },
  },

  // Search functionality
  search: {
    label: 'Pesquisar:',
    placeholder: 'Digite para pesquisar...',
  },

  // Sort options
  sort: {
    label: 'Ordenar por:',
    options: {
      ratingDesc: 'Classificação ↓',
      ratingAsc: 'Classificação ↑',
      createdDesc: 'Data adicionada ↓',
      createdAsc: 'Data adicionada ↑',
      nameAZ: 'Nome A–Z',
      nameZA: 'Nome Z–A',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Seleção de tema',
    lightMode: 'Modo claro',
    darkMode: 'Modo escuro',
  },

  // Background selector
  background: {
    selection: 'Seleção de fundo',
    'violet-gradient': 'Gradiente violeta',
    'midnight-gradient': 'Gradiente meia-noite',
    'sunset-gradient': 'Gradiente pôr do sol',
    'dark-solid': 'Escuro sólido',
    'blue-solid': 'Azul sólido',
    'lavender-gradient': 'Gradiente lavanda',
  },

  // User messages
  // User messages
  messages: {
    errors: {
      loadFailed: 'Falha ao carregar as listas. Os seus dados podem não estar acessíveis.',
      saveFailed: 'Falha ao guardar as alterações. Por favor, tente novamente.',
    },
    validation: {
      nameEmpty: 'O nome não pode estar vazio',
      nameTooLong: 'O nome não pode ter mais de 200 caracteres',
      ratingInvalid: 'A classificação deve ser um número de 0 a 10',
      tierInvalid: 'Tier inválido',
      listNameEmpty: 'O nome da lista não pode estar vazio',
      listNameTooLong: 'O nome da lista não pode ter mais de 100 caracteres',
      tierComingSoon: 'A lista de níveis estará disponível em breve!',
      imageTooLarge: 'O tamanho da imagem deve ser inferior a {maxSize} MB',
      descriptionTooLong: 'A descrição não pode ter mais de 160 caracteres',
    },
    confirmation: {
      deleteList:
        'Tem certeza de que deseja eliminar esta lista? Esta ação não pode ser revertida.',
      deleteItem: 'Tem certeza de que deseja eliminar este elemento?',
    },
  },
  // Error UI
  errors: {
    title: 'Erro',
    closeLabel: 'Fechar erro',
    pageTitle: 'Algo correu mal',
    pageMessage:
      'A aplicação encontrou um erro inesperado. Por favor, atualize a página para continuar.',
    refreshButton: 'Atualizar página',
    technicalDetails: 'Detalhes técnicos',
  },
  // Tier list specific
  tierList: {
    moveTo: 'Mover para',
    customTierNamesLabel: 'Nomes de níveis personalizados (opcional):',
    customTierNamesPlaceholder: 'Escreva o seu nome...',
    resetCustomTierName: 'Repor o nome predefinido',
    untieredSection: 'Sem nível (não atribuído)',
    untieredPlaceholder: 'Arraste itens aqui para atribuir o nível mais tarde',
    tierLabel: 'Nível (opcional):',
    assignTierNow: 'Atribuir nível imediatamente',
    imageLabel: 'Imagem (opcional):',
    imageFormats: 'Formatos permitidos:',
    imageMaxSize: 'Tamanho máx.: 10 MB.',
    imageResize: 'As imagens serão redimensionadas para 150x150 px.',
    imageCompressing: 'A comprimir imagem...',
    presentationMode: 'Modo apresentação',
    exitPresentation: 'Sair',
    downloadScreenshot: 'Baixar captura de tela',
  },
  // Accessibility
  a11y: {
    menuLabel: 'Menu',
  },
}
