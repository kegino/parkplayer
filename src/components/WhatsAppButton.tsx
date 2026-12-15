import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "terracotta" | "ghost" | "outlineLight";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-2xl transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-[#15803D] text-white shadow-sm hover:bg-[#166534] hover:shadow-md",
  terracotta:
    "bg-[#C2410C] text-white shadow-sm hover:bg-[#9A3412] hover:shadow-md",
  secondary:
    "bg-[#F2ECE1] text-[#14261C] border border-[#E7E2D8] hover:bg-[#E7E2D8]",
  whatsapp:
    "bg-[#15803D] text-white shadow-sm hover:bg-[#166534] hover:shadow-md",
  ghost:
    "text-[#14261C] border border-[#E7E2D8] bg-white hover:bg-[#F2ECE1]",
  outlineLight:
    "bg-white/12 text-white border border-white/25 backdrop-blur-sm hover:bg-white/20",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base sm:text-lg",
};

export function WhatsAppButton({
  href,
  keyword = "ParkPlayer",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
