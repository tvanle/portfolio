// ============================================================
//  PORTFOLIO CONTENT — edit everything here.
//  `play` = path to a playable build under public/play/<slug>/
//  `thumb` = portrait screenshot under public/thumbs/
// ============================================================

export const profile = {
  name: ['TRONG', 'LE'],
  short: 'TL',
  role: 'Playable Ads Developer',
  tagline: 'I build the 30-second games that sell million-download titles.',
  location: 'Hanoi, Vietnam · GMT+7',
};

// Shown as plain text in the contact section (phone hidden for now)
export const contacts = [
  { label: 'Email', value: 'tvanle.dev@gmail.com', href: 'mailto:tvanle.dev@gmail.com', copy: true },
  { label: 'GitHub', value: 'github.com/tvanle', href: 'https://github.com/tvanle' },
  { label: 'Location', value: 'Hanoi, Vietnam (GMT+7)' },
  // { label: 'Phone', value: '+84 …', href: 'tel:+84…' },
];

export const marquee = [
  'Voodoo', 'Rollic', 'Funtap', 'Lihuhu', 'MobGame',
  'Cocos Creator', 'Three.js', 'Playable Ads', 'TypeScript', 'WebGL',
];

export const stats = [
  { value: 31, suffix: '', label: 'Playable ad repos contributed' },
  { value: 2200, suffix: '+', label: 'Commits on playables' },
  { value: 5, suffix: '', label: 'Global publishers' },
  { value: 20, suffix: '+', label: 'Ad networks per build' },
];

// Publishers first, their playables underneath
export const partners = [
  {
    name: 'Voodoo',
    blurb: 'Hyper-casual publisher behind hundreds of top-chart hits.',
    color: '#ff4fa3',
    games: [
      { title: 'Dice Lords', genre: 'Dice · Roguelite', desc: 'Throw dice into the tray to stack up damage and smash the skeleton boss before your hearts run out.', play: 'play/dice-lords/', thumb: 'thumbs/dice-lords.jpg' },
      { title: 'Sand Jam', genre: 'Colour Puzzle', desc: 'Tap colour cubes to pour sand into a pixel-art portrait — fill every number to reveal the picture.', play: 'play/sand-jam/', thumb: 'thumbs/sand-jam.jpg' },
      { title: 'Siege Arena', genre: 'Base-building · PvP', desc: 'Drag buildings onto your base grid, then battle a rival trainer over three rounds.', play: 'play/siege-arena/', thumb: 'thumbs/siege-arena.jpg' },
    ],
  },
  {
    name: 'Rollic',
    blurb: 'One of the largest mobile casual publishers worldwide.',
    color: '#ffb547',
    games: [
      { title: 'Drop Digger', genre: 'Arcade · 3D', desc: 'A cannon fires pickaxes into a voxel tower — dig down, collect, climb.', play: 'play/drop-digger/', thumb: 'thumbs/drop-digger.jpg' },
      { title: 'Ring Fever!', genre: 'Puzzle · three.js', desc: 'Rotate rings and pull pencils to free them before time runs out. Built on the web engine.', play: 'play/ring-fever/', thumb: 'thumbs/ring-fever.jpg' },
      { title: 'Hell Escape', genre: 'Runner · Crowd', desc: 'Lead a soldier crowd across a tilting bridge — steer, balance, survive.', play: 'play/hell-escape/', thumb: 'thumbs/hell-escape.jpg' },
      { title: 'Car Battle: Idle RPG', genre: 'Auto-battler', desc: 'Build your car from generated parts, equip or sell, and smash enemy waves.', play: 'play/car-battle/', thumb: 'thumbs/car-battle.jpg' },
    ],
  },
  {
    name: 'Funtap',
    blurb: 'Leading Vietnamese publisher of mid-core and strategy titles.',
    color: '#3de0ff',
    games: [
      { title: 'Infinity Kingdom', genre: 'Mid-core · 3D', desc: 'Hero chops through soldier waves, upgrades the barracks and summons for the boss fight.', play: 'play/infinity-kingdom/', thumb: 'thumbs/infinity-kingdom.jpg' },
    ],
  },
  {
    name: 'Lihuhu',
    blurb: 'Puzzle publisher with a catalogue of relaxing hits.',
    color: '#c6ff3d',
    games: [
      { title: 'Twist Rings', genre: 'Rotate Puzzle', desc: 'Twist interlocking rings to line up colours and clear the board.', play: 'play/twist-rings/', thumb: 'thumbs/twist-rings.jpg' },
    ],
  },
  {
    name: 'MobGame',
    blurb: 'Casual & merge-defense games for a global audience.',
    color: '#7c5cff',
    games: [
      { title: 'Fluffy Backpack', genre: 'Merge · Defense', desc: 'Merge fluffy weapons in your backpack, then fire them at incoming waves.' },
    ],
  },
];

export const morePlayables = [
  { title: 'Arrow 3D', genre: 'Puzzle · 3D', desc: 'Orbit a voxel shape and slide snake-like arrows off it.', play: 'play/arrow-3d/', thumb: 'thumbs/arrow-3d.jpg' },
  { title: 'Color Pipe', genre: 'Match puzzle', desc: 'Connect and pour colours through the right pipes.', play: 'play/color-pipe/', thumb: 'thumbs/color-pipe.jpg' },
  { title: 'Football Pro', genre: 'Sports', desc: 'Swipe a free kick past the keeper — three regional variants on one core.', play: 'play/football-pro/', thumb: 'thumbs/football-pro.jpg' },
  { title: 'Die Again', genre: 'Troll platformer', desc: 'The level is lying to you. Pick a hero and try not to die (again).', play: 'play/die-again/', thumb: 'thumbs/die-again.jpg' },
  { title: 'Backpack Legends', genre: 'Inventory · RPG', desc: 'Pack multi-slot weapons into a 5×5 grid, then fight.', play: 'play/backpack-legends/', thumb: 'thumbs/backpack-legends.jpg' },
  { title: 'Woodsort 3D', genre: 'Sort puzzle', desc: 'Tap a stack to grab its top piece and sort every column into a matching set.', play: 'play/woodsort/', thumb: 'thumbs/woodsort.jpg' },
];

export const process = [
  { title: 'Reference', text: 'Break down the brief and the source game: core loop, hook moment, art style.' },
  { title: 'Prototype', text: 'Get the core mechanic playable in a day — feel first, polish later.' },
  { title: 'Juice', text: 'Tweens, particles, sound and camera shake until every tap feels great.' },
  { title: 'Optimize', text: 'Texture compression, module pruning and lazy loading to hit the size budget.' },
  { title: 'Ship', text: 'Pack for 20+ ad networks (MRAID, DAPI…), smoke-test on devices, deliver.' },
];

export const skills = [
  { name: 'Cocos Creator 3.x', level: 92, group: 'Engine' },
  { name: 'TypeScript', level: 90, group: 'Language' },
  { name: 'Playable Ad SDKs', level: 88, group: 'MRAID · DAPI' },
  { name: 'Three.js / WebGL', level: 78, group: 'Web 3D' },
  { name: 'Shaders & VFX', level: 72, group: 'GLSL · Effects' },
  { name: 'Build Optimization', level: 85, group: 'Size · Perf' },
  { name: 'Unity / C#', level: 65, group: 'Engine' },
  { name: 'CI / Jenkins / Git', level: 75, group: 'Pipeline' },
];

// Gamified achievements (toast + XP in the nav)
export const achievements = {
  start: { title: 'Press Start', text: 'You began the run', xp: 10 },
  about: { title: 'Lore Reader', text: 'Read the backstory', xp: 20 },
  partners: { title: 'Name Dropper', text: 'Met the publishers', xp: 30 },
  play: { title: 'Talent Scout', text: 'Played a real playable ad', xp: 50 },
  skills: { title: 'Skill Check', text: 'Inspected the skill tree', xp: 20 },
  contact: { title: 'Final Boss', text: 'Reached the end', xp: 40 },
  copy: { title: 'Connected', text: 'Copied the email', xp: 30 },
  speed: { title: 'Speedrunner', text: 'Reached the end in under 25s', xp: 100 },
  konami: { title: 'Cheat Code', text: '↑↑↓↓←→←→BA — rainbow mode!', xp: 999 },
};
