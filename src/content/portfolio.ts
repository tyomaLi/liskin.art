export const brand = 'LISKIN.ART';
export const tagline = 'Automation, Robotics & Technology';

export type Locale = 'ru' | 'en';
type Localized = Record<Locale, string>;
type Specialty = {
  id: string;
  title: Localized;
  description: Localized;
};

export const routes = { ru: '/', en: '/en/' } as const;
export const publicContact: { email?: `${string}@liskin.art` } = {};

export const specialties: Specialty[] = [
  {
    id: 'embedded',
    title: { ru: 'Встраиваемые системы', en: 'Embedded systems' },
    description: {
      ru: 'Разработка прошивок для микроконтроллеров, встраиваемые устройства, интерфейсы связи и IoT.',
      en: 'Firmware development for microcontrollers, embedded devices, communication interfaces and IoT.',
    },
  },
  {
    id: 'automation',
    title: { ru: 'Промышленная автоматизация', en: 'Industrial automation' },
    description: {
      ru: 'Программируемые контроллеры, человеко-машинные интерфейсы и интеграция систем управления.',
      en: 'Programmable controllers, human-machine interfaces and control system integration.',
    },
  },
  {
    id: 'robotics',
    title: { ru: 'Робототехника', en: 'Robotics' },
    description: {
      ru: 'Интеграция роботизированных систем, взаимодействие оборудования и автоматизация технологических процессов.',
      en: 'Robot system integration, communication between machines and process automation.',
    },
  },
  {
    id: 'automotive',
    title: { ru: 'Автомобильная электроника', en: 'Automotive engineering' },
    description: {
      ru: 'Исследование автомобильных электронных систем, диагностических протоколов и способов визуализации телеметрии.',
      en: 'Exploration of automotive electronics, diagnostic protocols and ways to visualize telemetry.',
    },
  },
  {
    id: 'software',
    title: { ru: 'Разработка ПО', en: 'Software development' },
    description: {
      ru: 'Прикладные программы, инженерные инструменты и пользовательские интерфейсы.',
      en: 'Application software, engineering tools and user interfaces.',
    },
  },
];

type ResearchStatus = 'research' | 'development' | 'experiment' | 'unavailable';
type ResearchTopic = { id: string; title: Localized; status: ResearchStatus };

export const statusLabels: Record<ResearchStatus, Localized> = {
  research: { ru: 'Исследование', en: 'Research' },
  development: { ru: 'Разработка', en: 'Development' },
  experiment: { ru: 'Экспериментальный проект', en: 'Experimental project' },
  unavailable: { ru: 'Публичные материалы отсутствуют', en: 'No public materials' },
};

export const researchTopics: ResearchTopic[] = [
  { id: 'controllers', title: { ru: 'Микроконтроллеры и интерфейсы связи', en: 'Microcontrollers and communication interfaces' }, status: 'unavailable' },
  { id: 'telemetry', title: { ru: 'Диагностика и визуализация телеметрии', en: 'Diagnostics and telemetry visualization' }, status: 'unavailable' },
];

export const copy = {
  ru: {
    description: 'Инженерное портфолио о встраиваемых системах, промышленной автоматизации, робототехнике и разработке ПО.',
    skip: 'Перейти к содержимому',
    navigation: 'Главная навигация',
    languages: 'Язык сайта',
    specialties: 'Направления',
    research: 'Лаборатория',
    about: 'О сайте',
    contact: 'Контакт',
    title: ['Встраиваемые', 'системы'],
    subtitle: 'и автоматизация.',
    introduction: 'Микроконтроллеры, прошивки и интерфейсы связи. От встраиваемых устройств до интеграции систем управления.',
    explore: 'Встраиваемая разработка',
    illustration: 'Синтетическая иллюстрация',
    specialtiesTitle: 'Направления работы',
    specialtiesNote: 'От прошивок и электроники до робототехники и инженерного ПО.',
    researchTitle: 'Лаборатория',
    researchIntro: 'Здесь собраны общие темы исследований. Публичные материалы появятся после подготовки и согласования.',
    aboutBody: 'LISKIN.ART — инженерное портфолио о встраиваемой разработке, автоматизации и смежных технологиях.',
    back: 'Наверх',
  },
  en: {
    description: 'An engineering portfolio covering embedded systems, industrial automation, robotics and software development.',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    languages: 'Site language',
    specialties: 'Disciplines',
    research: 'Lab',
    about: 'About',
    contact: 'Contact',
    title: ['Embedded', 'systems'],
    subtitle: '& automation.',
    introduction: 'Microcontrollers, firmware and communication interfaces. From embedded devices to control system integration.',
    explore: 'Explore embedded development',
    illustration: 'Synthetic illustration',
    specialtiesTitle: 'Engineering disciplines',
    specialtiesNote: 'From firmware and electronics to robotics and engineering software.',
    researchTitle: 'Research lab',
    researchIntro: 'This section outlines research areas. Public materials will be added once they are prepared and approved.',
    aboutBody: 'LISKIN.ART is an engineering portfolio on embedded development, automation and related technologies.',
    back: 'Back to top',
  },
} as const;
