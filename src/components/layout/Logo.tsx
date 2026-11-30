import Image from 'next/image';

export function Logo() {
  // Simple logo component – uses the full word‑mark SVG.
  // If a compact version is needed for very small screens, you can add a media query or use the same SVG.
  return (
    <Image
      src="/logo/ella-sac.svg"
      alt="ELLA SAC"
      width={140}
      height={32}
      style={{ width: 'auto', height: 'auto' }}
      loading="eager"
      className="object-contain bg-transparent"
    />
  );
}
