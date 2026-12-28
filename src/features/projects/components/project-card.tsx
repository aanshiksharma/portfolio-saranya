import type { PROJECT } from "@/data/projects.data";

export function ProjectCard({
  project,
  index,
}: {
  project: PROJECT;
  index: number;
}) {
  return (
    <a href={project.liveLink} className="border-t last:border-b cursor-none">
      <article
        data-project-card
        className="
          relative z-0 grid
          md:grid-cols-[2fr_1fr_300px]
          lg:grid-cols-[50px_2fr_1fr_300px]
          gap-6 py-6
          transition-all duration-300 ease-out
          hover:bg-primary
        "
      >
        <span className="max-lg:hidden font-heading text-muted-foreground">
          {"0" + (index + 1)}
        </span>

        <h3 className="text-4xl">{project.title}</h3>

        <p className="text-muted-foreground">{project.description}</p>

        <div className="group/image flex items-center justify-center min-h-50 rounded-xl overflow-hidden">
          <img
            src={project.coverImage.url}
            alt={project.coverImage.alt}
            className="
              h-full w-full object-cover object-center
              group-hover/image:scale-110
              transition ease-out duration-300
            "
          />
        </div>
      </article>
    </a>
  );
}
