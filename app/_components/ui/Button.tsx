import { ReactNode } from "react";

// Button variant enum
export enum ButtonVariant {
  small = "px-4 py-1.5",
  medium = "px-4 py-2",
  large = "px-4 py-2.5",
}

// Button icon variant enum
export enum ButtonIconVariant {
  small = "p-2",
  medium = "p-2.5",
  large = "p-3",
}

// Button text variant enum
export enum ButtonTextVariant {
  small = "text-sm",
  medium = "text-base",
  large = "text-lg",
}

// Button variant type based on the keys of the ButtonVariant enum
export type ButtonVariantType = keyof typeof ButtonVariant;

// Button color variant enum
export enum ButtonColorVariant {
  primary = "relative isolate bg-transparent border border-bluebell-500 hover:border-transparent text-white-500 transition-all ease-in duration-300 before:content-[''] before:absolute before:-inset-px before:rounded-[inherit] before:-z-10 before:bg-[linear-gradient(135deg,#60B0FF_0%,#000654_106.82%)] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:ease-in before:duration-300",
  secondary = "bg-transparent border border-saffron-500 text-white-500 hover:bg-saffron-500 transition-all ease-in duration-300",
  tertiary = "bg-transparent border border-white-500 text-white-500 hover:bg-white-500 hover:text-black-500 transition-all ease-in duration-300",
  ghost = "bg-transparent text-white-500 hover:bg-dark-gray-600 transition-all ease-in duration-300",
}
// Button color variant type based on the keys of the ButtonColorVariant enum
export type ButtonColorVariantType = keyof typeof ButtonColorVariant;

// Button width variant enum
export enum ButtonWidthVariant {
  full = "w-full",
  auto = "w-auto",
  fit = "w-fit",
}

// Button width variant type based on the keys of the ButtonWidthVariant enum
export type ButtonWidthVariantType = keyof typeof ButtonWidthVariant;

// Button props type definition
export type ButtonProps = {
  variant: ButtonVariantType;
  color: ButtonColorVariantType;
  width?: ButtonWidthVariantType;
  icon?: boolean;
  href?: string;
  type?: "button" | "submit";
  prefix?: ReactNode;
  suffix?: ReactNode;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  target?: string;
  rel?: string;
};

// Button component
export default function Button(props: ButtonProps) {
  const {
    variant = "medium",
    color = "primary",
    width = "auto",
    icon = false,
    disabled = false,
    prefix,
    suffix,
    children,
    href,
    type = "button",
    onClick,
    target,
    rel,
  } = props;

  // Determine the CSS classes for the button
  const variantClass = icon
    ? ButtonIconVariant[variant]
    : ButtonVariant[variant];
  const colorClass = ButtonColorVariant[color];
  const widthClass = ButtonWidthVariant[width];
  const textClass = ButtonTextVariant[variant];

  // If there are no children, do not render the button
  if (!children) {
    return null;
  }

  // Combine all the CSS classes for the button
  const buttonClasses = `${variantClass} ${colorClass} ${widthClass} ${textClass} disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed font-semibold rounded-lg h-fit flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${props.className ?? ""}`;
  // Define the content of the button, including optional prefix and suffix
  const content = (
    <>
      {prefix && <span className="prefix">{prefix}</span>}
      {children}
      {suffix && <span className="suffix">{suffix}</span>}
    </>
  );

  // Render the button as an anchor tag if an href is provided
  if (href) {
    return (
      <a
        href={href}
        className={buttonClasses}
        aria-disabled={disabled}
        target={target}
        rel={rel}
      >
        {content}
      </a>
    );
  }
  // Render the button as a regular button if no href is provided
  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
