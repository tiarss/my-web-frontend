import { cn } from "@/helpers/cn";

interface BrandMarkProps {
  size?: number;
  inverted?: boolean;
  className?: string;
}

export function BrandMark({
  size = 28,
  inverted = false,
  className,
}: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect
        width="40"
        height="40"
        rx="10"
        fill={inverted ? "#FFFFFF" : "#171717"}
      />
      <circle cx="12.5" cy="27.5" r="2.8" fill="#2563EB" />
      <path
        d="M21.5 11V24.5C21.5 26.9853 23.5147 29 26 29H28.5"
        stroke={inverted ? "#171717" : "#FFFFFF"}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M18 16.5H28"
        stroke={inverted ? "#171717" : "#FFFFFF"}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface BrandLogoProps {
  showStudio?: boolean;
  inverted?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function BrandLogo({
  showStudio = false,
  inverted = false,
  size = "md",
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <BrandMark size={size === "sm" ? 24 : 28} inverted={inverted} />
      <span
        className={cn(
          "font-extrabold tracking-tighter leading-none",
          size === "sm" ? "text-base" : "text-lg",
          inverted ? "text-white" : "text-foreground"
        )}
      >
        tiarlab
        <span className={inverted ? "text-white/75" : "text-primary"}>.</span>
      </span>
      {showStudio && (
        <span
          className={cn(
            "rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none",
            inverted
              ? "bg-white/20 text-white"
              : "bg-accent text-accent-foreground"
          )}
        >
          studio
        </span>
      )}
    </span>
  );
}
