export interface CategoryTheme {
  key: 'design' | 'ai' | 'arch' | 'fe';
  en: string;
  bgVar: string;
  dotColor: string;
}

const BLOG_CATEGORY_MAP: Record<string, CategoryTheme> = {
  设计思考: {
    key: 'design',
    en: 'DESIGN',
    bgVar: 'var(--cat-design)',
    dotColor: '#b78d91',
  },
  'AI 应用': {
    key: 'ai',
    en: 'AI APP',
    bgVar: 'var(--cat-ai)',
    dotColor: '#789677',
  },
  系统架构: {
    key: 'arch',
    en: 'ARCHITECTURE',
    bgVar: 'var(--cat-arch)',
    dotColor: '#5c8aa8',
  },
  前端工程: {
    key: 'fe',
    en: 'FRONTEND',
    bgVar: 'var(--cat-fe)',
    dotColor: '#a69374',
  },
};

const PROJECT_CATEGORY_MAP: Record<string, CategoryTheme> = {
  开源工具: {
    key: 'ai',
    en: 'OPEN SOURCE',
    bgVar: 'var(--cat-ai)',
    dotColor: '#789677',
  },
  'AI 实验': {
    key: 'arch',
    en: 'AI SYSTEM',
    bgVar: 'var(--cat-arch)',
    dotColor: '#5c8aa8',
  },
  'Web 应用': {
    key: 'fe',
    en: 'WEB CRAFT',
    bgVar: 'var(--cat-fe)',
    dotColor: '#a69374',
  },
  设计系统: {
    key: 'design',
    en: 'DESIGN SYS',
    bgVar: 'var(--cat-design)',
    dotColor: '#b78d91',
  },
};

export function getBlogCategoryTheme(category: string): CategoryTheme {
  return (
    BLOG_CATEGORY_MAP[category] ?? {
      key: 'arch',
      en: 'ESSAY',
      bgVar: 'var(--cat-arch)',
      dotColor: 'var(--tabito-blue)',
    }
  );
}

export function getProjectCategoryTheme(category: string): CategoryTheme {
  return (
    PROJECT_CATEGORY_MAP[category] ?? {
      key: 'arch',
      en: 'WORK',
      bgVar: 'var(--cat-arch)',
      dotColor: 'var(--tabito-blue)',
    }
  );
}
