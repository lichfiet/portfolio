import { Link } from 'react-router-dom';
import projectsData from '../projects.json';
import ProjectArt from './ProjectArt';

const RECENT_COUNT = 3;

/** Newest projects. Cards open the live site when there is one, otherwise the projects page. */
function RecentProjects({ compact = false }) {
  const projects = [...projectsData]
    .sort((a, b) => new Date(b.started_date) - new Date(a.started_date))
    .slice(0, RECENT_COUNT);

  const cardClass =
    'group flex flex-col rounded-2xl overflow-hidden bg-white/95 dark:bg-neutral-900/95 ring-1 ring-black/10 dark:ring-white/10 shadow-xl shadow-black/25 hover:shadow-2xl transition-all duration-300 motion-safe:hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900';

  const body = (project) => (
    <>
      <ProjectArt project={project} compact={compact} />
      <div className="p-4 lg:p-3 flex flex-col flex-grow">
        <h3 className={`font-semibold text-lg text-black dark:text-white ${compact ? "lg:line-clamp-1" : ""}`}>
          {project.name}
          {project.liveUrl && (
            <span className="ml-1.5 text-sm text-neutral-500 dark:text-neutral-400" aria-hidden>↗</span>
          )}
        </h3>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3 lg:line-clamp-2">
          {project.about[0]}
        </p>
        <div className={`mt-3 lg:mt-2 flex flex-wrap gap-1.5 ${compact ? "[@media(min-width:1024px)_and_(max-height:760px)]:hidden" : ""}`}>
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-0.5 rounded-full bg-neutral-300 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <section className="mt-10 lg:mt-2 pb-8 lg:pb-5 shrink-0">
      <div className="flex items-baseline justify-between mb-4 lg:mb-3 halo">
        <h2 className="text-2xl font-medium text-black dark:text-white">Recent projects</h2>
        <Link to="/projects" className="text-black dark:text-white font-medium hover:underline underline-offset-4">
          All projects
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {projects.map((project) =>
          project.liveUrl ? (
            <a key={project.name} href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={cardClass}>
              {body(project)}
            </a>
          ) : (
            <Link key={project.name} to="/projects" className={cardClass}>
              {body(project)}
            </Link>
          )
        )}
      </div>
    </section>
  );
}

export default RecentProjects;
