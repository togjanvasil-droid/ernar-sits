export type Language = 'ru' | 'kk';

export interface Translations {
  nav: {
    projects: string;
    services: string;
    skills: string;
    experience: string;
    contact: string;
    getInTouch: string;
    downloadCv: string;
  };
  hero: {
    badge: string;
    titleFirst: string;
    titleSecond: string;
    subtext: string;
    ctaWork: string;
    ctaContact: string;
    yearsExp: string;
    projectsCompleted: string;
    workshopsDelivered: string;
    portraitAlt: string;
  };
  skills: {
    sectionTitle: string;
    subtitle: string;
  };
  services: {
    sectionTitle: string;
    subtitle: string;
  };
  projects: {
    sectionTitle: string;
    subtitle: string;
    all: string;
    viewDetails: string;
    liveDemo: string;
    githubRepo: string;
  };
  experience: {
    titleWork: string;
    titleEducation: string;
    titleCertifications: string;
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    sendButton: string;
    sending: string;
    successMessage: string;
    emailTitle: string;
    locationTitle: string;
    locationValue: string;
    copySuccess: string;
  };
  cvModal: {
    title: string;
    downloadPdf: string;
    print: string;
    summaryTitle: string;
    skillsTitle: string;
    experienceTitle: string;
    educationTitle: string;
  };
  bgControls: {
    title: string;
    modeLabel: string;
    mode3D: string;
    modeVideo: string;
    uploadLabel: string;
    uploadButton: string;
    presetsLabel: string;
    brightnessLabel: string;
    scrollHint: string;
    toggleButton: string;
  };
}

export const translations: Record<Language, Translations> = {
  ru: {
    nav: {
      projects: 'Проекты',
      services: 'Услуги',
      skills: 'Навыки',
      experience: 'Опыт',
      contact: 'Контакты',
      getInTouch: 'Связаться',
      downloadCv: 'Скачать резюме',
    },
    hero: {
      badge: 'FULL-STACK & FLUTTER РАЗРАБОТЧИК',
      titleFirst: 'НАСИР',
      titleSecond: 'ЕРНАР',
      subtext: 'Создаю масштабируемые веб-приложения, мобильные решения на Flutter, высокопроизводительные 3D-интерфейсы и системы на базе ИИ.',
      ctaWork: 'Смотреть работы',
      ctaContact: 'Написать мне',
      yearsExp: 'Лет опыта',
      projectsCompleted: 'Завершенных проектов',
      workshopsDelivered: 'Проведенных воркшопов',
      portraitAlt: 'Портрет Насира Еррнара',
    },
    skills: {
      sectionTitle: 'ТЕХНОЛОГИЧЕСКИЙ СТЕК',
      subtitle: 'Современные инструменты и фреймворки для создания мощных продуктов',
    },
    services: {
      sectionTitle: 'УСЛУГИ И СПЕЦИАЛИЗАЦИЯ',
      subtitle: 'Разработка цифровых решений под ключ с гарантией высокого качества',
    },
    projects: {
      sectionTitle: 'ИЗБРАННЫЕ ПРОЕКТЫ',
      subtitle: 'Портфолио коммерческих и инновационных разработок',
      all: 'Все',
      viewDetails: 'Подробнее',
      liveDemo: 'Демо онлайн',
      githubRepo: 'GitHub репозиторий',
    },
    experience: {
      titleWork: 'ОПЫТ РАБОТЫ',
      titleEducation: 'ОБРАЗОВАНИЕ',
      titleCertifications: 'СЕРТИФИКАТЫ И НАГРАДЫ',
    },
    gallery: {
      title: 'ГАЛЕРЕЯ И ВОРКШОПЫ',
      subtitle: 'Обучение, выступления, хакатоны и технические мастер-классы',
    },
    contact: {
      title: 'ДАВАЙТЕ СОЗДАДИМ ЧТО-ТО ВЕЛИКОЛЕПНОЕ',
      subtitle: 'Открыт к новым проектам, сотрудничеству и интересным предложениям.',
      nameLabel: 'Ваше имя',
      emailLabel: 'Ваш Email',
      messageLabel: 'Сообщение',
      sendButton: 'Отправить сообщение',
      sending: 'Отправка...',
      successMessage: 'Сообщение успешно отправлено! Насир ответит вам в ближайшее время.',
      emailTitle: 'Электронная почта',
      locationTitle: 'Локация',
      locationValue: 'Казахстан / Индия',
      copySuccess: 'Скопировано в буфер!',
    },
    cvModal: {
      title: 'Резюме • Насир Ернар',
      downloadPdf: 'Скачать PDF',
      print: 'Печать',
      summaryTitle: 'О СЕБЕ',
      skillsTitle: 'КЛЮЧЕВЫЕ НАВЫКИ',
      experienceTitle: 'ОПЫТ РАБОТЫ',
      educationTitle: 'ОБРАЗОВАНИЕ',
    },
    bgControls: {
      title: 'Управление 3D и фоном',
      modeLabel: 'Режим отображения',
      mode3D: '3D Красный iPhone',
      modeVideo: 'Видео поток',
      uploadLabel: 'Загрузить свое видео (MP4)',
      uploadButton: 'Выбрать MP4 файл',
      presetsLabel: 'Пресеты видео',
      brightnessLabel: 'Яркость фона',
      scrollHint: '✨ Прокручивайте страницу вниз для вращения 3D iPhone в пространстве!',
      toggleButton: 'ФОНОВЫЕ ЭФФЕКТЫ',
    },
  },
  kk: {
    nav: {
      projects: 'Жобалар',
      services: 'Қызметтер',
      skills: 'Дағдылар',
      experience: 'Тәжірибе',
      contact: 'Байланыс',
      getInTouch: 'Хабарласу',
      downloadCv: 'Түйіндемені жүктеу',
    },
    hero: {
      badge: 'FULL-STACK & FLUTTER ӘЗІРЛЕУШІСІ',
      titleFirst: 'НАСИР',
      titleSecond: 'ЕРНАР',
      subtext: 'Ауқымды веб-қосымшаларды, Flutter арқылы мобильді шешімдерді, жоғары өнімді 3D интерфейстерді және ЖИ жүйелерін жасаймын.',
      ctaWork: 'Жұмыстарды көру',
      ctaContact: 'Маған жазу',
      yearsExp: 'Жыл тәжірибе',
      projectsCompleted: 'Аяқталған жобалар',
      workshopsDelivered: 'Өткізілген воркшоптар',
      portraitAlt: 'Насир Ернар портреті',
    },
    skills: {
      sectionTitle: 'ТЕХНОЛОГИЯЛЫҚ СТЕК',
      subtitle: 'Қуатты өнімдерді жасауға арналған заманауи құралдар мен фреймворктар',
    },
    services: {
      sectionTitle: 'ҚЫЗМЕТТЕР МЕН МАМАНДАНУ',
      subtitle: 'Жоғары сапа кепілдігімен цифрлық шешімдерді толық әзірлеу',
    },
    projects: {
      sectionTitle: 'ТАНДАУЛЫ ЖОБАЛАР',
      subtitle: 'Коммерциялық және инновациялық әзірлемелер портфолиосы',
      all: 'Барлығы',
      viewDetails: 'Толығырақ',
      liveDemo: 'Онлайн демо',
      githubRepo: 'GitHub репозиторийі',
    },
    experience: {
      titleWork: 'ЖҰМЫС ТӘЖІРИБЕСІ',
      titleEducation: 'БІЛІМ АЛУ',
      titleCertifications: 'СЕРТИФИКАТТАР МЕН МАСАПТАР',
    },
    gallery: {
      title: 'ГАЛЕРЕЯ ЖӘНЕ ВОРКШОПТАР',
      subtitle: 'Оқыту, баяндамалар, хакатондар мен техникалық шеберлік сыныптары',
    },
    contact: {
      title: 'БІРГЕ КЕРЕМЕТ ЖОБА ЖАСАЙЫҚ',
      subtitle: 'Жаңа жобаларға, ынтымақтастыққа және қызықты ұсыныстарға ашықпын.',
      nameLabel: 'Сіздің атыңыз',
      emailLabel: 'Сіздің Email',
      messageLabel: 'Хабарлама',
      sendButton: 'Хабарлама жіберу',
      sending: 'Жіберілуде...',
      successMessage: 'Хабарлама сәтті жіберілді! Насир сізге жақын арада жауап береді.',
      emailTitle: 'Электрондық пошта',
      locationTitle: 'Орналасуы',
      locationValue: 'Қазақстан / Үндістан',
      copySuccess: 'Алмасу буферіне көшірілді!',
    },
    cvModal: {
      title: 'Түйіндеме • Насир Ернар',
      downloadPdf: 'PDF жүктеу',
      print: 'Басып шығару',
      summaryTitle: 'ОЗІМ ТУРАЛЫ',
      skillsTitle: 'НЕГІЗГІ ДАҒДЫЛАР',
      experienceTitle: 'ЖҰМЫС ТӘЖІРИБЕСІ',
      educationTitle: 'БІЛІМ АЛУ',
    },
    bgControls: {
      title: '3D және фонды басқару',
      modeLabel: 'Көрсету режимі',
      mode3D: '3D Қызыл iPhone',
      modeVideo: 'Видео ағыны',
      uploadLabel: 'Өз видеоңызды жүктеңіз (MP4)',
      uploadButton: 'MP4 файлын таңдау',
      presetsLabel: 'Видео пресеттері',
      brightnessLabel: 'Фон жарықтығы',
      scrollHint: '✨ 3D iPhone-ды кеңістікте айналдыру үшін бетті төмен айналдырыңыз!',
      toggleButton: 'ФОНДЫҚ ЭФФЕКТТЕР',
    },
  },
};
