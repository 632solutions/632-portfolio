type BrandMarkProps = { className?: string; size?: number };

export function BrandMark({ className, size = 35 }: BrandMarkProps) {
  return <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="12" fill="var(--mark-bg)" />
    <path d="M14 30 32 12l18 18-18 18Zm0 10 18 12 18-12M32 12v36" fill="none" stroke="var(--mark-fg)" strokeWidth="2.5" />
    <circle cx="32" cy="30" r="3" fill="var(--mark-accent)" />
  </svg>;
}
