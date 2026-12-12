export type CaptionKey =
  | 'mixedGrill'
  | 'breadRolls'
  | 'skewers'
  | 'deck'
  | 'blackCap'
  | 'whiteJacket'
  | 'spread'
  | 'redFish'
  | 'donuts'
  | 'clipWraps'
  | 'clipHummus'

export const captions: Record<CaptionKey, string> = {
  mixedGrill: 'Arabic mixed grill platters with kofta, chicken and saffron rice, beside trays of baklava.',
  breadRolls: 'Oven-ready bread rolls topped with cherry tomatoes and green pepper.',
  skewers: 'Chicken skewers smoking on the galley grill.',
  deck: 'Chef Najeeb on the deck of a tanker.',
  blackCap: 'In the galley, in a black cap and jacket.',
  whiteJacket: 'In a white chef’s jacket with navy trim.',
  spread: 'At the galley counter with a layered cake, donuts, fried fish, rice and chicken.',
  redFish: 'Holding two large red fish in the galley.',
  donuts: 'Freshly glazed donuts with rainbow sprinkles, next to a tray of baklava.',
  clipWraps: 'Chicken wraps being assembled in the galley.',
  clipHummus: 'Hummus, rice and stew prepared in the galley.',
}

export const nav = [
  { href: '#crew', label: 'Crew card' },
  { href: '#menu', label: 'Mess menu' },
  { href: '#galley', label: 'Galley' },
  { href: '#log', label: 'Sea log' },
  { href: '#contact', label: 'Sign on' },
]

export const particulars = [
  { label: 'Name', value: 'Najeebullah' },
  { label: 'Known aboard as', value: 'Chef Najeeb' },
  { label: 'Rank', value: 'Ship’s Chef' },
  { label: 'Vessel types', value: 'Cargo ships & tankers' },
  { label: 'Sea service', value: 'Since 2011' },
  { label: 'Home port', value: 'Pakistan' },
  { label: 'Languages', value: 'Pashto, Urdu, English' },
]

export const menu = [
  { day: 'MON', cuisine: 'Arabic', dishes: 'Mixed grill, hummus, baklava' },
  { day: 'TUE', cuisine: 'Pakistani', dishes: 'Biryani, karahi, fresh naan' },
  { day: 'WED', cuisine: 'Italian', dishes: 'Oven bakes, breads, pasta' },
  { day: 'THU', cuisine: 'Indian', dishes: 'Curries, dal, rice' },
  { day: 'FRI', cuisine: 'Turkish', dishes: 'Kebabs, pide, salads' },
  { day: 'SAT', cuisine: 'BBQ', dishes: 'Skewers off the galley grill' },
  { day: 'SUN', cuisine: 'Chinese', dishes: 'Fried rice, stir-fry' },
  { day: 'ANY', cuisine: 'Continental', dishes: 'Roasts, fish, celebration cakes' },
]

export const seaLog = [
  { when: '2011', entry: 'Signs on to his first ship as a chef. Life in the galley begins.' },
  { when: 'Years at sea', entry: 'Runs the galley aboard cargo ships and tankers, feeding working crews on long voyages.' },
  { when: 'On the menu', entry: 'Arabic, Indian, Pakistani, Turkish, Italian, Chinese, Continental and BBQ.' },
  { when: 'Today', entry: '15 years of sea service. Based in Pakistan and ready for the next voyage.' },
]

export const stats = [
  { value: 15, suffix: '+', label: 'Years at sea' },
  { value: 8, suffix: '', label: 'Cuisines mastered' },
  { value: 3, suffix: '', label: 'Languages spoken' },
  { value: 2011, suffix: '', label: 'First voyage' },
]

export const cuisineTicker = ['Arabic', 'Pakistani', 'Indian', 'Turkish', 'Italian', 'Chinese', 'Continental', 'BBQ']

export const reasons = [
  {
    icon: 'utensils',
    title: 'Variety that beats menu fatigue',
    body: 'A weekly rotation across eight cuisines, so a crew from many countries gets a taste of home on every voyage.',
  },
  {
    icon: 'anchor',
    title: 'Built for long voyages',
    body: 'Fifteen years of galley routine on cargo ships and tankers. Weeks between ports, one kitchen, no excuses.',
  },
  {
    icon: 'cake',
    title: 'Bakes, grills and celebrations',
    body: 'Fresh bread, oven bakes, galley-grill skewers and celebration cakes that lift morale on birthdays and festivals.',
  },
  {
    icon: 'languages',
    title: 'Easy to work with',
    body: 'Pashto, Urdu and English. Clear with the captain, the crew and the chandler, from the first day aboard.',
  },
] as const
