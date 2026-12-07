// ============================================================
//  NỘI DUNG PORTFOLIO — sửa tất cả ở file này.
//  Mục có "TODO" là nội dung nháp: thay bằng số liệu / dự án thật.
// ============================================================

export const profile = {
  name: ['LÊ VĂN', 'TRỌNG'],
  short: 'LVT',
  role: 'Playable Ads & Game Developer',
  tagline: 'I craft 30-second games that make players hit “Install”.',
  email: 'hello@example.com', // TODO: email thật
  location: 'Vietnam · GMT+7',
};

export const socials = [
  { label: 'GitHub', url: 'https://github.com/tvanle' },
  { label: 'LinkedIn', url: '#' }, // TODO
  { label: 'Email', url: 'mailto:hello@example.com' }, // TODO
];

export const marquee = [
  'Cocos Creator', 'Playable Ads', 'TypeScript', 'Three.js', 'WebGL',
  'Game Feel', 'MRAID', 'Shaders', 'Unity', 'VFX', 'Build Size ≤ 5MB',
];

// TODO: số liệu nháp — chỉnh theo thực tế
export const stats = [
  { value: 30, suffix: '+', label: 'Playables shipped' },
  { value: 10, suffix: '+', label: 'Ad networks packed' },
  { value: 60, suffix: 'fps', label: 'Target on mid-range phones' },
  { value: 5, suffix: 'MB', label: 'Max build budget' },
];

// TODO: dự án nháp theo thể loại — thay tên, mô tả, link bằng dự án thật
// (lưu ý không công khai tên game của khách hàng nếu có NDA)
export const projects = [
  {
    title: 'Penalty Rush',
    genre: 'Sports · Playable Ad',
    desc: 'One-swipe penalty kicks with physics ball curve, goalkeeper AI and a punchy end card.',
    tags: ['Cocos Creator 3.8', 'Physics', 'Swipe input'],
    meta: [['Size', '3.9 MB'], ['Engine', 'Cocos']],
    colors: ['#c6ff3d', '#0f5132'],
    url: '#',
  },
  {
    title: 'Hole Swallow 3D',
    genre: 'Hyper-casual · Playable Ad',
    desc: 'Drag a black hole to swallow the city. Custom stencil shader, mass populations at 60fps.',
    tags: ['Three.js', 'Shaders', 'Instancing'],
    meta: [['Size', '2.7 MB'], ['Engine', 'WebGL']],
    colors: ['#7c5cff', '#160b3d'],
    url: '#',
  },
  {
    title: 'Merge Kingdom',
    genre: 'Puzzle · Playable Ad',
    desc: 'Merge-2 loop compressed into 25 seconds: tutorial hand, combo juice and fail-to-install hook.',
    tags: ['TypeScript', 'Tween juice', 'Tutorial flow'],
    meta: [['Size', '4.2 MB'], ['Engine', 'Cocos']],
    colors: ['#ffb547', '#4a1d00'],
    url: '#',
  },
  {
    title: 'Pool Shooter',
    genre: 'Arcade · Playable Ad',
    desc: 'Aim-and-shoot pool with trajectory preview, ball spin and screen-shake on every pocket.',
    tags: ['Cocos Creator', 'Physics 2D', 'Game feel'],
    meta: [['Size', '3.1 MB'], ['Engine', 'Cocos']],
    colors: ['#3de0ff', '#002b3a'],
    url: '#',
  },
  {
    title: 'Vịt Ôn Toán 9',
    genre: 'Edu game · Web',
    desc: 'A cheerful duck that helps kids master the multiplication table. Fully playable in browser.',
    tags: ['HTML5', 'Game design', 'Mobile-first'],
    meta: [['Status', 'Live'], ['Platform', 'Web']],
    colors: ['#ff5c8a', '#3d0016'],
    url: 'https://tvanle.github.io/vit-on-toan-9/',
  },
];

export const process = [
  { title: 'Reference', text: 'Break down the brief and the source game: core loop, hook moment, art style.' },
  { title: 'Prototype', text: 'Get the core mechanic playable in a day — feel first, polish later.' },
  { title: 'Juice', text: 'Tweens, particles, sound and camera shake until every tap feels great.' },
  { title: 'Optimize', text: 'Texture compression, module pruning and lazy loading to hit the size budget.' },
  { title: 'Ship', text: 'Pack per ad network (MRAID, DAPI…), smoke-test on devices, deliver.' },
];

// level: 0–100 (thanh XP)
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
