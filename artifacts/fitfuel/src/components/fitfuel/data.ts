import type { Goal } from './types';

export type Country = { name: string; region: string; regions: string[] };

export const countries: Country[] = [
  { name: 'United States', region: 'North America', regions: ['Northeast', 'Midwest', 'South', 'West'] },
  { name: 'Canada', region: 'North America', regions: ['Atlantic', 'Central', 'Prairies', 'West Coast', 'North'] },
  { name: 'Mexico', region: 'Latin America', regions: ['North', 'Central', 'South', 'Yucatán Peninsula'] },
  { name: 'Brazil', region: 'Latin America', regions: ['North', 'Northeast', 'Central-West', 'Southeast', 'South'] },
  { name: 'United Kingdom', region: 'Europe', regions: ['England', 'Scotland', 'Wales', 'Northern Ireland'] },
  { name: 'France', region: 'Europe', regions: ['Île-de-France', 'North & East', 'South', 'West'] },
  { name: 'Germany', region: 'Europe', regions: ['North', 'West', 'Central', 'South', 'East'] },
  { name: 'Spain', region: 'Europe', regions: ['North', 'Central', 'Mediterranean', 'South'] },
  { name: 'India', region: 'South Asia', regions: ['North', 'West', 'South', 'East', 'Northeast'] },
  { name: 'Pakistan', region: 'South Asia', regions: ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan'] },
  { name: 'Japan', region: 'East Asia', regions: ['Kanto', 'Kansai', 'Chubu', 'Tohoku', 'Kyushu'] },
  { name: 'South Korea', region: 'East Asia', regions: ['Seoul Capital Area', 'Central', 'Honam', 'Yeongnam'] },
  { name: 'China', region: 'East Asia', regions: ['North', 'East', 'South', 'Southwest', 'Northwest'] },
  { name: 'United Arab Emirates', region: 'Middle East & Africa', regions: ['Abu Dhabi', 'Dubai', 'Sharjah', 'Northern Emirates'] },
  { name: 'South Africa', region: 'Middle East & Africa', regions: ['Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape'] },
  { name: 'Australia', region: 'Oceania', regions: ['New South Wales', 'Victoria', 'Queensland', 'Western Australia'] },
  { name: 'New Zealand', region: 'Oceania', regions: ['Northland', 'Auckland', 'Waikato', 'Canterbury', 'Otago'] },
];

export const goals: { id: Goal; label: string; note: string; detail: string }[] = [
  { id: 'strength', label: 'Build strength', note: 'More power, more recovery', detail: 'A little extra fuel and protein to support training and muscle repair.' },
  { id: 'loss', label: 'Lose weight', note: 'Steady, sustainable progress', detail: 'A gentle deficit that leaves room for energy, joy, and normal life.' },
  { id: 'gain', label: 'Gain weight', note: 'Nourish a bigger frame', detail: 'A comfortable surplus with easy-to-eat carbs and consistent protein.' },
];

export type PriorityItem = { label: string; reason: string };
export type PrioritySet = { label: string; items: PriorityItem[]; explanation: string };

export const priorities: Record<'teen' | 'young' | 'adult' | 'mature', PrioritySet> = {
  teen: {
    label: 'Growing years',
    items: [
      { label: 'Calcium', reason: 'Supports bone building during growth.' },
      { label: 'Iron', reason: 'Helps carry oxygen for school, sport, and everyday energy.' },
      { label: 'Vitamin D', reason: 'Helps the body absorb calcium and support immunity.' },
      { label: 'Fiber', reason: 'Keeps digestion steady as energy needs rise.' },
    ],
    explanation: 'Your body is still building bone and lean tissue, so calcium, iron, vitamin D, and regular fiber-rich foods get top billing.',
  },
  young: {
    label: 'Build your baseline',
    items: [
      { label: 'Magnesium', reason: 'Supports muscle and nerve function around training.' },
      { label: 'Vitamin D', reason: 'A common gap that supports bones, mood, and immunity.' },
      { label: 'Potassium', reason: 'Helps fluid balance and normal muscle function.' },
      { label: 'Omega-3s', reason: 'Adds heart-friendly fats to the weekly rhythm.' },
    ],
    explanation: 'In your 20s, the win is a dependable baseline: plenty of plants, healthy fats, potassium, and water to keep energy steady.',
  },
  adult: {
    label: 'Protect your energy',
    items: [
      { label: 'Fiber', reason: 'Supports fullness, digestion, and heart health.' },
      { label: 'Calcium', reason: 'Helps maintain bone strength over time.' },
      { label: 'Magnesium', reason: 'Supports energy metabolism and muscle function.' },
      { label: 'Omega-3s', reason: 'Keeps meals rich in unsaturated, heart-friendly fats.' },
    ],
    explanation: 'Between 30 and 50, fiber and mineral-rich foods support heart, bone, and metabolic health while omega-3s keep meals well-rounded.',
  },
  mature: {
    label: 'Strong for the long haul',
    items: [
      { label: 'Protein at meals', reason: 'The higher per-kg target supports muscle maintenance after 50.' },
      { label: 'Vitamin B12', reason: 'Supports blood and nerve health, with absorption sometimes changing with age.' },
      { label: 'Calcium', reason: 'Helps preserve bone strength alongside resistance work.' },
      { label: 'Vitamin D', reason: 'Works with calcium and supports muscle and bone function.' },
    ],
    explanation: 'After 50, spreading protein across the day and pairing it with calcium, vitamin D, and B12 helps support muscle and bone maintenance.',
  },
};

export function getPriorities(ageBand: keyof typeof priorities, gender: string) {
  const base = priorities[ageBand];
  if (gender !== 'female') return base;
  return {
    ...base,
    items: [
      ...base.items,
      { label: 'Iron', reason: 'Especially worth attention if you menstruate or have low-iron meals.' },
    ].slice(0, 5),
    explanation: `${base.explanation} If you menstruate, iron-rich foods deserve an extra look because iron needs can be higher.`,
  };
}

export const sampleDays: Record<string, Record<Goal, { title: string; description: string }[]>> = {
  'North America': {
    strength: [
      { title: 'Egg, avocado & sourdough', description: 'Two eggs, cottage cheese, avocado, and seeded toast.' },
      { title: 'Turkey taco bowl', description: 'Seasoned turkey, brown rice, black beans, salsa, and greens.' },
      { title: 'Sheet-pan salmon supper', description: 'Salmon, roasted potatoes, broccoli, and a yogurt dill sauce.' },
      { title: 'Peanut butter yogurt cup', description: 'Greek yogurt, berries, oats, and a spoon of peanut butter.' },
    ],
    loss: [
      { title: 'Berry oat yogurt bowl', description: 'Greek yogurt, berries, oats, and cinnamon.' },
      { title: 'Chicken crunch salad', description: 'Chicken, crunchy vegetables, chickpeas, and a lemon dressing.' },
      { title: 'Chili-lime cod plate', description: 'Cod, roasted sweet potato, slaw, and lime.' },
      { title: 'Apple with cheddar', description: 'A crisp apple with a few slices of sharp cheddar.' },
    ],
    gain: [
      { title: 'Loaded breakfast burrito', description: 'Eggs, potato, beans, cheese, and avocado in a warm tortilla.' },
      { title: 'Chicken pesto pasta', description: 'Pasta, chicken, pesto, tomatoes, and parmesan.' },
      { title: 'Maple salmon rice plate', description: 'Salmon, jasmine rice, edamame, and roasted vegetables.' },
      { title: 'Banana oat shake', description: 'Milk, banana, oats, cocoa, and nut butter blended smooth.' },
    ],
  },
  'Latin America': {
    strength: [
      { title: 'Huevos rancheros plate', description: 'Eggs, black beans, corn tortillas, avocado, and fresh salsa.' },
      { title: 'Chicken arroz bowl', description: 'Garlic chicken, rice, beans, pico de gallo, and plantain.' },
      { title: 'Moqueca-style fish', description: 'White fish in coconut tomato broth with rice and greens.' },
      { title: 'Yogurt with papaya & oats', description: 'Thick yogurt, papaya, oats, and toasted seeds.' },
    ],
    loss: [
      { title: 'Papaya chia yogurt', description: 'Yogurt, papaya, chia seeds, lime, and a little granola.' },
      { title: 'Citrus chicken salad', description: 'Grilled chicken, greens, corn, avocado, and orange dressing.' },
      { title: 'Fish, beans & bright slaw', description: 'Grilled fish, black beans, cabbage slaw, and lime.' },
      { title: 'Guava and queso', description: 'A small sweet-savory bite of guava paste and fresh cheese.' },
    ],
    gain: [
      { title: 'Arepa with eggs & cheese', description: 'Warm corn arepa filled with eggs, cheese, and avocado.' },
      { title: 'Beef picadillo rice plate', description: 'Savory beef, rice, beans, and roasted vegetables.' },
      { title: 'Chicken enchiladas', description: 'Corn tortillas, chicken, salsa verde, crema, and rice.' },
      { title: 'Mango-cashew smoothie', description: 'Mango, milk, oats, cashews, and yogurt.' },
    ],
  },
  Europe: {
    strength: [
      { title: 'Skyr, rye & berry plate', description: 'Skyr, rye bread, berries, honey, and pumpkin seeds.' },
      { title: 'Herby chicken grain bowl', description: 'Chicken, farro, roasted peppers, greens, and feta.' },
      { title: 'Mediterranean cod dinner', description: 'Cod, potatoes, white beans, tomatoes, and olive oil.' },
      { title: 'Quark with pear & walnuts', description: 'Quark, ripe pear, walnuts, and cinnamon.' },
    ],
    loss: [
      { title: 'Skyr, rye & berries', description: 'Skyr, rye crispbread, berries, and a few pumpkin seeds.' },
      { title: 'Warm lentil salad', description: 'Lentils, greens, roasted vegetables, egg, and mustard dressing.' },
      { title: 'Herbed fish & potatoes', description: 'White fish, new potatoes, peas, and lemon.' },
      { title: 'Pear with walnuts', description: 'A ripe pear and a small handful of walnuts.' },
    ],
    gain: [
      { title: 'Butter toast & soft eggs', description: 'Rye toast, eggs, smoked salmon, and cottage cheese.' },
      { title: 'Pesto gnocchi with chicken', description: 'Gnocchi, chicken, pesto, tomatoes, and parmesan.' },
      { title: 'Lamb, couscous & yogurt', description: 'Spiced lamb, couscous, roasted vegetables, and yogurt.' },
      { title: 'Berry quark bowl', description: 'Quark, berries, oats, honey, and hazelnuts.' },
    ],
  },
  'South Asia': {
    strength: [
      { title: 'Masala omelet & roti', description: 'Masala omelet, roti, yogurt, and sliced fruit.' },
      { title: 'Chicken tikka rice bowl', description: 'Chicken tikka, basmati rice, dal, cucumber, and raita.' },
      { title: 'Paneer saag with naan', description: 'Paneer in greens, naan, lentils, and a crunchy salad.' },
      { title: 'Lassi & roasted chana', description: 'Unsweetened lassi with roasted chickpeas and fruit.' },
    ],
    loss: [
      { title: 'Vegetable poha', description: 'Flattened rice with peas, peanuts, vegetables, and lemon.' },
      { title: 'Tandoori chicken salad', description: 'Tandoori chicken, cucumber, greens, chickpeas, and mint yogurt.' },
      { title: 'Dal, roti & bhindi', description: 'Lentil dal, one roti, okra, and a fresh salad.' },
      { title: 'Chaat-inspired yogurt', description: 'Yogurt, fruit, puffed grains, mint, and roasted chana.' },
    ],
    gain: [
      { title: 'Stuffed paratha & eggs', description: 'Stuffed paratha, eggs, yogurt, and fruit.' },
      { title: 'Chicken biryani plate', description: 'Chicken biryani, dal, cucumber raita, and vegetables.' },
      { title: 'Paneer curry with rice', description: 'Paneer curry, rice, naan, and a tomato-cucumber salad.' },
      { title: 'Mango lassi shake', description: 'Mango, yogurt, milk, oats, and cashews.' },
    ],
  },
  'East Asia': {
    strength: [
      { title: 'Miso eggs & rice', description: 'Eggs, rice, miso soup, edamame, and seasonal fruit.' },
      { title: 'Chicken soba set', description: 'Chicken soba, tofu, greens, and sesame dressing.' },
      { title: 'Salmon donburi', description: 'Salmon, rice, avocado, cucumber, and miso vegetables.' },
      { title: 'Soy yogurt & fruit', description: 'Soy yogurt, banana, berries, and roasted soy nuts.' },
    ],
    loss: [
      { title: 'Savory oats & egg', description: 'Oats with greens, soft egg, scallions, and sesame.' },
      { title: 'Chicken soba salad', description: 'Soba, chicken, cabbage, edamame, and ginger dressing.' },
      { title: 'Tofu, rice & greens', description: 'Tofu, a modest rice serving, mushrooms, greens, and miso broth.' },
      { title: 'Mandarin with soy nuts', description: 'A mandarin and a small handful of roasted soy nuts.' },
    ],
    gain: [
      { title: 'Salmon rice breakfast', description: 'Salmon, rice, egg, miso soup, and pickled vegetables.' },
      { title: 'Beef bulgogi noodles', description: 'Bulgogi beef, noodles, mushrooms, and sesame greens.' },
      { title: 'Tofu curry rice', description: 'Tofu curry, rice, edamame, and cucumber salad.' },
      { title: 'Banana soy smoothie', description: 'Soy milk, banana, oats, tofu, and sesame paste.' },
    ],
  },
  'Middle East & Africa': {
    strength: [
      { title: 'Shakshuka & flatbread', description: 'Eggs in spiced tomato sauce, flatbread, labneh, and fruit.' },
      { title: 'Chicken shawarma plate', description: 'Chicken shawarma, couscous, hummus, and chopped salad.' },
      { title: 'Lentil stew with fish', description: 'Spiced lentils, grilled fish, rice, and greens.' },
      { title: 'Dates with tahini yogurt', description: 'Yogurt, dates, tahini, and sesame seeds.' },
    ],
    loss: [
      { title: 'Labneh, egg & flatbread', description: 'Labneh, boiled egg, a small flatbread, cucumber, and herbs.' },
      { title: 'Chickpea tahini salad', description: 'Chickpeas, greens, roasted vegetables, and tahini lemon dressing.' },
      { title: 'Berbere fish plate', description: 'Spiced fish, lentils, greens, and a small grain serving.' },
      { title: 'Orange with pistachios', description: 'A juicy orange and a few pistachios.' },
    ],
    gain: [
      { title: 'Ful, eggs & pita', description: 'Ful medames, eggs, pita, tahini, and tomatoes.' },
      { title: 'Chicken couscous bowl', description: 'Chicken, couscous, chickpeas, vegetables, and yogurt.' },
      { title: 'Beef kofta & rice', description: 'Kofta, rice, hummus, flatbread, and a chopped salad.' },
      { title: 'Date-banana smoothie', description: 'Milk, dates, banana, oats, tahini, and yogurt.' },
    ],
  },
  Oceania: {
    strength: [
      { title: 'Vegemite toast & eggs', description: 'Eggs, sourdough, avocado, tomato, and cottage cheese.' },
      { title: 'Chicken grain salad', description: 'Chicken, quinoa, roasted pumpkin, greens, and feta.' },
      { title: 'Barramundi rice plate', description: 'Barramundi, rice, greens, edamame, and lemon yogurt.' },
      { title: 'Berry yogurt crunch', description: 'Greek yogurt, berries, oats, and macadamias.' },
    ],
    loss: [
      { title: 'Avocado egg toast', description: 'Sourdough, poached egg, avocado, tomato, and fruit.' },
      { title: 'Chicken quinoa salad', description: 'Chicken, quinoa, greens, pumpkin, and lemon dressing.' },
      { title: 'Fish, greens & kumara', description: 'White fish, greens, a small sweet potato, and yogurt sauce.' },
      { title: 'Kiwi with macadamias', description: 'Fresh kiwi fruit with a few macadamias.' },
    ],
    gain: [
      { title: 'Ricotta banana toast', description: 'Sourdough, ricotta, banana, honey, and seeds.' },
      { title: 'Chicken pesto pasta', description: 'Pasta, chicken, pesto, spinach, and parmesan.' },
      { title: 'Salmon kumara plate', description: 'Salmon, kumara, quinoa, greens, and avocado.' },
      { title: 'Milo-style oat shake', description: 'Milk, banana, oats, cocoa, yogurt, and nut butter.' },
    ],
  },
};

export const locationOverrides: Record<string, Record<Goal, { title: string; description: string }[]>> = {
  'India:South': {
    strength: [
      { title: 'Idli, sambar & eggs', description: 'Steamed idli, lentil-rich sambar, eggs, and coconut chutney.' },
      { title: 'Chicken rice with cucumber', description: 'South Indian spiced chicken, rice, rasam, and cucumber salad.' },
      { title: 'Fish curry & red rice', description: 'Kerala-style fish curry, red rice, vegetables, and curd.' },
      { title: 'Ragi malt & roasted chana', description: 'Ragi malt, milk, banana, and roasted chickpeas.' },
    ],
    loss: [
      { title: 'Vegetable ragi dosa', description: 'Ragi dosa, sambar, tomato chutney, and a boiled egg.' },
      { title: 'Fish curry lunch bowl', description: 'Kerala-style fish curry, red rice, greens, and cucumber.' },
      { title: 'Dal, poriyal & curd', description: 'Lentils, vegetable poriyal, a small rice serving, and curd.' },
      { title: 'Papaya with roasted chana', description: 'Fresh papaya, roasted chickpeas, and a squeeze of lime.' },
    ],
    gain: [
      { title: 'Idli, eggs & peanut chutney', description: 'Idli, eggs, peanut chutney, sambar, and fruit.' },
      { title: 'Chicken biryani & raita', description: 'Chicken biryani, dal, cucumber raita, and vegetables.' },
      { title: 'Fish curry, appam & veg', description: 'Fish curry, appam, vegetable thoran, and curd.' },
      { title: 'Mango lassi with ragi', description: 'Mango, yogurt, milk, ragi, oats, and cashews.' },
    ],
  },
  'United States:South': {
    strength: [
      { title: 'Eggs, grits & berries', description: 'Eggs, cottage cheese, grits, berries, and whole-grain toast.' },
      { title: 'Chicken, beans & cornbread', description: 'Roast chicken, black beans, greens, and a piece of cornbread.' },
      { title: 'Salmon, rice & greens', description: 'Salmon, rice, roasted vegetables, and yogurt sauce.' },
      { title: 'Peanut butter yogurt cup', description: 'Greek yogurt, berries, oats, and peanut butter.' },
    ],
    loss: [
      { title: 'Egg & avocado toast', description: 'Egg, avocado, whole-grain toast, and berries.' },
      { title: 'Chicken bean salad', description: 'Chicken, beans, greens, corn, and a lime dressing.' },
      { title: 'Cajun fish & sweet potato', description: 'Cajun fish, roasted sweet potato, slaw, and greens.' },
      { title: 'Apple with cheddar', description: 'A crisp apple with a few slices of sharp cheddar.' },
    ],
    gain: [
      { title: 'Loaded breakfast burrito', description: 'Eggs, potato, beans, cheese, avocado, and a warm tortilla.' },
      { title: 'Chicken, beans & cornbread', description: 'Chicken, beans, rice, greens, and cornbread.' },
      { title: 'Salmon rice supper', description: 'Salmon, rice, edamame, vegetables, and avocado.' },
      { title: 'Banana oat shake', description: 'Milk, banana, oats, cocoa, and nut butter.' },
    ],
  },
};

export const activityNote = 'Estimate uses a lightly active baseline: normal daily movement plus roughly 2–3 training sessions weekly.';