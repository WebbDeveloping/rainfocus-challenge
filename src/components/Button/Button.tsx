import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

type Variant = "primary" | "secondary";

type SharedProps = {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
};

type ButtonAsButton = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

type ButtonAsLink = SharedProps & {
  href: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

function isLink(props: ButtonProps): props is ButtonAsLink {
  return "href" in props && typeof props.href === "string";
}

export default function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = `${styles.button} ${styles[variant]} ${props.className ?? ""}`;

  if (isLink(props)) {
    return (
      <Link href={props.href} className={className}>
        {props.children}
      </Link>
    );
  }

  const { children, type = "button", disabled, onClick, form } = props;

  return (
    <button
      className={className}
      type={type}
      disabled={disabled}
      onClick={onClick}
      form={form}
    >
      {children}
    </button>
  );
}
