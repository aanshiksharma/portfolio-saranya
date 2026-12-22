import type { ReactNode } from "react";

export default function Button({
  children,
  variant = "default",
  href,
  className,
}: {
  children: ReactNode;
  variant?: string;
  href?: string;
  className?: string;
}) {
  const styles: { [key: string]: string } = {
    base: "flex items-center gap-2 md:gap-4 px-8 py-4 rounded-full shadow shadow-background inset-shadow-2xs inset-shadow-white/30 leading-none whitespace-nowrap max-sm:text-sm",
    interactions:
      "cursor-pointer transition-all ease-out duration-300 active:scale-95",
    default: "bg-primary text-primary-foreground",
    header:
      "uppercase font-semibold rounded-full ring ring-foreground flex items-center gap-2 px-8 py-4",
  };

  if (href)
    return (
      <a
        href={href}
        className={`${styles.base} ${styles.interactions} ${styles[variant]} ${className}`}
      >
        {children}
      </a>
    );
  else {
    return (
      <button
        className={`${styles.base} ${styles.interactions} ${styles[variant]} ${className}`}
      >
        {children}
      </button>
    );
  }
}
