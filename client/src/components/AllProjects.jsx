import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

function AllProjects() {
  return (
    <section id="all-projects" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Explore My Work"
          title="All Projects"
          description="Explore the projects I've worked on, the problems they address and the solutions I've developed."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AllProjects;