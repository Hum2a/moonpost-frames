import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const coversDir = join(root, 'public', 'covers');
mkdirSync(coversDir, { recursive: true });

const covers = [
  { file: 'ren-vs-makoto.svg', code: 'MV-01', top: 'REN AMAMIYA', bottom: 'MAKOTO YUKI', tag: 'PERSONA 5 × 3', p: '#F5B82E', s: '#7C3AED', a: '#E11D48', angle: -24, motif: 'clock' },
  { file: 'endeavour-vs-utakata.svg', code: 'MV-02', top: 'ENDEAVOUR', bottom: 'UTAKATA', tag: 'MHA × NARUTO', p: '#F59E0B', s: '#8B5CF6', a: '#FDE68A', angle: 20, motif: 'burst' },
  { file: 'mudkip-vs-darkrai.svg', code: 'MV-03', top: 'MUDKIP', bottom: 'DARKRAI', tag: 'POKÉMON', p: '#F5B82E', s: '#4C1D95', a: '#38BDF8', angle: -18, motif: 'void' },
  { file: 'biome-chase.svg', code: 'OR-01', top: 'BIOME', bottom: 'CHASE', tag: 'ORIGINALS', p: '#F5B82E', s: '#6D28D9', a: '#F7F2E7', angle: -30, motif: 'speed' },
  { file: 'mountain-duel.svg', code: 'OR-02', top: 'MOUNTAIN', bottom: 'DUEL', tag: 'ORIGINALS', p: '#FBBF24', s: '#5B21B6', a: '#E5E7EB', angle: 12, motif: 'peaks' },
  { file: 'infinity-kick.svg', code: 'OR-03', top: 'INFINITY', bottom: 'KICK', tag: 'GOLD VS VIOLET', p: '#F5B82E', s: '#7C3AED', a: '#FFFFFF', angle: -34, motif: 'impact' },
  { file: 'rooftop-spar.svg', code: 'OR-04', top: 'ROOFTOP', bottom: 'SPAR', tag: 'ORIGINALS', p: '#F59E0B', s: '#7C3AED', a: '#F7F2E7', angle: 16, motif: 'city' },
  { file: 'p5x-vs-beheeyem.svg', code: 'MV-04', top: 'PERSONA 5 X', bottom: 'BEHEEYEM', tag: 'P5X × POKÉMON', p: '#F5B82E', s: '#6D28D9', a: '#22D3EE', angle: -22, motif: 'rings' },
  { file: 'ann-vs-jubei.svg', code: 'MV-05', top: 'ANN TAKAMAKI', bottom: 'JUBEI', tag: 'P5 × BLAZBLUE', p: '#F59E0B', s: '#9333EA', a: '#F43F5E', angle: 26, motif: 'slash' },
  { file: 'mudkip-vs-kid-buu-ext.svg', code: 'MV-06', top: 'MUDKIP', bottom: 'KID BUU EXT.', tag: 'PKMN × DBZ', p: '#FACC15', s: '#A855F7', a: '#EC4899', angle: -28, motif: 'burst' },
  { file: 'mudkip-biome-chase.svg', code: 'MV-07', top: 'MUDKIP', bottom: 'BIOME CHASE', tag: 'POKÉMON', p: '#F5B82E', s: '#7C3AED', a: '#60A5FA', angle: 18, motif: 'speed' },
  { file: 'infernape-vs-hitmonlee.svg', code: 'MV-08', top: 'INFERNAPE', bottom: 'HITMONLEE', tag: 'POKÉMON', p: '#FB923C', s: '#6D28D9', a: '#FDE047', angle: -20, motif: 'impact' },
  { file: 'snow-to-space.svg', code: 'OR-05', top: 'SNOW TO', bottom: 'SPACE', tag: 'GOLD VS VIOLET', p: '#F5B82E', s: '#4C1D95', a: '#E0F2FE', angle: -15, motif: 'ascent' },
  { file: 'broly-vs-king-kai.svg', code: 'MV-09', top: 'BROLY', bottom: 'KING KAI', tag: 'DRAGON BALL', p: '#FACC15', s: '#7C3AED', a: '#84CC16', angle: 24, motif: 'planet' },
  { file: 'lucario-vs-wobbuffet.svg', code: 'MV-10', top: 'LUCARIO', bottom: 'WOBBUFFET', tag: 'POKÉMON', p: '#F5B82E', s: '#6D28D9', a: '#38BDF8', angle: -16, motif: 'prism' },
  { file: 'mudkip-vs-kid-buu-short.svg', code: 'MV-11', top: 'MUDKIP', bottom: 'KID BUU', tag: 'IG SHORT', p: '#F5B82E', s: '#9333EA', a: '#F472B6', angle: 22, motif: 'impact' },
  { file: 'mudkip-vs-majin-buu.svg', code: 'MV-12', top: 'MUDKIP', bottom: 'MAJIN BUU', tag: 'IG REEL', p: '#FBBF24', s: '#7C3AED', a: '#FB7185', angle: -25, motif: 'rings' },
];

function motifSvg(motif, p, s, a) {
  switch (motif) {
    case 'clock':
      return `<circle cx="270" cy="480" r="190" fill="none" stroke="${a}" stroke-width="5" stroke-dasharray="14 10" opacity="0.7"/>
        <circle cx="270" cy="480" r="140" fill="none" stroke="${p}" stroke-width="3" opacity="0.8"/>
        <line x1="270" y1="480" x2="360" y2="370" stroke="#F7F2E7" stroke-width="10"/>
        <line x1="270" y1="480" x2="180" y2="550" stroke="${a}" stroke-width="6"/>`;
    case 'burst':
      return `<polygon points="270,220 310,390 480,350 360,480 490,600 320,565 270,740 220,565 55,600 185,480 65,350 230,390" fill="${p}" opacity="0.22"/>
        <polygon points="270,290 298,425 425,400 330,485 415,565 295,535 270,665 245,535 125,565 210,485 115,400 242,425" fill="${a}" opacity="0.85"/>`;
    case 'void':
      return `<circle cx="270" cy="470" r="175" fill="#07060A" stroke="${s}" stroke-width="14"/>
        <circle cx="270" cy="470" r="120" fill="none" stroke="${a}" stroke-width="6" stroke-dasharray="20 12"/>
        <circle cx="270" cy="470" r="34" fill="${p}"/>`;
    case 'speed':
      return Array.from({ length: 14 }, (_, i) => {
        const y = 210 + i * 38;
        const w = 180 + (i % 4) * 90;
        return `<rect x="${(i % 2) * 80 - 20}" y="${y}" width="${w}" height="${6 + (i % 3) * 5}" fill="${i % 3 === 0 ? p : a}" opacity="${0.35 + (i % 3) * 0.2}" transform="skewX(-24)"/>`;
      }).join('');
    case 'peaks':
      return `<polygon points="0,720 155,440 285,610 410,360 540,680 540,960 0,960" fill="#0B0A10" stroke="${p}" stroke-width="5"/>
        <polygon points="100,760 270,485 450,760" fill="${s}" opacity="0.5"/>
        <circle cx="385" cy="270" r="78" fill="${p}" opacity="0.9"/>`;
    case 'impact':
      return `<path d="M-20 710 L560 250" stroke="${p}" stroke-width="28" opacity="0.9"/>
        <path d="M-20 710 L560 250" stroke="#F7F2E7" stroke-width="8"/>
        <circle cx="270" cy="480" r="110" fill="${a}" opacity="0.22"/>
        <polygon points="270,320 292,455 435,445 308,495 370,625 270,530 165,615 232,495 105,455 248,455" fill="#F7F2E7"/>`;
    case 'city':
      return `<rect x="30" y="500" width="90" height="460" fill="#09080F" stroke="${p}" stroke-width="3"/>
        <rect x="140" y="420" width="110" height="540" fill="#09080F" stroke="${s}" stroke-width="3"/>
        <rect x="275" y="470" width="120" height="490" fill="#09080F" stroke="${p}" stroke-width="3"/>
        <rect x="415" y="390" width="100" height="570" fill="#09080F" stroke="${s}" stroke-width="3"/>
        <line x1="0" y1="360" x2="540" y2="540" stroke="${a}" stroke-width="5" opacity="0.6"/>`;
    case 'rings':
      return `<circle cx="270" cy="470" r="205" fill="none" stroke="${a}" stroke-width="6" opacity="0.75"/>
        <circle cx="270" cy="470" r="150" fill="none" stroke="${p}" stroke-width="10" stroke-dasharray="32 14"/>
        <circle cx="270" cy="470" r="95" fill="none" stroke="${s}" stroke-width="14"/>
        <polygon points="270,385 340,470 270,555 200,470" fill="${p}"/>`;
    case 'slash':
      return `<path d="M-20 260 L560 660 L540 700 L-40 310 Z" fill="${a}" opacity="0.9"/>
        <path d="M-20 710 L560 220 L585 260 L15 745 Z" fill="${p}" opacity="0.9"/>
        <circle cx="270" cy="480" r="46" fill="#F7F2E7"/>`;
    case 'ascent':
      return `<polygon points="270,130 330,490 540,780 0,780 210,490" fill="${a}" opacity="0.16"/>
        <rect x="256" y="160" width="28" height="620" fill="${p}"/>
        <circle cx="270" cy="230" r="92" fill="none" stroke="${a}" stroke-width="6" stroke-dasharray="10 10"/>`;
    case 'planet':
      return `<circle cx="270" cy="690" r="210" fill="${s}" stroke="${p}" stroke-width="8"/>
        <polygon points="270,120 350,480 270,420 190,480" fill="${a}" opacity="0.88"/>
        <line x1="270" y1="120" x2="270" y2="540" stroke="#F7F2E7" stroke-width="8"/>`;
    case 'prism':
      return `<polygon points="270,250 430,475 270,700 110,475" fill="none" stroke="${a}" stroke-width="10"/>
        <polygon points="270,315 375,475 270,635 165,475" fill="${p}" opacity="0.28"/>
        <circle cx="270" cy="475" r="52" fill="${p}"/>`;
    default:
      return '';
  }
}

for (const c of covers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 960" width="540" height="960">
  <defs>
    <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="2" fill="#F7F2E7" opacity="0.14"/>
    </pattern>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B0A10"/>
      <stop offset="50%" stop-color="${c.s}" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0B0A10"/>
    </linearGradient>
    <linearGradient id="diag" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${c.p}" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="${c.s}" stop-opacity="0.15"/>
    </linearGradient>
  </defs>

  <rect width="540" height="960" fill="url(#bg)"/>
  <rect width="540" height="960" fill="url(#dots)"/>

  <!-- Diagonal Persona-style slash -->
  <g transform="rotate(${c.angle} 270 480)">
    <rect x="-120" y="360" width="780" height="240" fill="url(#diag)" opacity="0.32"/>
    <rect x="-120" y="346" width="780" height="14" fill="${c.p}"/>
    <rect x="-120" y="600" width="780" height="10" fill="${c.a}"/>
  </g>

  <!-- Abstract original kinetic motif -->
  ${motifSvg(c.motif, c.p, c.s, c.a)}

  <!-- Moonpost stamp mark -->
  <g transform="translate(446, 98)">
    <circle r="48" fill="#0B0A10" fill-opacity="0.75" stroke="${c.p}" stroke-width="3" stroke-dasharray="8 5"/>
    <circle r="34" fill="none" stroke="#F7F2E7" stroke-width="1.5" opacity="0.6"/>
    <path d="M5,-16 C-8,-14 -16,-3 -14,10 C-12,20 -1,26 10,23 C4,22 -3,17 -5,9 C-7,-1 -2,-11 5,-16 Z" fill="${c.p}"/>
  </g>

  <!-- Series code badge -->
  <g transform="translate(36, 52)">
    <polygon points="0,0 162,0 148,44 -10,44" fill="${c.p}"/>
    <text x="14" y="30" fill="#0B0A10" font-family="Arial Black, Impact, sans-serif" font-size="22" font-weight="900" letter-spacing="1">${c.code}</text>
  </g>

  <!-- Top & bottom high-impact poster typography -->
  <rect x="0" y="715" width="540" height="245" fill="#0B0A10" fill-opacity="0.82"/>
  <rect x="0" y="715" width="540" height="6" fill="${c.p}"/>
  <text x="36" y="766" fill="${c.p}" font-family="monospace" font-size="18" font-weight="700" letter-spacing="3">${c.tag}</text>
  <text x="36" y="828" fill="#F7F2E7" font-family="Arial Black, Impact, sans-serif" font-size="44" font-weight="900">${c.top}</text>
  <text x="36" y="886" fill="${c.a}" font-family="Arial Black, Impact, sans-serif" font-size="44" font-weight="900">${c.bottom}</text>
  <text x="36" y="928" fill="#F7F2E7" opacity="0.65" font-family="monospace" font-size="14" letter-spacing="2">MOONPOST FRAMES // 9:16</text>

  <!-- Outer film frame border -->
  <rect x="10" y="10" width="520" height="940" fill="none" stroke="#F7F2E7" stroke-width="3" opacity="0.28"/>
</svg>`;
  writeFileSync(join(coversDir, c.file), svg, 'utf8');
}

// 1200x630 Open Graph SVG (moon stamp + gold vs violet fighters)
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <pattern id="ogDots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="2" fill="#F7F2E7" opacity="0.14"/>
    </pattern>
    <linearGradient id="ogGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F5B82E" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#0B0A10" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ogViolet" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#0B0A10" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0B0A10"/>
  <rect width="1200" height="630" fill="url(#ogGold)"/>
  <rect width="1200" height="630" fill="url(#ogViolet)"/>
  <rect width="1200" height="630" fill="url(#ogDots)"/>

  <!-- Split diagonal slash -->
  <polygon points="560,0 690,0 470,630 340,630" fill="#F5B82E" opacity="0.18"/>
  <line x1="625" y1="0" x2="405" y2="630" stroke="#F7F2E7" stroke-width="6"/>

  <!-- Left gold fighter silhouette (abstract) -->
  <polygon points="150,630 220,380 185,290 250,235 305,290 285,375 340,630" fill="#F5B82E" opacity="0.9"/>
  <!-- Right violet fighter silhouette (abstract) -->
  <polygon points="870,630 920,370 895,280 960,225 1020,285 990,375 1050,630" fill="#7C3AED" opacity="0.9"/>

  <!-- Moon stamp ring center -->
  <circle cx="600" cy="300" r="195" fill="#0B0A10" fill-opacity="0.72" stroke="#F5B82E" stroke-width="6" stroke-dasharray="18 10"/>
  <circle cx="600" cy="300" r="158" fill="none" stroke="#7C3AED" stroke-width="3"/>
  <text x="600" y="255" text-anchor="middle" fill="#F5B82E" font-family="monospace" font-size="20" font-weight="700" letter-spacing="6">SHORT-FORM ANIMATION</text>
  <text x="600" y="328" text-anchor="middle" fill="#F7F2E7" font-family="Arial Black, Impact, sans-serif" font-size="68" font-weight="900">MOONPOST</text>
  <text x="600" y="392" text-anchor="middle" fill="#F5B82E" font-family="Arial Black, Impact, sans-serif" font-size="56" font-weight="900" letter-spacing="8">FRAMES</text>

  <text x="600" y="575" text-anchor="middle" fill="#F7F2E7" opacity="0.8" font-family="monospace" font-size="20" letter-spacing="4">MOONPOST.HUMZA.WEBSITE · @MOONPOSTFRAMES</text>
</svg>`;
writeFileSync(join(root, 'public', 'og-image.svg'), ogSvg, 'utf8');

// JSON Feed v1.1 for new videos
const feed = {
  version: 'https://jsonfeed.org/version/1.1',
  title: 'Moonpost Frames',
  home_page_url: 'https://moonpost.humza.website',
  feed_url: 'https://moonpost.humza.website/feed.json',
  description: 'Daily short-form animation drops at 19:00 Europe/London. AI-assisted animation, directed by hand.',
  items: covers.map((c, idx) => ({
    id: `https://moonpost.humza.website/#${c.code.toLowerCase()}`,
    url: `https://moonpost.humza.website/#versus`,
    title: `${c.code}: ${c.top} ${c.bottom}`,
    summary: `${c.tag} — Moonpost Frames showcase entry.`,
    image: `https://moonpost.humza.website/covers/${c.file}`,
    date_published: new Date(Date.UTC(2026, 11, 22 + Math.min(idx, 14), 19, 0, 0)).toISOString(),
  })),
};
writeFileSync(join(root, 'public', 'feed.json'), JSON.stringify(feed, null, 2), 'utf8');

// RSS 2.0 XML feed alongside feed.json
const rssItems = feed.items
  .map(
    (item) => `    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.url}</link>
      <guid isPermaLink="false">${item.id}</guid>
      <description><![CDATA[${item.summary}]]></description>
      <pubDate>${new Date(item.date_published).toUTCString()}</pubDate>
    </item>`,
  )
  .join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Moonpost Frames</title>
    <link>https://moonpost.humza.website</link>
    <description>Daily short-form animation drops at 19:00 Europe/London. AI-assisted animation, directed by hand.</description>
    <language>en-gb</language>
${rssItems}
  </channel>
</rss>
`;
writeFileSync(join(root, 'public', 'feed.xml'), rssXml, 'utf8');

console.log(`Generated ${covers.length} SVG covers, og-image.svg, feed.json, and feed.xml`);
