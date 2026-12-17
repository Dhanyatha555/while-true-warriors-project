export const GAME_INFO = {
  title: 'Sprouts and Lands',
  tagline: 'Tiny sprouts, big magic, and five cheerful companions across ever-growing pixel lands.',
  developer: 'Mosslight Studio',
  genre: 'Cozy Pixel-Art Adventure',
  releaseDate: '24 February 2027',
  releaseTime: '3:30 PM IST',
  releaseIso: '2027-02-24T15:30:00+05:30',
  platforms: ['Steam', 'Epic Games Store'],
  price: 'Free',
  mode: 'Single Player',
};

export const PROMO_FRAMES = [
  {
    id: 'frame-1',
    src: './assets/promo/frame-1.webp',
    title: 'Golden Hour Garden',
    caption: 'Sunlit hills, glowing sprouts, and all five companions tending the meadow together.',
    timeOfDay: 'Sunset Meadow',
  },
  {
    id: 'frame-2',
    src: './assets/promo/frame-2.webp',
    title: 'Morning Brook & Giant Sprout',
    caption: 'Crisp morning trails beside the crystal stream where the ancient sprout reaches for the sky.',
    timeOfDay: 'Bright Morning',
  },
  {
    id: 'frame-3',
    src: './assets/promo/frame-3.webp',
    title: 'Starry Oak Gathering',
    caption: 'Fireflies drift beneath the crescent moon as the crew rests around newly planted shoots.',
    timeOfDay: 'Starry Twilight',
  },
  {
    id: 'frame-4',
    src: './assets/promo/frame-4.webp',
    title: 'Road to Windmill Ridge',
    caption: 'Backpacks ready, the five friends wander winding dirt paths toward sunlit hillside windmills.',
    timeOfDay: 'Afternoon Trail',
  },
];

export const CHARACTERS = [
  {
    id: 'lily',
    name: 'Lily',
    colorLabel: 'Pink',
    role: 'Gentle Meadow Gardener',
    favoriteTool: 'Copper Watering Can',
    favoritePlant: 'Dewdrop Sprout',
    accent: '#A35B70',
    accentSoft: '#F3D8C5',
    badgeBg: '#E8B5AC',
    description:
      'Cheerful and nurturing, Lily brings tender seedlings to life with patience and warm morning light. Wherever she waters, tiny hearts and blossoms soon follow.',
    quote: '"Every tiny leaf just needs a gentle drop of water and a little kindness!"',
    poses: {
      front: './assets/characters/lily-front.png',
      side: './assets/characters/lily-side.png',
      walk: './assets/characters/lily-walk.png',
    },
  },
  {
    id: 'bob',
    name: 'Bob',
    colorLabel: 'Light Blue',
    role: 'Curious Creek Pathfinder',
    favoriteTool: 'Woven Harvest Basket',
    favoritePlant: 'Skybulb Root',
    accent: '#577297',
    accentSoft: '#D6F1CD',
    badgeBg: '#99C5DE',
    description:
      'Always first across stepping stones, Bob gathers freshly sprouted harvests and charts quiet trails along clear streams and stone bridges.',
    quote: '"I found three new creek crossings and a basketful of crisp turnip sprouts!"',
    poses: {
      front: './assets/characters/bob-front.png',
      side: './assets/characters/bob-side.png',
      walk: './assets/characters/bob-walk.png',
    },
  },
  {
    id: 'bat',
    name: 'Bat',
    colorLabel: 'Black',
    role: 'Twilight Grove Keeper',
    favoriteTool: 'Moonlight Trowel',
    favoritePlant: 'Luminous Shroom',
    accent: '#4A588E',
    accentSoft: '#DDD5DE',
    badgeBg: '#BCAFDE',
    description:
      'Calm, observant, and fond of starry skies, Bat watches over glowing mushrooms and moonlit nurseries when twilight settles across the valley.',
    quote: '"Listen closely at dusk—the star spores hum right before they bloom."',
    poses: {
      front: './assets/characters/bat-front.png',
      side: './assets/characters/bat-side.png',
      walk: './assets/characters/bat-walk.png',
    },
  },
  {
    id: 'honey',
    name: 'Honey',
    colorLabel: 'Yellow',
    role: 'Sunny Soil Planter',
    favoriteTool: 'Garden Spade',
    favoritePlant: 'Sun Sprout',
    accent: '#BA7C54',
    accentSoft: '#F7EBAA',
    badgeBg: '#F2CF8C',
    description:
      'Bright as midday sunbeams, Honey loves digging cozy garden beds, planting rare Sun Sprouts, and cheering on every new green shoot.',
    quote: '"Warm dirt, sunny skies, and a fresh row of Sun Sprouts—best day ever!"',
    poses: {
      front: './assets/characters/honey-front.png',
      side: './assets/characters/honey-side.png',
      walk: './assets/characters/honey-walk.png',
    },
  },
  {
    id: 'twinkle',
    name: 'Twinkle',
    colorLabel: 'Rainbow',
    role: 'Lantern Wonder-Seeker',
    favoriteTool: 'Starlight Lantern',
    favoritePlant: 'Prism Seedling',
    accent: '#713970',
    accentSoft: '#EBD6E0',
    badgeBg: '#C89DD1',
    description:
      'A joyful spirit of all colors, Twinkle carries a warm lantern through misty clearings, awakening hidden forest magic and leading twilight gatherings.',
    quote: '"Follow the lantern glow—there is always a little wonder waiting past the bend!"',
    poses: {
      front: './assets/characters/twinkle-front.png',
      side: './assets/characters/twinkle-side.png',
      walk: './assets/characters/twinkle-walk.png',
    },
  },
];

export const KEY_FEATURES = [
  {
    id: 'whimsical-world',
    title: 'Whimsical Pixel World',
    subtitle: 'Hand-crafted living landscapes',
    description:
      'Wander through hand-crafted pixel landscapes filled with rolling hills, winding paths, leafy trees, mushrooms and beautiful natural lighting, from bright mornings to starry twilights.',
    image: './assets/environments/env-01.webp',
    tag: 'Morning to Starlight',
    accent: '#78A158',
  },
  {
    id: 'companion-cast',
    title: 'Charming Companion Cast',
    subtitle: 'Five colorful friends by your side',
    description:
      'Meet five distinct characters, each bringing their own lively charm to every outing and discovery.',
    image: './assets/promo/frame-3.webp',
    tag: 'Pink · Light Blue · Black · Yellow · Rainbow',
    accent: '#A35B70',
  },
  {
    id: 'grow-nurture',
    title: 'Grow & Nurture',
    subtitle: 'From tiny seeds to lush groves',
    description:
      'Plant, water and care for sprouting flora as tiny shoots blossom into lush groves and lively scenery.',
    image: './assets/gameplay/gameplay-02.webp',
    tag: 'Seed Select · Water · Blossom',
    accent: '#BA7C54',
  },
  {
    id: 'relaxed-exploration',
    title: 'Relaxed Exploration',
    subtitle: 'Unrushed cozy single-player pace',
    description:
      'Explore peaceful valleys, streams and open trails at your own pace, discovering the little wonders hidden throughout the world.',
    image: './assets/environments/env-04.webp',
    tag: 'No Timers · Cozy Pace',
    accent: '#577297',
  },
];

export const ENVIRONMENTS = [
  {
    id: 'env-01',
    name: 'Sunlit Meadow Crossing',
    biome: 'Heartland Valley',
    ambiance: 'Bright Morning · Gentle Breeze',
    image: './assets/environments/env-01.webp',
    description:
      'Where every journey begins. A crystal creek winds beneath the Lantern Oak, bordered by mossy stone walls, wild mushrooms, and terraced patches of young sprouts.',
    highlights: ['Lantern Oak landmark', 'Stepping-stone brook', 'Wild mushroom clusters'],
    palette: ['#78A158', '#C0D470', '#99C5DE', '#AA7959'],
  },
  {
    id: 'env-02',
    name: 'Starlit Glow Grove',
    biome: 'Bioluminescent Woodland',
    ambiance: 'Starry Night · Warm Lanterns',
    image: './assets/environments/env-02.webp',
    description:
      'High rope bridges link ancient trunks above terraced garden plots. When night falls, cyan and amber mushrooms illuminate winding stepping paths beside the quiet stream.',
    highlights: ['Canopy rope bridges', 'Glowing spiral sprouts', 'Moonlit garden terraces'],
    palette: ['#504086', '#766DAA', '#9BD4C3', '#EEBA77'],
  },
  {
    id: 'env-03',
    name: 'Windmill Terrace Valley',
    biome: 'Pastoral Highlands',
    ambiance: 'Golden Afternoon · Waterwheels',
    image: './assets/environments/env-03.webp',
    description:
      'Broad sunlit hillsides lined with neat vegetable beds, wooden waterwheels along cascading streams, a mossy-roofed garden shed, and an old stone windmill on the ridge.',
    highlights: ['Hillside stone windmill', 'Spinning creek waterwheels', 'Terraced crop gardens'],
    palette: ['#A4C263', '#D4C169', '#7BA6B4', '#B68962'],
  },
  {
    id: 'env-04',
    name: 'Twilight Willow Lake',
    biome: 'Crescent Shores',
    ambiance: 'Dusk Reflection · Fireflies',
    image: './assets/environments/env-04.webp',
    description:
      'A serene mirror lake fed by a distant cliffside waterfall. Drift past lily pads from the wooden dock toward the lantern-hung willow island as twilight paints the water.',
    highlights: ['Weeping willow island', 'Wooden pier & rowboat', 'Distant cliff waterfall'],
    palette: ['#5C4E92', '#D99A9A', '#6E967C', '#F2CF8C'],
  },
];

export const GAMEPLAY_SCREENSHOTS = [
  {
    id: 'gameplay-01',
    title: 'Tending & Watering Quests',
    scene: 'Meadow Trail · Lv. 4',
    image: './assets/gameplay/gameplay-01.webp',
    caption:
      'Guide Lily and Bob along grassy cliffside paths, accept quests like "Sprout 3 Seedlings", and tap glowing garden beds to water your thriving shoots.',
    highlights: ['Tap-to-water interactions', 'Companion helper carrying sprouts', 'Quest tracker & tool hotbar'],
  },
  {
    id: 'gameplay-02',
    title: 'Seed Select & Rare Blooms',
    scene: 'Sunlit Garden Plot · Lv. 6',
    image: './assets/gameplay/gameplay-02.webp',
    caption:
      'Help Honey plant Green Sprouts, Rare Sun Sprouts, and Epic Moon Blooms while Bat naps peacefully beside the wooden water barrel.',
    highlights: ['Green Sprout, Sun Sprout & Moon Bloom', 'Trowel & tool switching', 'Relaxed plot cultivation'],
  },
  {
    id: 'gameplay-03',
    title: 'Twilight Gathering Event',
    scene: 'Starlit Oak · Lv. 8',
    image: './assets/gameplay/gameplay-03.webp',
    caption:
      'Carry the Starlight Lantern with Twinkle and Bat to harvest luminous Star Spores together around giant glowing sprouts under the night canopy.',
    highlights: ['Twilight Gathering mini-quests', 'Lantern glow & spore harvesting', 'Cooperative companion moments'],
  },
  {
    id: 'gameplay-04',
    title: 'Sprout Nursery & Land Building',
    scene: 'Valley Homestead · Lv. 10',
    image: './assets/gameplay/gameplay-04.webp',
    caption:
      'Unlock new land parcels and place cozy structures—like the glass Sprout Nursery, garden wells, stone paths, and wooden benches—across your homestead.',
    highlights: ['Grid placement preview', 'Buildings, Plants, Decor & Fences tabs', 'Expandable cozy valley'],
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Characters', href: '#characters' },
  { label: 'Features', href: '#features' },
  { label: 'Environments', href: '#environments' },
  { label: 'Gameplay', href: '#gameplay' },
  { label: 'Pre-book', href: '#prebook' },
  { label: 'Release', href: '#release' },
];

