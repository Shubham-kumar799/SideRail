interface AppIconProps {
  size?: number
  className?: string
}

export function AppIcon({ size = 32, className }: AppIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp charcoal squircle frame */}
      <rect x="4" y="4" width="92" height="92" rx="22" fill="#151513" />
      <rect x="6" y="6" width="88" height="88" rx="20" stroke="#2D2D28" strokeWidth="1.5" />

      {/* Left vertical rail */}
      <rect x="20" y="20" width="14" height="60" rx="4" fill="#F6F4EE" />

      {/* Signal vermilion active Space pip */}
      <circle cx="27" cy="34" r="3.6" fill="#D94A2B" />

      {/* Two window bars aligned along the rail */}
      <rect x="42" y="20" width="38" height="27" rx="4" fill="#F6F4EE" />
      <rect x="42" y="53" width="38" height="27" rx="4" fill="#6F6C63" />
    </svg>
  )
}
