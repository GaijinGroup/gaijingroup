import './ui.css';

export type BrandMark = 'group' | 'garage' | 'midias' | 'seal';
export type BrandTone = 'red' | 'white' | 'ink';

interface LogoProps {
  mark?: BrandMark;
  tone?: BrandTone;
  height?: number;
  className?: string;
  decorative?: boolean;
}

const ALT_MAP: Record<BrandMark, string> = {
  group: 'Logotipo oficial Gaijin Group',
  garage: 'Logotipo oficial Gaijin Garage',
  midias: 'Logotipo oficial Gaijin Mídias',
  seal: 'Símbolo oficial Gaijin',
};

export function Logo({
  mark = 'group',
  tone = 'red',
  height = 44,
  className = '',
  decorative = false,
}: LogoProps) {
  const src = `/brand/gaijin-${mark}-${tone}.png`;
  return (
    <img
      src={src}
      alt={decorative ? '' : ALT_MAP[mark]}
      aria-hidden={decorative ? true : undefined}
      style={{ height: `${height}px` }}
      className={`brand-logo ${className}`.trim()}
      decoding="async"
    />
  );
}
