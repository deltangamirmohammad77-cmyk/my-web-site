import Type from "../components/Type";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

function Projects({ t }) {
  return (
    <section id="work">
      <h2><Type text={t(["پروژه‌ها", "Projects"])} /></h2>
      {PROJECTS.map((p) => (
        <ProjectCard key={p.title} p={p} t={t} />
      ))}
    </section>
  );
}

export default Projects;
