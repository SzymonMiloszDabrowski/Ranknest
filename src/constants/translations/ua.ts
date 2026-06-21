import type { Translation } from '@/types'

export const ua: Translation = {
  // Common actions used across the app
  common: {
    actions: {
      add: 'Додати',
      edit: 'Редагувати',
      editMode: 'Режим редагування',
      delete: 'Видалити',
      save: 'Зберегти',
      cancel: 'Скасувати',
      close: 'Закрити',
      show: 'Показати',
      hide: 'Сховати',
      done: 'Готово',
    },
    ui: {
      selectPlaceholder: 'Виберіть опцію',
      language: 'Мова',
    },
    toggle: {
      yes: 'Так',
      no: 'Ні',
    },
  },

  // Application-level texts
  app: {
    safetyDisclaimer:
      'Додаток не збирає жодних даних користувача. Усі дані зберігаються локально у вашому браузері. Видалення даних браузера також видалить ваші списки.',
    licenseInfo: 'Ліцензовано під AGPL-3.0',
  },

  // List-related texts
  list: {
    navigation: {
      yourLists: 'Ваші списки',
    },
    actions: {
      addList: 'Додати список',
      addItem: 'Додати елемент',
      createList: 'Створити список',
      createNewList: 'Створити новий список',
      pin: 'Закріпити',
      unpin: 'Відкріпити',
      archive: 'Архівувати',
      unarchive: 'Розархівувати',
    },
    sections: {
      pinnedLists: 'Закріплені списки',
      archivedLists: 'Архівовані списки',
    },
    empty: {
      noLists: 'Немає списків',
      noItems: 'Немає елементів',
    },
    display: {
      itemsNumber: 'Кількість елементів: {count}',
      ratingValue: 'Оцінка: {rating}/10',
    },
  },

  // Form field labels
  form: {
    labels: {
      name: 'Назва',
      nameWithColon: 'Назва:',
      listName: 'Назва списку',
      listNameWithColon: 'Назва списку:',
      emoji: 'Іконка:',
      rating: 'Оцінка',
      ratingWithColon: 'Оцінка:',
      descriptionWithColon: "Опис (необов'язково):",
      descriptionPlaceholder: 'Короткий опис, до 160 символів...',
      listType: 'Тип списку',
      listTypeWithColon: 'Тип списку:',
    },
    listType: {
      rating: 'Список з оцінками',
      tier: 'Список рівнів',
      type: 'Тип списку',
    },
    emojiCategories: {
      popular: 'Популярні',
      food: 'Їжа',
      activity: 'Активність',
      objects: "Об'єкти",
      symbols: 'Символи',
    },
    fileInput: {
      dragAndDrop: 'Перетягніть файли сюди',
      orClickToUpload: 'або клацніть, щоб вибрати',
    },
  },

  // Search functionality
  search: {
    label: 'Пошук:',
    placeholder: 'Введіть для пошуку...',
  },

  // Sort options
  sort: {
    label: 'Сортувати за:',
    options: {
      ratingDesc: 'Оцінка ↓',
      ratingAsc: 'Оцінка ↑',
      createdDesc: 'Дата додавання ↓',
      createdAsc: 'Дата додавання ↑',
      nameAZ: 'Назва А–Я',
      nameZA: 'Назва Я–А',
    },
  },

  // Theme toggler
  theme: {
    selection: 'Вибір теми',
    lightMode: 'Світлий режим',
    darkMode: 'Темний режим',
  },

  // Background selector
  background: {
    selection: 'Вибір фону',
    'violet-gradient': 'Фіолетовий градієнт',
    'midnight-gradient': 'Нічний градієнт',
    'sunset-gradient': 'Градієнт заходу сонця',
    'dark-solid': 'Темний суцільний',
    'blue-solid': 'Синій суцільний',
    'lavender-gradient': 'Лавандовий градієнт',
  },

  // User messages
  messages: {
    errors: {
      loadFailed: 'Не вдалося завантажити списки. Ваші дані можуть бути недоступні.',
      saveFailed: 'Не вдалося зберегти зміни. Спробуйте ще раз.',
    },
    validation: {
      nameEmpty: 'Назва не може бути порожньою',
      nameTooLong: 'Назва не може перевищувати 200 символів',
      ratingInvalid: 'Оцінка має бути числом від 0 до 10',
      tierInvalid: 'Недійсний рівень',
      listNameEmpty: 'Назва списку не може бути порожньою',
      listNameTooLong: 'Назва списку не може перевищувати 100 символів',
      tierComingSoon: 'Список рівнів буде доступний незабаром!',
      imageTooLarge: 'Розмір зображення має бути менше {maxSize} МБ',
      descriptionTooLong: 'Опис не може бути довшим за 160 символів',
    },
    confirmation: {
      deleteList: 'Ви впевнені, що хочете видалити цей список? Цю дію неможливо скасувати.',
      deleteItem: 'Ви впевнені, що хочете видалити цей елемент?',
    },
  },
  // Error UI
  errors: {
    title: 'Помилка',
    closeLabel: 'Закрити помилку',
    pageTitle: 'Щось пішло не так',
    pageMessage:
      'Програма зіткнулася з непередбаченою помилкою. Будь ласка, оновіть сторінку, щоб продовжити.',
    refreshButton: 'Оновити сторінку',
    technicalDetails: 'Технічні деталі',
  },
  // Tier list specific
  tierList: {
    moveTo: 'Перемістити до',
    customTierNamesLabel: "Нестандартні назви рівнів (необов'язково):",
    customTierNamesPlaceholder: 'Введіть назву...',
    resetCustomTierName: 'Відновити назву за замовчуванням',
    untieredSection: 'Без рівня (не призначено)',
    untieredPlaceholder: 'Перетягніть елементи сюди, щоб призначити рівень пізніше',
    tierLabel: "Рівень (необов'язково):",
    assignTierNow: 'Призначити рівень відразу',
    imageLabel: "Зображення (необов'язково):",
    imageFormats: 'Дозволені формати:',
    imageMaxSize: 'Макс. розмір: 10 МБ.',
    imageResize: 'Зображення буде зменшено до 150x150 пк.',
    imageCompressing: 'Стискення зображення...',
    presentationMode: 'Режим презентації',
    exitPresentation: 'Вийти',
    downloadScreenshot: 'Завантажити скріншот',
  },
  // Accessibility
  a11y: {
    menuLabel: 'Меню',
  },
}
