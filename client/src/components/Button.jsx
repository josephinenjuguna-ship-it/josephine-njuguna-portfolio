function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
}) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants = {
    primary:
      "bg-brand-burgundy text-brand-white hover:bg-brand-lilac hover:text-brand-black focus-visible:outline-brand-lilac",

    secondary:
      "border border-brand-lilac text-brand-lilac hover:bg-brand-lilac hover:text-brand-black focus-visible:outline-brand-lilac",

    text:
      "text-brand-lilac hover:text-brand-white focus-visible:outline-brand-lilac",
  };

  const className = `${baseStyles} ${variants[variant]}`;

  if (href) {
  return (
    <a
      href={href}
      download={href.includes(".pdf") ? "Josephine-Njuguna-CV.pdf" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}

export default Button;