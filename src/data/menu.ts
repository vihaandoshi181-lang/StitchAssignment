import type { AddonOption, MenuCategoryId, MenuItem, SizeOption } from '../types';

export const IMAGES = {
  heroSpread:
    'https://lh3.googleusercontent.com/aida/ALJJyrCxxRjX0FsXk9IuIrzd2xfjjhIf0nby4uXcCYNXd6_nEAXwC0HUgMKkrBmZwvH6edUO0VvKLRL_2cIGesq-wxgj5LSM8pAF2F0T_-DsfXf2ipOhCL1YRDIPE8gLNgkYz2Y4kTc2ILRjQiss-GUsId0DcXGW1ebBVRSG_1FKhdydwgwUf7fVgG8YHSegY1cUHfy5P607Kt6v3SVL642E95YztVdrVO35GdyEBYqHyH2l5lbWid-mZpfmRQyN6Q',
  lifestyleEatingBowl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBOhs7_E5C6ZlAyywP4pV6VF0VkdYS_Qyxmb98egD3rGsWQFbBwMPzX1d_aEcMel0n9ZJjvk3Ka3J67IcO2dM98tIL9CHYNZlq4S8gfpYSXHGIqGgXy-s5Y-3vJClUL1X_-F2a8nJ5UFOzPDye6KRQXzx2i-cP26bOtxQq8-212gjH2ifAoqXK8Vx2zCmzivIbQaHE7ItGIwRthY_Ha9C7-PnygxJyW3J2h7HqtEtq3MndOcz_tPsIeado_u6ZgOTI',
  featuredFruitBowl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDwD4skI03pDptsbXoUhSNRbThBTuTQP8pr5jn3El9L94gCxvAUgG8OVo1z7tadpyxcbbOayrJNYB5ChMgtlNks7LK3BWLTmEGB7h7tzUMnM81IV0_NzVaxkpyvkwEQnACg-bKbz1ZpxTg2XCelLX-PC8tiv_vp0Sn9YeilfPI2As1PNxSKhSyh6WZUeX49CyYMFhc2g265F4sIsA443uo1GNrKt5-KAnqmmAJuueTgGSaMiVkpwworLX0J0pk',
  featuredColdJuice:
    'https://lh3.googleusercontent.com/aida/ALJJyrApuovIPasSowr66YjiWLUFMNlJvFljjt3ilY7zr8v3aceYhYE4TUbljqJd43qfvAUZaKdBNpoTJLG5zrcKRjFd0X6hoAzfEXXTmv9a9L7GtDvyKdcA16J1yIzScbq8RJxhuX8EF-Zkua7GcfFwevuXUBRaex35y7tTytJFXxu0pzemuw46ZKjttk-h96cbi1rJCljmHfwAY24FqEmX1TPTWuDQHFW_yY_BSPr1cJIj-hsG59a5K7Othqz538c',
  featuredSproutsBowl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCtnyOz907DVq9xm0NR428N1qFkSN3-uakk12LBpiLcHNc8XbL12G8pt3V5KHCVHmO3cCSzR6c2CM2qEfU-EUt1yMccdW6BwBKMFisI1CHUWdiXIeO5kg4Jdfh00UPtP0ov094IUdQYiVLzfrz33GbmNy2llisKp0a-5IhGvwsebVqbWGDMK-ajNiKf5GWmpXOnU1Ke0ayt906A6CHcnuyCuhozcE0dUI_P34-UeYYLXPmhTYEFK9Zl_gZzOwtH-Sc',
  featuredPostWorkout:
    'https://lh3.googleusercontent.com/aida/ALJJyrDgp6Kke9y3O0xPkQ9xVrtrpeSHx0dVJV4pJURKcvGSVNL9jpZkcoXd4e_MHSCuM8RdCt38iSMEu0Kwlj_UBlQOvizV7x7Bkpgaioj1ey1dZG2u8Ikm-36QGZdjqoGD6n5n96y_cWeIJCFA_7p_q0nRDG2qLP4oi8CeYqMDuNWZf2lyRLxPRqnoem-0BrXxS0tNYKNvL5METPZwwHARrmv8Vhu4iVALHJfGpOxXf4JJTUcHuTj9rp42gNFT86Yrzg',
  featuredSeasonalBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrCOh1Q7LFDQk0DsicdvUhFx-GcSnfFTWmnVqIYNUkuM26o93hlhEOiojmN6HgdE2G-x1bgWWDRevtuJdN9LmRTFPQsqSwljtYH06lCVffRmxwnBsv5EapPcpFvU3feGz0pRF6EX6g6FF2d1AGKES3-_5iFOX2_mwpdDy06LQeJYkC3HrQtxnNyQ9hkHE1D1sMPb2AHFPrnc_McTOwmHOnDgNocrUDVhYsjQTs6qWWf2d5mmkKxhcrvrc2NwafGNzhM',
  fruitCollageVariety:
    'https://lh3.googleusercontent.com/aida/ALJJyrDeKFIMZDbol4Vc9zQFX6hilWh2UskRqVl3-IBRTA7C0wDR3NumFuZja2ZsE-k3OK6iyfcaoFyJA-F_rfTWBNptieXYC7s7x_c1bXeIufJJBHHMSFaLAyRZVW6pZnmhnLGdNYVYn08s45X_ewhmdp3xtaNRXmDBFPF5lR1I6yQ59rJIzfrj3bUzOiWJfPleLFmLY_nnd6N-2SVs8jf-ACo7Eek0-AVXXfeyKajoNoZJCQmPZj-sOG37XZEN6ZFmn9c',
  finalCtaPlatter:
    'https://lh3.googleusercontent.com/aida/ALJJyrAJI1qmMQOampcI0j4-XIjD0U_It9uftwWdVkd3nkF2Y9nVyuy0bHDbU0Rv_oMWzb5dOTReXeRbcAX-cmAf6idf9grt1WtwC3g9Te-Lyl-P5iM-8oM04DGDrQu99Nm1yQQuYongbYnnlICzYz17Qp4prKFzrRvZWlSi2SXtrRVvUlRsQ7uJxBsQbSqQONAVWLwABpOiIyEhW2xdLA_3yvGAE7oROy8ePPIAypOS1RXjPdkdmf7b6T-iIsWYMQ',
  brandStoryPrep:
    'https://lh3.googleusercontent.com/aida/ALJJyrA6226hgp8SLXWGkdJVSJ-t89kDgPxdJQhti8VcruTMAJhNPUvltMqdSevIWWenKT6RhlWlyMhWwLPtMgn2hTlD6MjmCjwozUY0vMmh_mrY0-lsPFCYgaUcEVCjqMDegRlnU1XWFvoTZA5SPbQMrZXpGxBwGH5Zw_shef9brJHmbPWUGdCp9naYJBNh8hAF5ONEilzFrudHZoZzbeFZdKsS4HBByTI4B3wgz3UZhz8gEZEWIE1d-2Q4lD9q',
} as const;

export const CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All Menu' },
  { id: 'fresh-fruits', label: 'Fresh Fruits' },
  { id: 'bowls', label: 'Fruit Bowls' },
  { id: 'salads', label: 'Fruit Salads' },
  { id: 'juices', label: 'Fresh Juices' },
  { id: 'sprouts', label: 'Sprouts' },
  { id: 'platters', label: 'Healthy Platters' },
  { id: 'post-workout', label: 'Post Workout' },
  { id: 'seasonal', label: 'Seasonal Specials' },
];

const BOWL_SIZES: SizeOption[] = [
  { id: 'regular', label: 'Regular (300 g)', priceDelta: 0 },
  { id: 'large', label: 'Large (450 g)', priceDelta: 80 },
];

const JUICE_SIZES: SizeOption[] = [
  { id: '300ml', label: '300 ml Glass Bottle', priceDelta: 0 },
  { id: '500ml', label: '500 ml Glass Bottle', priceDelta: 65 },
];

const PLATTER_SIZES: SizeOption[] = [
  { id: 'solo', label: 'Standard', priceDelta: 0 },
  { id: 'share', label: 'Sharing Size (2x)', priceDelta: 220 },
];

const FRUIT_BOX_SIZES: SizeOption[] = [
  { id: '250g', label: '250 g Pack', priceDelta: 0 },
  { id: '500g', label: '500 g Pack', priceDelta: 110 },
];

const BOWL_ADDONS: AddonOption[] = [
  { id: 'chia', label: 'Toasted Chia Seeds', price: 25 },
  { id: 'honey', label: 'Raw Wild Honey', price: 30 },
  { id: 'mint-lime', label: 'Fresh Mint & Lime', price: 15 },
  { id: 'yogurt', label: 'Greek Yogurt Scoop', price: 45 },
];

const JUICE_ADDONS: AddonOption[] = [
  { id: 'ginger', label: 'Ginger Shot', price: 20 },
  { id: 'mint', label: 'Crushed Fresh Mint', price: 15 },
  { id: 'chia-juice', label: 'Soaked Sabja / Chia', price: 25 },
];

const SPROUTS_ADDONS: AddonOption[] = [
  { id: 'chaat', label: 'Roasted Jeera & Lime', price: 15 },
  { id: 'paneer', label: 'Fresh Paneer Cubes', price: 50 },
  { id: 'pomegranate-extra', label: 'Extra Pomegranate', price: 35 },
];

export const MENU_ITEMS: MenuItem[] = [
  // Featured Bowls
  {
    id: 'fresh-fruit-bowl',
    name: 'Fresh Fruit Bowl',
    category: 'bowls',
    categoryLabel: 'Fruit Bowls',
    price: 220,
    description:
      'Watermelon, pineapple, mango, kiwi, strawberry & pomegranate — hand-cut fresh and sealed chilled.',
    ingredients: ['Watermelon', 'Pineapple', 'Alphonso Mango', 'Kiwi', 'Strawberry', 'Pomegranate'],
    servingInfo: '300 g ready-to-eat bowl',
    image: IMAGES.featuredFruitBowl,
    featured: true,
    tag: 'Bestseller',
    sizes: BOWL_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'tropical-glow-bowl',
    name: 'Tropical Glow Bowl',
    category: 'bowls',
    categoryLabel: 'Fruit Bowls',
    price: 210,
    description: 'Sweet papaya, golden pineapple, muskmelon, and Alphonso mango cubes finished with lime zest.',
    ingredients: ['Papaya', 'Pineapple', 'Muskmelon', 'Mango', 'Lime'],
    servingInfo: '300 g ready-to-eat bowl',
    image: IMAGES.lifestyleEatingBowl,
    sizes: BOWL_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'berry-melon-bowl',
    name: 'Berry & Melon Bowl',
    category: 'bowls',
    categoryLabel: 'Fruit Bowls',
    price: 240,
    description: 'Hydrating red watermelon paired with strawberries, black grapes, and ruby pomegranate pearls.',
    ingredients: ['Watermelon', 'Strawberries', 'Black Grapes', 'Pomegranate'],
    servingInfo: '300 g ready-to-eat bowl',
    image: IMAGES.featuredSeasonalBox,
    sizes: BOWL_SIZES,
    addons: BOWL_ADDONS,
  },

  // Fresh Juices
  {
    id: 'cold-pressed-classic',
    name: 'Fresh Cold-Pressed Juice',
    category: 'juices',
    categoryLabel: 'Fresh Juices',
    price: 140,
    description: '300 ml chilled glass bottles. Zero added sugar, zero added water — pure fruit pressed to order.',
    ingredients: ['Seasonal Citrus', 'Pomegranate', 'Pineapple'],
    servingInfo: '300 ml chilled glass bottle',
    image: IMAGES.featuredColdJuice,
    featured: true,
    tag: 'Zero Sugar',
    sizes: JUICE_SIZES,
    addons: JUICE_ADDONS,
  },
  {
    id: 'valencia-orange',
    name: 'Valencia Orange',
    category: 'juices',
    categoryLabel: 'Fresh Juices',
    price: 130,
    description: 'Bright, naturally sweet Valencia oranges cold-pressed straight into chilled transparent glass.',
    ingredients: ['Valencia Oranges'],
    servingInfo: '300 ml glass bottle',
    image: IMAGES.featuredColdJuice,
    sizes: JUICE_SIZES,
    addons: JUICE_ADDONS,
  },
  {
    id: 'ruby-pomegranate',
    name: 'Ruby Pomegranate',
    category: 'juices',
    categoryLabel: 'Fresh Juices',
    price: 160,
    description: '100% pure freshly shelled pomegranate arils pressed for a deep, antioxidant-rich pour.',
    ingredients: ['Pomegranate'],
    servingInfo: '300 ml glass bottle',
    image: IMAGES.featuredColdJuice,
    sizes: JUICE_SIZES,
    addons: JUICE_ADDONS,
  },
  {
    id: 'sweet-mosambi',
    name: 'Sweet Mosambi',
    category: 'juices',
    categoryLabel: 'Fresh Juices',
    price: 120,
    description: 'Gentle, crisp sweet lime juice — clean, refreshing, and hydrating any hour of the day.',
    ingredients: ['Sweet Lime (Mosambi)'],
    servingInfo: '300 ml glass bottle',
    image: IMAGES.featuredColdJuice,
    sizes: JUICE_SIZES,
    addons: JUICE_ADDONS,
  },
  {
    id: 'watermelon-mint',
    name: 'Watermelon Mint',
    category: 'juices',
    categoryLabel: 'Fresh Juices',
    price: 110,
    description: 'Chilled ripe watermelon pressed with garden mint leaves for an instant cooling lift.',
    ingredients: ['Watermelon', 'Fresh Mint'],
    servingInfo: '300 ml glass bottle',
    image: IMAGES.featuredColdJuice,
    sizes: JUICE_SIZES,
    addons: JUICE_ADDONS,
  },
  {
    id: 'golden-pineapple',
    name: 'Golden Pineapple',
    category: 'juices',
    categoryLabel: 'Fresh Juices',
    price: 130,
    description: 'Tangy-sweet golden pineapple cold-pressed with zero dilution or preservatives.',
    ingredients: ['Golden Pineapple'],
    servingInfo: '300 ml glass bottle',
    image: IMAGES.featuredColdJuice,
    sizes: JUICE_SIZES,
    addons: JUICE_ADDONS,
  },
  {
    id: 'mixed-fruit-juice',
    name: 'Mixed Fruit',
    category: 'juices',
    categoryLabel: 'Fresh Juices',
    price: 150,
    description: 'A balanced house blend of orange, pineapple, watermelon, and pomegranate.',
    ingredients: ['Orange', 'Pineapple', 'Watermelon', 'Pomegranate'],
    servingInfo: '300 ml glass bottle',
    image: IMAGES.featuredColdJuice,
    sizes: JUICE_SIZES,
    addons: JUICE_ADDONS,
  },

  // Sprouts
  {
    id: 'sprouts-crunch-bowl',
    name: 'Sprouts Crunch Bowl',
    category: 'sprouts',
    categoryLabel: 'Sprouts',
    price: 160,
    description: 'Moong sprouts, crisp cucumber, ruby pomegranate, and fresh lime — light and protein-rich.',
    ingredients: ['Green Moong Sprouts', 'Cucumber', 'Pomegranate', 'Fresh Lime'],
    servingInfo: '280 g fresh bowl',
    image: IMAGES.featuredSproutsBowl,
    featured: true,
    tag: 'High Protein',
    sizes: BOWL_SIZES,
    addons: SPROUTS_ADDONS,
  },
  {
    id: 'zesty-moong-matki',
    name: 'Zesty Moong & Matki Bowl',
    category: 'sprouts',
    categoryLabel: 'Sprouts',
    price: 175,
    description: 'Sprouted moong and matki tossed with diced tomato, sweet corn, coriander, and lime.',
    ingredients: ['Moong Sprouts', 'Matki', 'Tomato', 'Sweet Corn', 'Coriander', 'Lime'],
    servingInfo: '280 g fresh bowl',
    image: IMAGES.featuredSproutsBowl,
    sizes: BOWL_SIZES,
    addons: SPROUTS_ADDONS,
  },

  // Post Workout & Platters
  {
    id: 'post-workout-platter',
    name: 'Post Workout Platter',
    category: 'post-workout',
    categoryLabel: 'Post Workout',
    price: 280,
    description: 'Banana, berries, sprouts & chilled watermelon cubes curated for clean post-training recovery.',
    ingredients: ['Banana', 'Mixed Berries', 'Moong Sprouts', 'Watermelon Cubes'],
    servingInfo: '450 g recovery platter',
    image: IMAGES.featuredPostWorkout,
    featured: true,
    tag: 'Recovery Fuel',
    sizes: PLATTER_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'sunrise-fruit-juice',
    name: 'Sunrise Fruit & Juice',
    category: 'platters',
    categoryLabel: 'Healthy Platters',
    price: 290,
    description: 'Bright citrus, papaya, and chilled Valencia orange juice to start your morning feeling light.',
    ingredients: ['Citrus Segments', 'Papaya', 'Pineapple', 'Valencia Orange Juice (300 ml)'],
    servingInfo: 'Platter + 300 ml glass bottle',
    image: IMAGES.heroSpread,
    tag: 'Morning Boost',
    sizes: PLATTER_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'desk-refresh-box',
    name: 'Desk Refresh Box',
    category: 'platters',
    categoryLabel: 'Healthy Platters',
    price: 230,
    description: 'Easy, mess-free fruit cubes and crunchy sprouts packed neatly for busy workdays.',
    ingredients: ['Apple Cubes', 'Pineapple', 'Grapes', 'Moong Sprouts'],
    servingInfo: '350 g office box',
    image: IMAGES.brandStoryPrep,
    tag: 'Office Break',
    sizes: PLATTER_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'everyday-greens-fruit',
    name: 'Everyday Greens & Fruit',
    category: 'platters',
    categoryLabel: 'Healthy Platters',
    price: 245,
    description: 'Simple, hydrating melon, crisp apple, cucumber, and pomegranate for a clean midday meal.',
    ingredients: ['Muskmelon', 'Green Apple', 'Cucumber', 'Pomegranate'],
    servingInfo: '350 g platter',
    image: IMAGES.featuredFruitBowl,
    tag: 'Light & Fresh',
    sizes: PLATTER_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'the-gathering-platter',
    name: 'The Gathering Platter',
    category: 'platters',
    categoryLabel: 'Healthy Platters',
    price: 680,
    description:
      'A generous curated selection of seasonal fruits, berries, and chilled juices built for friends, teams, and family tables.',
    ingredients: ['Seasonal Cut Fruits', 'Berries', 'Dragon Fruit', 'Kiwi', '2 Chilled Juices'],
    servingInfo: 'Serves 3–4 people',
    image: IMAGES.finalCtaPlatter,
    tag: 'Sharing Platter',
    sizes: [
      { id: 'medium', label: 'Serves 3–4', priceDelta: 0 },
      { id: 'party', label: 'Serves 6–8', priceDelta: 520 },
    ],
    addons: BOWL_ADDONS,
  },

  // Seasonal Specials
  {
    id: 'seasonal-fruit-box',
    name: 'Seasonal Fruit Box',
    category: 'seasonal',
    categoryLabel: 'Seasonal Specials',
    price: 250,
    description: 'Alphonso mango, pink dragon fruit, kiwi & berries — peak-season picks hand-selected each morning.',
    ingredients: ['Alphonso Mango', 'Pink Dragon Fruit', 'Kiwi', 'Seasonal Berries'],
    servingInfo: '320 g seasonal box',
    image: IMAGES.featuredSeasonalBox,
    featured: true,
    tag: 'Seasonal Pick',
    sizes: BOWL_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'alphonso-reserve-box',
    name: 'Alphonso Reserve Cubes',
    category: 'seasonal',
    categoryLabel: 'Seasonal Specials',
    price: 270,
    description: 'Sun-ripened Ratnagiri Alphonso mangoes, peeled and cubed clean for effortless indulgence.',
    ingredients: ['Ratnagiri Alphonso Mango'],
    servingInfo: '250 g chilled cubes',
    image: IMAGES.fruitCollageVariety,
    tag: 'Limited Season',
    sizes: FRUIT_BOX_SIZES,
    addons: BOWL_ADDONS,
  },

  // Fresh Fruits (Cut Packs)
  {
    id: 'watermelon-cubes-pack',
    name: 'Chilled Watermelon Cubes',
    category: 'fresh-fruits',
    categoryLabel: 'Fresh Fruits',
    price: 110,
    description: 'Seed-trimmed sweet red watermelon, washed and hand-cut into bite-sized cubes.',
    ingredients: ['Red Watermelon'],
    servingInfo: '250 g cut pack',
    image: IMAGES.fruitCollageVariety,
    sizes: FRUIT_BOX_SIZES,
    addons: [{ id: 'mint-lime', label: 'Fresh Mint & Lime', price: 15 }],
  },
  {
    id: 'pomegranate-pearls-cup',
    name: 'Fresh Pomegranate Arils',
    category: 'fresh-fruits',
    categoryLabel: 'Fresh Fruits',
    price: 145,
    description: 'Crisp ruby pomegranate pearls shelled fresh daily so you never have to peel one yourself.',
    ingredients: ['Ruby Pomegranate'],
    servingInfo: '200 g sealed cup',
    image: IMAGES.fruitCollageVariety,
    sizes: FRUIT_BOX_SIZES,
    addons: [{ id: 'chaat', label: 'Roasted Jeera & Lime', price: 15 }],
  },
  {
    id: 'dragon-kiwi-duo',
    name: 'Dragon Fruit & Kiwi Cut',
    category: 'fresh-fruits',
    categoryLabel: 'Fresh Fruits',
    price: 195,
    description: 'Vibrant pink dragon fruit paired with tangy green kiwi slices for a bright everyday snack.',
    ingredients: ['Pink Dragon Fruit', 'Green Kiwi'],
    servingInfo: '250 g cut pack',
    image: IMAGES.featuredSeasonalBox,
    sizes: FRUIT_BOX_SIZES,
    addons: BOWL_ADDONS,
  },

  // Fruit Salads
  {
    id: 'citrus-mint-salad',
    name: 'Citrus Mint Fruit Salad',
    category: 'salads',
    categoryLabel: 'Fruit Salads',
    price: 190,
    description: 'Supremed orange, sweet lime, pomegranate, and apple tossed lightly with fresh mint and lime.',
    ingredients: ['Valencia Orange', 'Sweet Lime', 'Apple', 'Pomegranate', 'Mint'],
    servingInfo: '300 g salad bowl',
    image: IMAGES.featuredFruitBowl,
    sizes: BOWL_SIZES,
    addons: BOWL_ADDONS,
  },
  {
    id: 'orchard-crunch-salad',
    name: 'Orchard Crunch Salad',
    category: 'salads',
    categoryLabel: 'Fruit Salads',
    price: 205,
    description: 'Crisp red apple, pear, green grapes, and roasted chia finished with a whisper of wild honey.',
    ingredients: ['Apple', 'Pear', 'Green Grapes', 'Chia Seeds', 'Wild Honey'],
    servingInfo: '300 g salad bowl',
    image: IMAGES.lifestyleEatingBowl,
    sizes: BOWL_SIZES,
    addons: BOWL_ADDONS,
  },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'FRESH FIRST',
    description: 'Fresh fruits and ingredients are at the heart of everything we make.',
    icon: 'leaf' as const,
  },
  {
    number: '02',
    title: 'CLEAN & CAREFUL',
    description: 'Food should not only taste good — it should be prepared with care and hygiene.',
    icon: 'shield' as const,
  },
  {
    number: '03',
    title: 'SIMPLE & HEALTHY',
    description: "Healthy food doesn't need to be complicated.",
    icon: 'sprout' as const,
  },
  {
    number: '04',
    title: 'MADE FOR YOUR DAY',
    description: "Morning, desk break, or post-workout — there's something ready for you.",
    icon: 'clock' as const,
  },
  {
    number: '05',
    title: 'RELIABLE FRESHNESS',
    description: 'Consistent quality you can count on every single day.',
    icon: 'check' as const,
  },
];

export const CONVENIENCE_STEPS = [
  {
    step: 'STEP 01',
    title: 'Fresh Fruit',
    description: 'Hand-picked ripe produce sourced every morning.',
  },
  {
    step: 'STEP 02',
    title: 'Prepared Cleanly',
    description: 'Triple-washed, peeled, and cut in a spotless kitchen.',
  },
  {
    step: 'STEP 03',
    title: 'Sealed & Packed',
    description: 'Hygienic food-grade bowls and chilled glass bottles.',
  },
  {
    step: 'STEP 04',
    title: 'Ready When You Are',
    description: 'Delivered fast to your gym, office, or doorstep.',
  },
];

export const TESTIMONIALS = [
  {
    quote: "The easiest way I've found to actually eat more fruit during the week.",
    name: 'Aarav',
    role: 'Product Designer',
  },
  {
    quote: 'Everything feels fresh and properly packed. The fruit bowls are so convenient.',
    name: 'Meera',
    role: 'College Student',
  },
  {
    quote: "Perfect after the gym when I don't want to prepare anything.",
    name: 'Rohan',
    role: 'Daily Runner',
  },
];
