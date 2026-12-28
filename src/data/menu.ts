// Menu content. Prices in LKR. Set `price` to a number when confirmed;
// `null` shows "Price soon". `tags` are short labels shown on the item.
import type { ImageMetadata } from 'astro';

export interface MenuItem {
  name: string;
  desc?: string;
  price: number | null;
  options?: string[];
  tags?: string[];
}

export interface MenuSection {
  id: string;
  title: string;
  blurb?: string;
  items: MenuItem[];
}

export const mainMenu: MenuSection[] = [
  {
    id: 'shawarma',
    title: 'Shawarma',
    blurb: 'Our signature. Marinated, grilled, sliced and wrapped hot.',
    items: [
      { name: 'Chicken Shawarma', price: null, options: ['Classic', 'Spicy', 'Sri Lankan'], tags: ['Signature'] },
      { name: 'Beef Shawarma', price: null },
      { name: 'Fish Shawarma', price: null },
      { name: 'Lamb / Mutton Shawarma', price: null },
    ],
  },
  {
    id: 'mandi',
    title: 'Chicken Mandi',
    items: [
      {
        name: 'Chicken Mandi',
        desc: 'Half grilled chicken with spicy tomato sauce and garlic mayo, finished with fried onion, plums, nuts and coriander.',
        price: null,
      },
    ],
  },
  {
    id: 'garlic-rice',
    title: 'Garlic Rice',
    items: [
      {
        name: 'Garlic Rice',
        desc: 'Garlic rice with spicy pepper peanut sauce and lime mayo, topped with crispy garlic flakes and spring onions.',
        options: ['Grilled Chicken', 'Fish'],
        price: null,
      },
    ],
  },
  {
    id: 'loaded-fries',
    title: 'Loaded Fries',
    items: [
      { name: 'House Special Loaded Fries', desc: 'Loaded with crispy chicken popcorn.', price: null, tags: ['House special'] },
      { name: 'Beef Loaded Fries', price: null },
    ],
  },
  {
    id: 'wings',
    title: 'Wings',
    items: [
      { name: 'Sweet & Sour Wings', price: null },
      { name: 'Spicy Kochchi Wings', price: null, tags: ['Hot'] },
      { name: 'Cheesy Wings', desc: 'Tossed in cheese powder.', price: null },
      { name: 'Grilled BBQ Wings', price: null },
    ],
  },
  {
    id: 'submarines',
    title: 'Submarines',
    items: [
      { name: 'OG Sri Lankan Pepper Chicken Sub', price: null },
      { name: 'Beef Sub', price: null },
      { name: 'Creamy Chicken & Garlic Sub', price: null },
    ],
  },
  {
    id: 'sliders',
    title: 'Fish Sliders',
    items: [
      { name: 'Crispy Fish Sliders ×3', desc: 'Three mini crispy fish sliders with tartar sauce and cheese.', price: null },
    ],
  },
];

export const teaTimeMenu: MenuSection[] = [
  {
    id: 'chai',
    title: 'Chai',
    items: [
      { name: 'Karak Chai', price: null },
      { name: 'Lemon & Honey Tea', price: null },
      { name: 'Sri Lankan Milk Tea', price: null },
    ],
  },
  {
    id: 'hot-dog',
    title: 'Hot Dog',
    items: [{ name: 'House Special Hot Dog', price: null }],
  },
  {
    id: 'snacks',
    title: 'Tea-time snacks',
    items: [
      { name: 'Beef Samosa', desc: 'With mint yoghurt.', price: null },
      { name: 'Chicken Samosa', price: null },
      { name: 'Chicken / Mutton Roll', price: null },
      { name: 'Half Egg Patties', price: null },
      { name: 'Pandan Kaya', price: null },
      { name: 'Bun Butter Jam', price: null },
      { name: 'Bun Maska', price: null },
    ],
  },
];

// Photo slots: import a photo from src/assets and set `image` to show it on the card,
// e.g. `import chicken from '../assets/food/chicken-shawarma.jpg'` then `image: chicken`.
export interface SignatureCard {
  no: string;
  meat: string;
  note: string;
  image: ImageMetadata | null;
}

export const signature: SignatureCard[] = [
  { no: '01', meat: 'Chicken', note: 'Classic, Spicy or Sri Lankan', image: null },
  { no: '02', meat: 'Beef', note: 'Grilled and wrapped hot', image: null },
  { no: '03', meat: 'Fish', note: 'The lighter wrap', image: null },
  { no: '04', meat: 'Lamb / Mutton', note: 'Rich and spiced', image: null },
];

export const formatPrice = (p: number | null) =>
  p === null ? 'Price soon' : `Rs ${p.toLocaleString('en-LK')}`;

// Images used when a dish is added to the order set (top-down, transparent WebP in public/img).
// Dishes without a photo yet get a branded plate. Add real photos here as they arrive.
export const dishImg: Record<string, string> = {
  'Chicken Shawarma': '/img/wrap-chicken.webp',
  'Beef Shawarma': '/img/wrap-beef.webp',
  'Fish Shawarma': '/img/wrap-chicken.webp',
  'Lamb / Mutton Shawarma': '/img/wrap-beef.webp',
  'House Special Loaded Fries': '/img/fries.webp',
  'Beef Loaded Fries': '/img/fries.webp',
};
