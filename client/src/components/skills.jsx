import skills from "../data/skills";
import SectionHeading from "./SectionHeading";

function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What I Work With"
          title="Technical Skills"
          description="Technologies and tools I use to design, develop and build software solutions."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-white/10 bg-brand-charcoal p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="font-heading text-xl font-semibold text-brand-white">
                {group.category}
              </h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-brand-lilac/30 px-3 py-2 text-sm text-brand-lilac"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
