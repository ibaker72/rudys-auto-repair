import Link from "next/link";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-brand-red text-white hover:bg-red-700 shadow-cta hover:shadow-lg focus-visible:ring-brand-red/40",
  secondary:
    "bg-brand-orange text-white hover:bg-orange-700 shadow-sm focus-visible:ring-brand-orange/40",
  outline:
    "border-2 border-ink-200 bg-white text-ink-900 hover:border-ink-300 hover:bg-ink-50 focus-visible:ring-ink-300",
  ghost: "text-ink-700 hover:bg-ink-100 focus-visible:ring-ink-300",
  dark: "bg-ink-900 text-white hover:bg-ink-800 shadow-sm focus-visible:ring-ink-700",
};

const SIZES: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: string;
  iconRight?: string;
  className?: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}

const cls = (p: BaseProps) =>
  [
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    VARIANTS[p.variant ?? "primary"],
    SIZES[p.size ?? "md"],
    p.fullWidth ? "w-full" : "",
    p.className ?? "",
  ].join(" ");

export function CTAButton({
  href,
  ...props
}: BaseProps & { href: string; external?: boolean }) {
  const content = (
    <>
      {props.icon && <Icon name={props.icon} className="h-5 w-5" />}
      {props.children}
      {props.iconRight && <Icon name={props.iconRight} className="h-5 w-5" />}
    </>
  );
  if (href.startsWith("http") || href.startsWith("tel:") || href.startsWith("sms:")) {
    return (
      <a href={href} className={cls(props)} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls(props)}>
      {content}
    </Link>
  );
}

export function CTAButtonAction({
  type = "submit",
  disabled,
  onClick,
  ...props
}: BaseProps & {
  type?: "submit" | "button";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cls(props) + (disabled ? " opacity-60" : "")}
    >
      {props.icon && <Icon name={props.icon} className="h-5 w-5" />}
      {props.children}
      {props.iconRight && <Icon name={props.iconRight} className="h-5 w-5" />}
    </button>
  );
}
