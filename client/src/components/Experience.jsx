import experience from "../data/experience";
import SectionHeading from "./SectionHeading";

function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Journey"
          title="Experience"
          description="Practical experience and opportunities that have contributed to my professional growth."
        />

        <div className="space-y-6">
          {experience.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/10 bg-brand-charcoal p-6 md:p-8"
            >
              <p className="text-sm font-semibold text-brand-lilac">
                {item.period}
              </p>

              <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-white">
                {item.position}
              </h3>

              <p className="mt-2 text-brand-white/80">
                {item.organization}
              </p>

              <p className="mt-5 max-w-3xl leading-7 text-brand-white/60">
                {item.description}
              </p>

              {item.responsibilities.length > 0 && (
                <ul className="mt-5 list-inside list-disc space-y-2 text-brand-white/70">
                  {item.responsibilities.map((responsibility, index) => (
                    <li key={index}>{responsibility}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;