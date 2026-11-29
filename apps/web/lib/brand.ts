export const brandCopy = {
  es: {
    title: 'Ciencia y tecnología',
    tagline: 'Ciencia y tecnología con evidencia.',
    heading: 'Ciencia y tecnología. Entiende más. Haz más.',
    description: 'Ciencia, tecnología e IA con fuentes y contexto. Entiende qué cambia, evalúa sus límites y descubre nuevas formas de aprender y hacer.',
    news: 'Noticias de ciencia y tecnología',
    digest: 'La semana en ciencia y tecnología'
  },
  en: {
    title: 'Science & technology',
    tagline: 'Science and technology, grounded in evidence.',
    heading: 'Science & technology. Understand more. Do more.',
    description: 'Science, technology and AI with sources and context. Understand what is changing, assess its limits and discover new ways to learn and do.',
    news: 'Science & technology news',
    digest: 'The week in science and technology'
  },
  ru: {
    title: 'Наука и технологии',
    tagline: 'Наука и технологии с опорой на доказательства.',
    heading: 'Наука и технологии. Понимать больше. Уметь больше.',
    description: 'Наука, технологии и ИИ с опорой на источники и контекст. Разбираемся в переменах, оцениваем ограничения и учимся применять новое.',
    news: 'Новости науки и технологий',
    digest: 'Неделя в науке и технологиях'
  },
  'zh-Hans': {
    title: '科学与技术',
    tagline: '以证据理解科学与技术。',
    heading: '科学与技术。理解更多，实践更多。',
    description: '基于来源与背景解读科学、技术和人工智能。理解变化与局限，探索学习和实践的新方法。',
    news: '科学与技术新闻',
    digest: '科学与技术周报'
  }
} as const;

export const brand = {
  name: 'Dobrov Academy',
  shortName: 'Dobrov',
  taglineEs: brandCopy.es.tagline,
  descriptionEs: brandCopy.es.description,
  plannedDomain: 'dobrov.org',
  alternateDomain: 'dobrow.org',
  colors: { ink: '#172B46', blue: '#315BDA', paper: '#F7F5EF', mist: '#E9EDF5', muted: '#596C82' }
} as const;
