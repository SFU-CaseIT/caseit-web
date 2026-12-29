import clsx from "clsx";

type CursorCapsuleProps = {
  label: string;
  /** Pointer position relative to the parent; null hides the capsule. */
  position: { x: number; y: number } | null;
  /** Briefly shrinks the capsule as click feedback. */
  pressed?: boolean;
};

/**
 * Capsule that stands in for the cursor. The parent must be `relative`, hide the
 * native cursor, and report the pointer position.
 */
export default function CursorCapsule({ label, position, pressed = false }: CursorCapsuleProps) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "pointer-events-none absolute left-0 top-0 z-20 transition-opacity duration-150",
        position ? "opacity-100" : "invisible opacity-0",
      )}
      style={position ? { transform: `translate(${position.x}px, ${position.y}px)` } : undefined}
    >
      <span
        className={clsx(
          "flex h-[2.75rem] w-[10.95rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[0.7rem] whitespace-nowrap rounded-full bg-[#111111] font-dinText text-[1.2rem] font-normal leading-none text-white transition-[scale] duration-75 ease-out motion-reduce:transition-none",
          pressed && "scale-[0.85]",
        )}
      >
        {label}
        <svg className="h-[0.65rem] w-[0.7rem] overflow-visible" fill="none" viewBox="181 22 12 11">
          <path d="M181 33L193 22M193 33V22H181" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
        </svg>
      </span>
    </span>
  );
}
