import { ProjectCard } from "./project-card";

import { projects } from "@/data/projects.data";

export function ProjectsSection() {
  return (
    <section
      className="bg-background max-w-400 mx-auto relative z-1 px-4 py-18 flex flex-col items-center gap-18"
      id="projects"
    >
      <h2 className="text-size-display text-muted-foreground">Selected Work</h2>

      <div className="flex flex-col w-full">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} index={index} project={project} />
        ))}
      </div>
    </section>
  );
}
