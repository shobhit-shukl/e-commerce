type IconProps = {
  className?: string;
};

export function ArrowRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10h13m0 0-4.5-4.5M16.5 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 14 14 6m0 0H7.5M14 6v6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 1.5 12.6 6.8l6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6L1.4 7.7l6-.9L10 1.5Z"
      />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m4 10.5 3.8 3.8L16 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Instagram({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function TikTok({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 4c.4 2.4 2 3.9 4.5 4.2v3.1c-1.7 0-3.2-.5-4.5-1.4v6.1c0 3.4-2.6 5.2-5 5.2-2.7 0-4.9-1.8-4.9-4.6 0-3 2.5-5 5.6-4.7v3.4c-1-.3-1.7.3-1.7 1.3 0 .8.7 1.3 1.5 1.3.9 0 1.6-.6 1.6-1.8V4h2.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Youtube({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.9C18.2 4.9 12 4.9 12 4.9s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27.8 27.8 0 0 0 2 12c0 1.6.14 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.9c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.9c.26-1.6.4-3.2.4-4.8s-.14-3.2-.4-4.8Z"
        fill="currentColor"
      />
      <path d="m10 15 5-3-5-3v6Z" fill="#F4EFE7" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function XMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18.2 3H21l-6.6 7.6L22.2 21h-6.1l-4.8-6.2L5.9 21H3l7-8.1L2 3h6.2l4.3 5.7L18.2 3Zm-1 16.2h1.7L7 4.7H5.2l12 14.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LogoMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="6" width="24" height="20" rx="2.5" fill="currentColor" />
      <rect x="9" y="12" width="14" height="2.6" rx="1.3" fill="#F4EFE7" />
    </svg>
  );
}