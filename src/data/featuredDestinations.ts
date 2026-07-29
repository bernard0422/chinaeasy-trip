import { ExplorerDestination } from '../types/explorer';

export const featuredDestinations: ExplorerDestination[] = [
  { id: 'dalian-ln-cn', city: 'Dalian', province: 'Liaoning', region: 'Northeast China', tagline: 'Coastal walks, seafood tables, and layered architecture.', highlights: ['Coast', 'Food', 'Architecture'], palette: 'from-cyan-900 via-emerald-800 to-amber-200' },
  { id: 'beijing-bj-cn', city: 'Beijing', province: 'Beijing', region: 'North China', tagline: 'Imperial landmarks, neighbourhood lanes, and contemporary culture.', highlights: ['History', 'Culture', 'Icons'], palette: 'from-stone-900 via-red-900 to-amber-300' },
  { id: 'chengdu-sc-cn', city: 'Chengdu', province: 'Sichuan', region: 'Southwest China', tagline: 'Tea houses, bold flavours, pandas, and an easy-going pace.', highlights: ['Food', 'Pandas', 'Slow travel'], palette: 'from-emerald-950 via-green-800 to-lime-200' },
  { id: 'guilin-gx-cn', city: 'Guilin', province: 'Guangxi', region: 'South China', tagline: 'River journeys, karst peaks, and countryside escapes.', highlights: ['Scenery', 'River', 'Nature'], palette: 'from-slate-950 via-teal-800 to-yellow-100' },
  { id: 'xian-sn-cn', city: "Xi'an", province: 'Shaanxi', region: 'Northwest China', tagline: 'Ancient walls, Silk Road stories, and unforgettable street food.', highlights: ['History', 'Food', 'Heritage'], palette: 'from-neutral-950 via-orange-900 to-amber-200' },
  { id: 'dali-yn-cn', city: 'Dali', province: 'Yunnan', region: 'Southwest China', tagline: 'Mountain horizons, lakeside villages, and creative local culture.', highlights: ['Mountains', 'Lake', 'Culture'], palette: 'from-sky-950 via-blue-700 to-rose-200' },
];

export const travelInterests = [
  'Local food',
  'History & culture',
  'Scenic nature',
  'Family activities',
  'Shopping',
  'Nightlife',
  'Photography',
  'Relaxed pace',
];
