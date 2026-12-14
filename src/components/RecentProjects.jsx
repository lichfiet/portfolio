import { Link } from 'react-router-dom';
import projectsData from '../projects.json';

const RECENT_COUNT = 3;

/** Newest projects. Cards open the live site when there is one, otherwise the projects page. */
function RecentProjects() {
  const projects = [...projectsData]
    .sort((a, b) => new Date(b.started_date) - new Date(a.started_date))
    .slice(0, RECENT_COUNT);

  const cardClass =
    'group flex flex-col rounded-2xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 shadow-lg hover:shadow-xl transition-all duration-300 motion-safe:hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900';

  const body = (project) => (
    <>
      {project.imgSrc && (
        <div className="aspect-video overflow-hidden bg-neutral-300 dark:bg-neutral-700">
          <img
            src={project.imgSrc}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg text-black dark:text-white">
          {project.name}
          {project.liveUrl && (
            <span className="ml-1.5 text-sm text-neutral-500 dark:text-neutral-400" aria-hidden>↗</span>
          )}
        </h3>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3">
          {project.about[0]}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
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
    <section className="mt-8 px-4 md:px-0">
      <h2 className="text-center text-2xl font-medium text-black dark:text-white mb-6">
        Recent projects
      </h2>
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
      <div className="text-center mt-6 mb-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-black dark:text-white font-medium hover:underline underline-offset-4"
        >
          All projects
        </Link>
      </div>
    </section>
  );
}

export default RecentProjects;
