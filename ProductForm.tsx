import { Product, Banner } from './types';

export const COLORS = {
  primary: '#FF717F',
  secondary: '#FDE8E9',
  dark: '#1B3022',
  white: '#FFFFFF',
  gray: '#F8F8F8',
};

export const INITIAL_BANNERS: Banner[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=2000',
    title: 'A Essência do Movimento',
    subtitle: 'Nova Coleção',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=2000',
    title: 'Estilo e Performance',
    subtitle: 'Trend Alert',
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Conjunto Aura - Rose',
    price: 189.90,
    category: 'Conjuntos',
    images: ['https://images.unsplash.com/photo-1548330032-28e6a09cb4be?auto=format&fit=crop&q=80&w=800'],
    description: 'Conjunto sem costura com alta compressão e toque macio.',
    variations: [
      'https://images.unsplash.com/photo-1548330032-28e6a09cb4be?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=200'
    ],
    sizes: ['P', 'M', 'G']
  },
  {
    id: '2',
    name: 'Legging Aura Sculpt Black',
    price: 129.90,
    category: 'Leggings',
    images: ['https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=800'],
    description: 'Legging com brilho acetinado e proteção UV.',
    variations: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1548330032-28e6a09cb4be?auto=format&fit=crop&q=80&w=200'
    ],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: '3',
    name: 'Top Essence - Sand',
    price: 89.90,
    category: 'Tops',
    images: ['https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800'],
    description: 'Top com sustentação média e design sofisticado.',
    variations: [
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=200'
    ],
    sizes: ['P', 'M', 'G']
  },
  {
    id: '4',
    name: 'Conjunto Power Move - Sage',
    price: 199.90,
    category: 'Conjuntos',
    images: ['https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=800'],
    description: 'Modelagem que valoriza as curvas com tecido tecnológico.',
    variations: [
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=200'
    ],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: '5',
    name: 'Short Aura Runner',
    price: 79.90,
    category: 'Shorts',
    images: ['https://images.unsplash.com/photo-1515886657613-9f351a130d7f?auto=format&fit=crop&q=80&w=800'],
    description: 'Short leve para corrida com bolso interno.',
    variations: [
      'https://images.unsplash.com/photo-1515886657613-9f351a130d7f?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1548330032-28e6a09cb4be?auto=format&fit=crop&q=80&w=200'
    ],
    sizes: ['P', 'M', 'G']
  },
];
