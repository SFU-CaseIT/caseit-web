type ExternalLinkIconProps = {
  className?: string;
};

/** Diagonal up-right arrow used for external links and hovered sponsor cards. */
export default function ExternalLinkIcon({ className = "size-[1em]" }: ExternalLinkIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 12 12"
    >
      <path
        d="M2.5 9.5 9.5 2.5m0 0H5.25m4.25 0v4.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="0.85"
      />
    </svg>
  );
}
