interface BrandMarkProps {
  size?: 'sm' | 'md';
}

export function BrandMark({ size = 'md' }: BrandMarkProps) {
  const iconSize = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';
  const textSize = size === 'sm' ? 'text-[16px]' : 'text-[18px]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 32 32"
        className={`${iconSize} shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="7" fill="#0B1426" />
        <path
          d="M16 6L25.5 23.5H20.8L16 14.2L11.2 23.5H6.5L16 6Z"
          fill="#FFFFFF"
        />
        <path d="M12.6 20.4H19.4L21.1 23.5H10.9L12.6 20.4Z" fill="#316BFF" />
      </svg>
      <span
        className={`font-display font-bold tracking-[-0.02em] text-[#0B1426] ${textSize}`}
      >
        Aaptive Technologies
      </span>
    </span>
  );
}
