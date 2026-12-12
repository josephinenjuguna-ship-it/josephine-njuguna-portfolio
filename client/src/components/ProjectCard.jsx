import Button from "./Button";
import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-brand-charcoal transition-transform duration-300 hover:-translate-y-2">
      <div className="flex h-52 items-center justify-center bg-brand-black">
        <span className="font-heading text-3xl text-brand-lilac">
          {project.title}
        </span>
      </div>

      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-lilac">
          {project.category}
        </p>

        <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-white">
          {project.title}
        </h3>

        <p className="mt-4 leading-7 text-brand-white/70">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-brand-lilac/30 px-3 py-1 text-xs text-brand-lilac"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-6">
            <Link
             to={`/projects/${project.id}`}
             className="text-sm font-semibold text-brand-lilac hover:underline"
         >
             Explore Case Study →
            </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && (
            <Button href={project.github} variant="secondary">
              View Code
            </Button>
          )}

          {project.liveDemo && (
            <Button href={project.liveDemo}>
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
