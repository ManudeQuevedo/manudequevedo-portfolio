interface LogoMarkProps {
  size?: number;
  className?: string;
}

// LogoMark is the brand mark: a solid square whose last M leg is cut through the edge, so the background shows as the tail of the Q. It takes the text color.
export function LogoMark({ size = 24, className }: LogoMarkProps) {
  return (
    <svg aria-hidden viewBox="0 0 96 96" width={size} height={size} fill="currentColor" className={className}>
      <path
        fillRule="evenodd"
        d="M13 0H83A13 13 0 0 1 96 13V83A13 13 0 0 1 88.94 94.56L69 24H56L43 70H56L62.5 47L76.35 96H13A13 13 0 0 1 0 83V13A13 13 0 0 1 13 0ZM26 24L13 70H26L32.5 47L39 70L45.5 47L39 24Z"
      />
    </svg>
  );
}
