function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-lilac">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-bold text-brand-white md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-brand-white/70">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
