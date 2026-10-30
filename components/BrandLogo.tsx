import Image from "next/image";

const RATIO = 936 / 319; // trimmed full-logo artwork

/**
 * Official Astrale logo. Both variants are rendered and CSS shows the one that
 * matches the active theme (white artwork on dark, navy artwork on light).
 */
export default function BrandLogo({ height = 38, priority = false }: { height?: number; priority?: boolean }) {
  const width = Math.round(height * RATIO);
  return (
    <span className="brand" style={{ height }}>
      <Image className="brand-on-dark" src="/brand/astrale-logo-dark.webp" alt="Astrale" width={width} height={height} priority={priority} />
      <Image className="brand-on-light" src="/brand/astrale-logo-light.webp" alt="" aria-hidden="true" width={width} height={height} priority={priority} />
    </span>
  );
}
