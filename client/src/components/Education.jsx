import education from "../data/education";
import SectionHeading from "./SectionHeading";

function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="My Learning Journey"
          title="Education & Training"
          description="My academic background and professional training have helped build my foundation in technology and software development."
        />

        <div className="relative ml-3 space-y-10 border-l border-brand-lilac/30 pl-8">
          {education.map((item) => (
            <article key={item.id} className="relative">
              <span className="absolute -left-[39px] top-2 h-4 w-4 rounded-full border-2 border-brand-lilac bg-brand-black" />

              <div className="rounded-2xl border border-white/10 bg-brand-charcoal p-6">
                <p className="text-sm font-semibold text-brand-lilac">
                  {item.achievement}
                </p>

                <h3 className="mt-3 font-heading text-xl font-semibold text-brand-white">
                  {item.qualification}
                </h3>

                <p className="mt-2 text-brand-white/80">
                  {item.institution}
                </p>

                <p className="mt-4 leading-7 text-brand-white/60">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
