import type { ReactNode } from 'react';

function mix(a: string, b: string, t: number): string {
  const parse = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [parse(a), parse(b)];
  return `#${x
    .map((v, i) =>
      Math.round(v + (y[i] - v) * t)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;
}

export interface DrinkConfig {
  base: string;
  milk: string;
  temp: 'hot' | 'iced';
  toppings: string[];
}

export interface RamenConfig {
  broth: string;
  noodles: string;
  toppings: string[];
}

export const DRINK = {
  base: [
    ['matcha', '#86b84f'],
    ['coffee', '#b07d55'],
    ['chai', '#bf7840'],
    ['hojicha', '#9a6340'],
    ['mocha', '#6e4532'],
  ] as const,
  milk: [
    ['whole', '#fff4e6', 0.32],
    ['oat', '#f1e2c6', 0.36],
    ['almond', '#f6eadb', 0.3],
    ['coconut', '#fffaf2', 0.42],
    ['no milk', '#ffffff', 0],
  ] as const,
  temp: ['hot', 'iced'] as const,
  toppings: ['latte art', 'whipped cream', 'cinnamon', 'boba', 'sakura', 'honey'] as const,
};

export function DrinkArt({
  base = 'matcha',
  milk = 'oat',
  temp = 'iced',
  toppings = [],
  id = 'd',
}: Partial<DrinkConfig> & { id?: string }) {
  const b = DRINK.base.find(([n]) => n === base)?.[1] ?? '#86b84f';
  const milkEntry = DRINK.milk.find(([n]) => n === milk) ?? DRINK.milk[1];
  const liquid = mix(b, milkEntry[1], milkEntry[2]);
  const has = (t: string) => toppings.includes(t);
  const iced = temp === 'iced';
  const topY = iced ? 82 : 92;

  const foam = has('latte art') && (
    <path
      d="M100 99 C93 93 86 92 88 87 C90 83 96 84 100 89 C104 84 110 83 112 87 C114 92 107 93 100 99 Z"
      transform={iced ? 'translate(0 -10)' : undefined}
      fill="#fff8ee"
    />
  );

  const cream = has('whipped cream') && (
    <g fill="#fffdf8" stroke="#efe3d2" strokeWidth="1.5">
      <ellipse cx="100" cy={topY - 6} rx="44" ry="12" />
      <ellipse cx="100" cy={topY - 16} rx="30" ry="11" />
      <ellipse cx="100" cy={topY - 26} rx="16" ry="9" />
      <path d={`M100 ${topY - 38} q6 4 0 8`} />
    </g>
  );

  const creamTop = has('whipped cream') ? topY - 34 : topY - 4;

  const cinnamon = has('cinnamon') && (
    <g fill="#8a5a33">
      {[
        [-18, 0],
        [-6, -3],
        [8, 1],
        [20, -2],
        [0, 4],
        [-12, 5],
        [14, 6],
      ].map(([x, y], i) => (
        <circle key={i} cx={100 + x} cy={creamTop + 6 + y} r="1.6" />
      ))}
    </g>
  );

  const sakura = has('sakura') && (
    <g transform={`translate(${has('whipped cream') ? 104 : 124} ${creamTop})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-6"
          rx="4"
          ry="6"
          fill="#ffb3c7"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="2.6" fill="#ffd36b" />
    </g>
  );

  const honey = has('honey') && (
    <path
      d={`M72 ${creamTop + 4} q8 10 16 0 q8 -10 16 0 q8 10 16 0 q8 -10 16 0`}
      stroke="#f2b33d"
      strokeWidth="3.5"
      fill="none"
      strokeLinecap="round"
    />
  );

  if (iced) {
    return (
      <g>
        <defs>
          <clipPath id={`${id}-glass`}>
            <path d="M53 84 L147 84 L139 212 Q100 221 61 212 Z" />
          </clipPath>
          <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={mix(liquid, '#ffffff', 0.25)} />
            <stop offset="100%" stopColor={liquid} />
          </linearGradient>
        </defs>
        <rect
          x="112"
          y="18"
          width="10"
          height="120"
          rx="4"
          fill="#ff8fb1"
          transform="rotate(12 117 78)"
        />
        <g clipPath={`url(#${id}-glass)`}>
          <rect x="40" y="84" width="120" height="140" fill={`url(#${id}-liq)`} />
          {has('boba') && (
            <g fill="#3a2418">
              {[
                [70, 204],
                [86, 208],
                [102, 205],
                [118, 208],
                [132, 203],
                [78, 194],
                [96, 196],
                [112, 195],
                [126, 193],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="6" />
              ))}
            </g>
          )}
          <g fill="#ffffff" opacity="0.55" stroke="#ffffff" strokeWidth="1">
            <rect x="66" y="92" width="24" height="22" rx="5" transform="rotate(-12 78 103)" />
            <rect x="104" y="98" width="24" height="22" rx="5" transform="rotate(14 116 109)" />
            <rect x="84" y="124" width="22" height="20" rx="5" transform="rotate(6 95 134)" />
          </g>
        </g>
        <path
          d="M50 60 L150 60 L140 214 Q100 224 60 214 Z"
          fill="rgba(255,255,255,0.18)"
          stroke="#d6e8f2"
          strokeWidth="3"
        />
        <path
          d="M62 72 L58 190"
          stroke="#ffffff"
          strokeWidth="4"
          opacity="0.6"
          strokeLinecap="round"
        />
        {cream}
        {foam}
        {cinnamon}
        {sakura}
        {honey}
      </g>
    );
  }

  return (
    <g>
      <g stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.85">
        <path d="M80 70 q-6 -10 0 -20 q6 -10 0 -20" />
        <path d="M100 64 q-6 -10 0 -20 q6 -10 0 -20" />
        <path d="M120 70 q-6 -10 0 -20 q6 -10 0 -20" />
      </g>
      <path d="M156 110 C192 110 192 172 152 172" stroke="#e9dccb" strokeWidth="16" fill="none" />
      <path d="M156 110 C192 110 192 172 152 172" stroke="#fff8ef" strokeWidth="10" fill="none" />
      <path d="M40 90 L160 90 L150 206 Q100 222 50 206 Z" fill="#fff8ef" stroke="#e9dccb" strokeWidth="3" />
      <path d="M44 120 L156 120" stroke="#ffb3c7" strokeWidth="6" opacity="0.6" />
      <ellipse cx="100" cy="92" rx="60" ry="13" fill="#e9dccb" />
      <ellipse cx="100" cy="93" rx="55" ry="10" fill={liquid} />
      {cream}
      {foam}
      {cinnamon}
      {sakura}
      {honey}
    </g>
  );
}

export function drinkName({ base, milk, temp, toppings }: DrinkConfig): string {
  const m = milk === 'no milk' ? '' : `${milk} `;
  const tops = toppings.length ? ` with ${toppings.slice(0, 2).join(' & ')}` : '';
  return `${temp} ${m}${base}${tops}`;
}

export const RAMEN = {
  broth: [
    ['tonkotsu', '#f1dfc0'],
    ['shoyu', '#b9733a'],
    ['miso', '#d49a52'],
    ['spicy', '#d4573e'],
    ['shio', '#f2d690'],
  ] as const,
  noodles: ['thin', 'thick', 'curly'] as const,
  toppings: [
    'ajitama egg',
    'narutomaki',
    'nori',
    'chashu',
    'tofu',
    'corn',
    'bok choy',
    'scallions',
    "ponyo's ham",
  ] as const,
};

export function RamenArt({
  broth = 'miso',
  noodles = 'curly',
  toppings = [],
  id = 'r',
}: Partial<RamenConfig> & { id?: string }) {
  const bc = RAMEN.broth.find(([n]) => n === broth)?.[1] ?? '#d49a52';
  const has = (t: string) => toppings.includes(t);
  const amp = noodles === 'curly' ? 6 : 2.5;
  const sw = noodles === 'thick' ? 6 : noodles === 'thin' ? 2.6 : 4;
  const lines = noodles === 'thick' ? 6 : 9;

  return (
    <g>
      <defs>
        <clipPath id={`${id}-broth`}>
          <ellipse cx="130" cy="102" rx="100" ry="22" />
        </clipPath>
      </defs>
      <g stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8">
        <path d="M96 66 q-6 -10 0 -20 q6 -10 0 -20" />
        <path d="M130 58 q-6 -10 0 -20 q6 -10 0 -20" />
        <path d="M164 66 q-6 -10 0 -20 q6 -10 0 -20" />
      </g>
      {has('nori') && (
        <rect
          x="186"
          y="54"
          width="24"
          height="46"
          rx="2"
          fill="#2f3b2f"
          transform="rotate(14 198 77)"
        />
      )}
      <path d="M18 100 Q22 196 130 206 Q238 196 242 100 Z" fill="#e45b4f" />
      <path
        d="M30 136 Q130 178 230 136"
        stroke="#fff6ea"
        strokeWidth="5"
        fill="none"
        strokeDasharray="12 9"
      />
      <rect x="104" y="200" width="52" height="10" rx="4" fill="#c8483e" />
      <ellipse cx="130" cy="100" rx="112" ry="27" fill="#fff6ea" />
      <ellipse cx="130" cy="102" rx="100" ry="22" fill={bc} />
      <g clipPath={`url(#${id}-broth)`}>
        <g stroke="#f6dc8a" strokeWidth={sw} fill="none" strokeLinecap="round">
          {Array.from({ length: lines }, (_, i) => {
            const y = 88 + i * (28 / lines);
            return (
              <path
                key={i}
                d={`M40 ${y} q12 ${-amp} 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0`}
              />
            );
          })}
        </g>
        {has('tofu') && (
          <g fill="#fff4dc" stroke="#e6d3ae">
            {[
              [52, 96],
              [64, 104],
              [50, 108],
            ].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="11" height="11" rx="2" />
            ))}
          </g>
        )}
        {has('bok choy') && (
          <path
            d="M66 90 C80 78 96 84 96 94 C90 104 76 104 66 90 Z"
            fill="#7cbf6a"
            stroke="#4f8f45"
            strokeWidth="1.5"
          />
        )}
        {has('chashu') && (
          <g fill="#c98a6a" stroke="#8a4f34" strokeWidth="2">
            {[
              [116, 106],
              [140, 108],
            ].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx="14" ry="9" />
            ))}
          </g>
        )}
        {has("ponyo's ham") && (
          <g fill="#f7a8b4" stroke="#e57d8e" strokeWidth="2">
            {[
              [100, 92],
              [116, 88],
              [132, 92],
            ].map(([x, y], i) => (
              <path key={i} d={`M${x - 10} ${y} A10 8 0 0 1 ${x + 10} ${y} Z`} />
            ))}
          </g>
        )}
        {has('corn') && (
          <g fill="#ffd34d">
            {[
              [176, 106],
              [182, 110],
              [188, 105],
              [178, 114],
              [186, 115],
              [192, 111],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3" />
            ))}
          </g>
        )}
        {has('scallions') && (
          <g fill="none" stroke="#6fb768" strokeWidth="2.2">
            {[
              [78, 112],
              [150, 96],
              [170, 118],
              [96, 118],
              [124, 96],
              [196, 98],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3" />
            ))}
          </g>
        )}
      </g>
      {has('ajitama egg') && (
        <g>
          <ellipse cx="86" cy="98" rx="17" ry="11" fill="#fffaf0" stroke="#e8dcc0" strokeWidth="1.5" />
          <ellipse cx="86" cy="98" rx="8" ry="6" fill="#f6a23a" />
        </g>
      )}
      {has('narutomaki') && (
        <g>
          <circle cx="164" cy="94" r="12" fill="#fffaf0" stroke="#e8dcc0" strokeWidth="1.5" />
          <path
            d="M164 94 m-5 0 a5 5 0 1 1 5 5 a3 3 0 1 1 -3 -3"
            stroke="#f17ca0"
            strokeWidth="2"
            fill="none"
          />
        </g>
      )}
      <g stroke="#a8784a" strokeWidth="5" strokeLinecap="round">
        <path d="M188 40 L238 108" />
        <path d="M200 34 L246 102" />
      </g>
    </g>
  );
}

export function ramenName({ broth, noodles, toppings }: RamenConfig): string {
  const tops = toppings.length ? ` with ${toppings.slice(0, 3).join(', ')}` : '';
  return `${broth} ramen, ${noodles} noodles${tops}`;
}

export function PolaroidSVG({
  caption,
  sub,
  bg = ['#e8f6e0', '#ffe9f0'],
  children,
}: {
  caption: string;
  sub: string;
  bg?: [string, string];
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="360"
      height="440"
      viewBox="0 0 360 440"
      className="mx-auto max-w-full drop-shadow-2xl"
      role="img"
      aria-label={caption}
    >
      <defs>
        <linearGradient id="pol-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bg[0]} />
          <stop offset="100%" stopColor={bg[1]} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="360" height="440" rx="10" fill="#fffdf8" />
      <rect x="20" y="20" width="320" height="320" rx="4" fill="url(#pol-bg)" />
      {[
        [48, 52],
        [300, 70],
        [70, 300],
        [290, 290],
        [180, 40],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z`}
          fill="#ffffff"
          opacity="0.85"
        />
      ))}
      {children}
      <text
        x="180"
        y="382"
        textAnchor="middle"
        fontFamily="Caveat, 'Bradley Hand', cursive"
        fontSize="26"
        fill="#3b2f55"
      >
        {caption}
      </text>
      <text
        x="180"
        y="414"
        textAnchor="middle"
        fontFamily="Quicksand, sans-serif"
        fontSize="12"
        fill="#8a7fa6"
        letterSpacing="0.5"
        {...(sub.length > 46 ? { textLength: 312, lengthAdjust: 'spacingAndGlyphs' } : {})}
      >
        {sub}
      </text>
    </svg>
  );
}

export function downloadPolaroid(svg: SVGSVGElement | null | undefined, filename: string) {
  if (!svg) return;
  const xml = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(
    new Blob([xml], { type: 'image/svg+xml;charset=utf-8' })
  );
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = 720;
    c.height = 880;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, 720, 880);
    }
    URL.revokeObjectURL(url);
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, 'image/png');
  };
  img.src = url;
}
