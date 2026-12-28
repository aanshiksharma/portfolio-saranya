import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { ProjectCard } from "./project-card";
import { projects } from "@/data/projects.data";

export function ProjectsSection() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
    });

    const xTo = gsap.quickTo(cursor, "x", {
      duration: 0.2,
      ease: "power3.out",
    });

    const yTo = gsap.quickTo(cursor, "y", {
      duration: 0.2,
      ease: "power3.out",
    });

    const section = cursor.parentElement;

    if (!section) return;

    const handlePointerMove = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const projectCard = target.closest("[data-project-card]");

      if (!projectCard) {
        cursor.classList.remove("is-visible");
        return;
      }

      cursor.classList.add("is-visible");

      xTo(event.clientX);
      yTo(event.clientY);
    };

    const handlePointerLeave = () => {
      cursor.classList.remove("is-visible");
    };

    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
    };
  });

  return (
    <section
      className="bg-background max-w-400 mx-auto relative z-1 px-4 py-18 flex flex-col items-center gap-18"
      id="projects"
    >
      <h2 className="text-size-display text-muted-foreground">Selected Work</h2>

      <div className="flex flex-col w-full">
        <div
          ref={cursorRef}
          className="
            pointer-events-none fixed top-0 left-0 z-50
            flex items-center justify-center
            bg-primary-foreground text-primary font-normal
            p-4 w-fit aspect-square rounded-full
            opacity-0 [&.is-visible]:opacity-100
            transition ease-out duration-300
          "
        >
          View Project
        </div>

        {projects.map((project, index) => (
          <ProjectCard key={project.id} index={index} project={project} />
        ))}
      </div>
    </section>
  );
}
