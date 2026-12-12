import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === Number(id)
  );

  if (!project) {
    return (
      <main className="min-h-screen px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold text-brand-white">
            Project not found
          </h1>

          <Link
            to="/"
            className="mt-6 inline-block text-brand-lilac hover:underline"
          >
            Return to homepage
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-5xl">

        {/* Back Navigation */}
        <Link
          to="/#all-projects"
          className="text-sm text-brand-lilac transition-colors hover:text-brand-white hover:underline"
        >
          ← Back to Projects
        </Link>

        {/* Project Introduction */}
        <header className="mt-10 border-b border-white/10 pb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-lilac">
            {project.category}
          </p>

          <h1 className="mt-4 font-heading text-4xl font-bold text-brand-white md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-brand-white/70">
            {project.description}
          </p>


          
        <div className="mt-6 flex flex-wrap gap-3">
  <span className="rounded-full border border-brand-burgundy/40 bg-brand-charcoal px-4 py-2 text-sm text-brand-lilac">
    Role: {project.role}
  </span>

  <span className="rounded-full border border-white/10 bg-brand-charcoal px-4 py-2 text-sm text-brand-white/70">
    {project.team}
  </span>

  <span className="rounded-full border border-white/10 bg-brand-charcoal px-4 py-2 text-sm text-brand-white/70">
    Period: {project.period}
  </span>

  <span className="rounded-full border border-white/10 bg-brand-charcoal px-4 py-2 text-sm text-brand-white/70">
    Duration: {project.duration}
  </span>
        </div>



          <div className="mt-8 flex flex-wrap gap-4">
            {project.github && (
              <Button href={project.github}>
                GitHub Repository
              </Button>
            )}

            {project.liveDemo && (
              <Button href={project.liveDemo} variant="secondary">
                Live Demo
              </Button>
            )}
          </div>
        </header>

        {/* Problem Statement */}
        <section className="border-b border-white/10 py-12">
          <SectionHeading
            eyebrow="The Challenge"
            title="Problem Statement"
          />

          <p className="leading-8 text-brand-white/70">
            {project.problem}
          </p>
        </section>

        
{/* Project Preview */}
{project.images?.length > 0 && (
  <section className="space-y-6 border-b border-white/10 py-12">
    <SectionHeading
      eyebrow="Visual Showcase"
      title="Project Preview"
    />

    <div className="grid gap-6 md:grid-cols-2">
      {project.images.map((image, index) => (
        <figure
          key={index}
          className="overflow-hidden rounded-2xl border border-white/10 bg-brand-charcoal"
        >
          <img
            src={image.src}
            alt={image.alt}
            className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
          />

          <figcaption className="p-4 text-sm text-brand-white/60">
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
)}


        {/* Objectives */}
        <section className="border-b border-white/10 py-12">
          <SectionHeading
            eyebrow="Project Goals"
            title="Objectives"
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {project.objectives.map((objective, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-brand-charcoal p-6 transition-all duration-300 hover:border-brand-burgundy"
              >
                <span className="font-heading text-2xl text-brand-lilac">
                  0{index + 1}
                </span>

                <p className="mt-4 leading-7 text-brand-white/70">
                  {objective}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="border-b border-white/10 py-12">
          <SectionHeading
            eyebrow="My Process"
            title="Approach"
          />

          <p className="leading-8 text-brand-white/70">
            {project.approach}
          </p>
        </section>


{/* My Contributions */}
{project.contributions?.length > 0 && (
  <section className="border-b border-white/10 py-12">
    <SectionHeading
      eyebrow="My Role"
      title="My Contributions"
      description="The areas I worked on during the development of this project."
    />

    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {project.contributions.map((contribution, index) => (
        <div
          key={index}
          className="rounded-xl border border-white/10 bg-brand-charcoal p-6 transition-all duration-300 hover:border-brand-burgundy"
        >
          <span className="font-heading text-2xl text-brand-lilac">
            0{index + 1}
          </span>

          <p className="mt-4 leading-7 text-brand-white/70">
            {contribution}
          </p>
        </div>
      ))}
    </div>
  </section>
)}


        {/* Key Features */}
        <section className="border-b border-white/10 py-12">
          <SectionHeading
            eyebrow="What It Offers"
            title="Key Features"
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {project.features.map((feature, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-xl border border-white/10 bg-brand-charcoal p-6 transition-all duration-300 hover:border-brand-burgundy"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-burgundy/20 text-sm font-semibold text-brand-lilac">
                  {index + 1}
                </span>

                <p className="leading-7 text-brand-white/70">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies */}
        <section className="border-b border-white/10 py-12">
          <SectionHeading
            eyebrow="Built With"
            title="Technology Stack"
            description="The tools and technologies used in developing this project."
          />

          <div className="mt-8 flex flex-wrap gap-4">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-xl border border-brand-burgundy/40 bg-brand-charcoal px-5 py-3 text-sm font-medium text-brand-lilac transition-all duration-300 hover:border-brand-lilac hover:bg-brand-burgundy/20 hover:text-brand-white"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        {/* Challenges and Solutions */}
        <section className="border-b border-white/10 py-12">
          <SectionHeading
            eyebrow="Problem Solving"
            title="Challenges & Solutions"
            description="Some of the technical challenges encountered during development and how they were addressed."
          />

          <div className="mt-8 space-y-6">
            {project.challenges.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-brand-charcoal p-6 transition-all duration-300 hover:border-brand-burgundy md:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-burgundy/20 text-sm font-semibold text-brand-lilac">
                    {index + 1}
                  </span>

                  <h3 className="font-heading text-xl font-semibold text-brand-white">
                    Challenge
                  </h3>
                </div>

                <p className="mt-4 leading-8 text-brand-white/70">
                  {item.challenge}
                </p>

                <div className="my-6 border-t border-white/10" />

                <h3 className="font-heading text-lg font-semibold text-brand-lilac">
                  Solution
                </h3>

                <p className="mt-3 leading-8 text-brand-white/70">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="border-b border-white/10 py-12">
          <SectionHeading
            eyebrow="Project Outcome"
            title="Results"
            description="The outcome and value delivered by this project."
          />

          <div className="mt-8 rounded-2xl border border-brand-burgundy/40 bg-brand-charcoal p-8 md:p-10">
            <div className="mb-5 h-1 w-16 rounded-full bg-brand-burgundy" />

            <p className="text-lg leading-9 text-brand-white/80">
              {project.results}
            </p>
          </div>
        </section>

        
{/* Lessons Learned */}
<section className="py-12">
  <SectionHeading
    eyebrow="Reflection & Growth"
    title="Lessons Learned"
    description="Key insights and skills gained throughout the development process."
  />

  <div className="mt-8 rounded-2xl border border-white/10 bg-brand-charcoal p-8 md:p-10">
    <div className="mb-5 flex items-center gap-3">
      <span className="h-2 w-2 rounded-full bg-brand-lilac" />
      <span className="text-sm font-semibold uppercase tracking-widest text-brand-lilac">
        Developer Reflection
      </span>
    </div>

    <p className="text-lg leading-9 text-brand-white/80">
      {project.lessonsLearned}
    </p>
  </div>
</section>


        {/* Return Navigation */}
        <div className="border-t border-white/10 pt-8">
          <Link
            to="/#all-projects"
            className="inline-flex items-center gap-2 text-brand-lilac transition-colors hover:text-brand-white"
          >
            ← Explore More Projects
          </Link>
        </div>

      </div>
    </main>
  );
}

export default ProjectDetails;