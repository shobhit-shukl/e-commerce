import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "sm" | "md" | "lg" | "xl";

const variantClasses: Record<Variant, string> = {
  primary: "bg-accent text-ink hover:bg-ink hover:text-paper",
  secondary:
    "border border-line bg-paper/60 text-ink hover:border-ink hover:bg-paper",
  ghost:
    "text-ink underline-offset-4 hover:underline focus-visible:underline motion-safe:hover:bg-transparent",
  dark: "bg-paper text-ink hover:bg-accent",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
  xl: "h-16 px-10 text-base md:text-lg",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-colors duration-200 motion-safe:cursor-pointer select-none";

export function buttonClass(variant: Variant = "primary", size: Size = "md") {
  return `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: LinkProps) {
  return (
    <a className={`${buttonClass(variant, size)} ${className ?? ""}`} {...props}>
      {children}
    </a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: BtnProps) {
  return (
    <button
      className={`${buttonClass(variant, size)} ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
}