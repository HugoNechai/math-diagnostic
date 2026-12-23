import type { Topic } from '../types';

export const topicNames: Record<Topic, string> = {
  algebra: 'Алгебра',
  equations: 'Рівняння',
  geometry: 'Геометрія',
  trigonometry: 'Тригонометрія',
  functions: 'Функції',
};

export const learningModules: Record<Topic, string[]> = {
  algebra: [
    'Степені та корені',
    'Алгебраїчні вирази',
    'Формули скороченого множення',
    'Логарифми',
  ],
  equations: [
    'Лінійні рівняння',
    'Квадратні рівняння',
    'Методи розв’язування рівнянь',
  ],
  geometry: [
    'Основи планіметрії',
    'Трикутники та їх властивості',
    'Теорема Піфагора',
    'Стереометрія',
  ],
  trigonometry: [
    'Основні тригонометричні функції',
    'Тригонометричні тотожності',
    'Тригонометричні рівняння',
  ],
  functions: [
    'Властивості функцій',
    'Графіки функцій',
    'Область визначення',
    'Похідна функції',
  ],
};

export const courses = [
  {
    id: 'nmt',
    title: 'Ефективний старт — підготовка до НМТ',
    description: 'Комплексна підготовка з математики.',
    price: 300,
    topics: [
      'algebra',
      'equations',
      'geometry',
      'trigonometry',
      'functions',
    ] as Topic[],
    url: 'https://courses.ihornechai.online/',
  },
  {
    id: 'geometry',
    title: 'Геометрія з нуля',
    description: 'Послідовне вивчення геометрії.',
    price: 250,
    topics: ['geometry'] as Topic[],
    url: 'https://courses.ihornechai.online/',
  },
];