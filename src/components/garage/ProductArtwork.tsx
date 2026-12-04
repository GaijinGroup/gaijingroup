import type { GarageArtworkId } from '../../data/products';

interface ProductArtworkProps {
  artworkId: GarageArtworkId;
  productName: string;
}

/**
 * Artes técnicas autorais em estilo revista automotiva JDM / engenharia mecânica
 * para os 4 itens demonstrativos da Gaijin Garage (Pistão, Engrenagem, Garagem 01, Torque).
 */
export function ProductArtwork({ artworkId, productName }: ProductArtworkProps) {
  if (artworkId === 'pistao') {
    return (
      <svg
        viewBox="0 0 640 480"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Arte demonstrativa da estampa ${productName}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <rect width="640" height="480" fill="#0B0B0B" />
        {/* Subtle grid */}
        <g stroke="#F5F1E8" strokeOpacity="0.08" strokeWidth="1">
          <line x1="0" y1="120" x2="640" y2="120" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="360" x2="640" y2="360" />
          <line x1="160" y1="0" x2="160" y2="480" />
          <line x1="320" y1="0" x2="320" y2="480" />
          <line x1="480" y1="0" x2="480" y2="480" />
        </g>
        {/* Red combustion zone */}
        <g transform="translate(0, -20)">
          <rect x="210" y="70" width="220" height="58" fill="#AA0000" />
          {/* Piston crown & rings */}
          <rect x="220" y="136" width="200" height="122" fill="#141414" stroke="#F5F1E8" strokeWidth="4" />
          <line x1="220" y1="162" x2="420" y2="162" stroke="#FEB500" strokeWidth="4" />
          <line x1="220" y1="180" x2="420" y2="180" stroke="#F5F1E8" strokeWidth="2.5" />
          <line x1="220" y1="196" x2="420" y2="196" stroke="#F5F1E8" strokeWidth="2.5" />
          {/* Wrist pin */}
          <circle cx="320" cy="224" r="22" fill="#0B0B0B" stroke="#F5F1E8" strokeWidth="4" />
          <circle cx="320" cy="224" r="9" fill="#AA0000" />
          {/* Connecting rod */}
          <polygon points="300,248 340,248 352,364 288,364" fill="#1A1918" stroke="#F5F1E8" strokeWidth="4" />
          <line x1="320" y1="258" x2="320" y2="352" stroke="#AA0000" strokeWidth="6" />
          {/* Big end journal */}
          <circle cx="320" cy="380" r="36" fill="#0B0B0B" stroke="#F5F1E8" strokeWidth="4" />
          <circle cx="320" cy="380" r="18" fill="none" stroke="#FEB500" strokeWidth="3" strokeDasharray="6 5" />
        </g>
        {/* Dimension callouts */}
        <text x="52" y="446" fill="#F5F1E8" fillOpacity="0.72" fontFamily="monospace" fontSize="14">
          STROKE 86.0MM // HIGH COMPRESSION // DEMO PRINT
        </text>
      </svg>
    );
  }

  if (artworkId === 'engrenagem') {
    const createGearPath = (cx: number, cy: number, outerR: number, innerR: number, teeth: number) => {
      const pts: string[] = [];
      for (let i = 0; i < teeth * 2; i++) {
        const angle = (i * Math.PI) / teeth;
        const r = i % 2 === 0 ? outerR : innerR;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return `M ${pts.join(' L ')} Z`;
    };

    return (
      <svg
        viewBox="0 0 640 480"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Arte demonstrativa da estampa ${productName}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <rect width="640" height="480" fill="#0B0B0B" />
        <line x1="0" y1="240" x2="640" y2="240" stroke="#F5F1E8" strokeOpacity="0.16" strokeDasharray="6 6" />
        {/* Primary large gear */}
        <path d={createGearPath(256, 240, 128, 104, 14)} fill="#141414" stroke="#F5F1E8" strokeWidth="4" />
        <circle cx="256" cy="240" r="68" fill="none" stroke="#AA0000" strokeWidth="6" />
        <circle cx="256" cy="240" r="24" fill="#0B0B0B" stroke="#F5F1E8" strokeWidth="4" />
        {/* Secondary interlocking gear */}
        <path d={createGearPath(444, 294, 78, 60, 10)} fill="#AA0000" stroke="#F5F1E8" strokeWidth="3" />
        <circle cx="444" cy="294" r="24" fill="#0B0B0B" stroke="#F5F1E8" strokeWidth="3" />
        <circle cx="444" cy="294" r="8" fill="#FEB500" />
        {/* Spec header */}
        <text x="52" y="438" fill="#F5F1E8" fillOpacity="0.72" fontFamily="monospace" fontSize="14">
          RATIO 4.30:1 // CLOSE-RATIO TRANSMISSION // DEMO PRINT
        </text>
      </svg>
    );
  }

  if (artworkId === 'garagem-01') {
    return (
      <svg
        viewBox="0 0 640 480"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Arte demonstrativa da estampa ${productName}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <rect width="640" height="480" fill="#0D0D0D" />
        {/* Bold racing slash */}
        <polygon points="0,330 640,120 640,210 0,420" fill="#AA0000" />
        <rect x="44" y="56" width="552" height="368" fill="none" stroke="#F5F1E8" strokeWidth="2.5" />
        <rect x="44" y="56" width="176" height="44" fill="#FEB500" />
        <text x="60" y="84" fill="#141414" fontFamily="monospace" fontSize="16" fontWeight="700">
          EDITION // 01
        </text>
        <text
          x="74"
          y="296"
          fill="#FFFFFF"
          fontFamily="Impact, Arial Narrow, sans-serif"
          fontSize="162"
          letterSpacing="6"
        >
          G-01
        </text>
        <text x="76" y="384" fill="#F5F1E8" fontFamily="monospace" fontSize="15" letterSpacing="3">
          GAIJIN GARAGE · MARINGÁ · STREET SPEC
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 480"
      width="100%"
      height="100%"
      role="img"
      aria-label={`Arte demonstrativa da estampa ${productName}`}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    >
      <rect width="640" height="480" fill="#0B0B0B" />
      {/* Dyno telemetry grid */}
      <g stroke="#F5F1E8" strokeOpacity="0.12" strokeWidth="1">
        <line x1="68" y1="88" x2="572" y2="88" />
        <line x1="68" y1="168" x2="572" y2="168" />
        <line x1="68" y1="248" x2="572" y2="248" />
        <line x1="68" y1="328" x2="572" y2="328" />
        <line x1="68" y1="380" x2="572" y2="380" strokeOpacity="0.45" strokeWidth="2" />
        <line x1="68" y1="76" x2="68" y2="380" strokeOpacity="0.45" strokeWidth="2" />
      </g>
      {/* Redline zone */}
      <rect x="468" y="76" width="104" height="304" fill="#AA0000" fillOpacity="0.28" />
      <line x1="468" y1="76" x2="468" y2="380" stroke="#AA0000" strokeWidth="3" strokeDasharray="6 4" />
      {/* Torque curve */}
      <path
        d="M 76 346 C 152 248, 232 162, 344 152 C 424 146, 488 168, 558 214"
        fill="none"
        stroke="#FEB500"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Power curve */}
      <path
        d="M 76 364 C 190 318, 336 206, 466 116 C 502 92, 536 106, 558 134"
        fill="none"
        stroke="#AA0000"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="466" cy="116" r="8" fill="#FFFFFF" stroke="#AA0000" strokeWidth="4" />
      <text x="480" y="106" fill="#FFFFFF" fontFamily="monospace" fontSize="13" fontWeight="700">
        REDLINE
      </text>
      <text x="68" y="438" fill="#F5F1E8" fillOpacity="0.72" fontFamily="monospace" fontSize="14">
        TORQUE CURVE // 9000 RPM SPEC // DEMO PRINT
      </text>
    </svg>
  );
}
