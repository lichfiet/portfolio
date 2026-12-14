import { useEffect, useRef, useState } from 'react';
import projectsData from '../projects.json';
import ProjectArt from '../components/ProjectArt';

const imagesOf = (project) => project.images ?? (project.imgSrc ? [project.imgSrc] : []);

function Links({ project }) {
  if (!project.liveUrl && project.repos.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-black dark:text-white bg-neutral-200 dark:bg-neutral-700 hover:bg-neutral-300 dark:hover:bg-neutral-600 px-3 py-1.5 rounded-lg transition-colors"
        >
          <span aria-hidden>↗</span>
          View live
        </a>
      )}
      {project.repos.map((repo) => (
        <a
          key={repo.name}
          href={repo.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-neutral-800 dark:bg-neutral-600 hover:bg-neutral-700 dark:hover:bg-neutral-500 px-3 py-1.5 rounded-lg transition-colors"
        >
          <i className="fab fa-github" aria-hidden />
          {repo.name}
        </a>
      ))}
    </div>
  );
}

function Tags({ project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.techStack.map((tech) => (
        <span key={tech} className="text-xs px-2.5 py-1 rounded-full bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300">
          {tech}
        </span>
      ))}
    </div>
  );
}

/** Full write-up and every screenshot. Uses <dialog>, so Esc, focus and the backdrop come free. */
function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  const images = imagesOf(project);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
      aria-labelledby="project-title"
      className="w-[min(56rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain p-0 rounded-2xl bg-white dark:bg-neutral-900 text-black dark:text-neutral-200 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative">
        {images.length > 0 ? (
          <>
            <div className="aspect-video bg-neutral-200 dark:bg-neutral-800">
              <img key={images[shown]} src={images[shown]} alt={`${project.name}, screenshot ${shown + 1} of ${images.length}`} className="w-full h-full object-cover object-top" />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 px-6 pt-4 overflow-x-auto">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setShown(i)}
                    aria-label={`Show screenshot ${i + 1}`}
                    aria-current={i === shown}
                    className={`shrink-0 w-28 aspect-video rounded-md overflow-hidden ring-2 transition ${i === shown ? 'ring-black dark:ring-white' : 'ring-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <ProjectArt project={project} />
        )}
        <button
          type="button"
          onClick={() => ref.current.close()}
          aria-label="Close"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center"
        >
          <i className="fa-solid fa-xmark" aria-hidden />
        </button>
      </div>
      <div className="p-6 space-y-4">
        <h2 id="project-title" className="text-2xl font-semibold text-black dark:text-white">{project.name}</h2>
        <div className="space-y-3 leading-relaxed">
          {project.about.map((paragraph, i) =>
            typeof paragraph === 'string' ? (
              <p key={i}>{paragraph}</p>
            ) : (
              <section key={i}>
                <h3 className="font-semibold text-black dark:text-white mt-5 mb-1">{paragraph.title}</h3>
                <p>{paragraph.text}</p>
              </section>
            ),
          )}
        </div>
        <Tags project={project} />
        <Links project={project} />
      </div>
    </dialog>
  );
}

function ProjectCard({ project, onOpen }) {
  const more = project.about.length > 1 || project.about[0].length > 220 || imagesOf(project).length > 1;
  return (
    <article className="group rounded-2xl overflow-hidden bg-white/95 dark:bg-neutral-900/95 ring-1 ring-black/10 dark:ring-white/10 shadow-xl shadow-black/25 hover:shadow-2xl transition-shadow duration-300 flex flex-col">
      <button type="button" onClick={onOpen} className="block text-left" aria-label={`Open ${project.name}`} tabIndex={-1}>
        <ProjectArt project={project} />
      </button>
      <div className="p-5 flex flex-col flex-grow gap-4">
        <div className="flex-grow">
          <h2 className="text-xl font-semibold text-black dark:text-white mb-2">{project.name}</h2>
          <p className="text-sm text-neutral-700 dark:text-neutral-300 line-clamp-4">{project.about[0]}</p>
          {more && (
            <button type="button" onClick={onOpen} className="mt-2 text-sm font-semibold text-black dark:text-white underline underline-offset-4 hover:no-underline">
              Read more
            </button>
          )}
        </div>
        <Tags project={project} />
        <Links project={project} />
      </div>
    </article>
  );
}

function Projects() {
  const projects = [...projectsData].sort((a, b) => new Date(b.started_date) - new Date(a.started_date));
  const [open, setOpen] = useState(null);

  return (
    <div className="text-black dark:text-white container mx-auto px-4 pt-6 pb-12">
      <header className="mb-8 text-center halo">
        <h1 className="text-3xl md:text-4xl font-bold">Projects</h1>
        <p className="text-neutral-700 dark:text-neutral-300 mt-2 max-w-xl mx-auto">Things I’ve built, at work and on my own.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} onOpen={() => setOpen(project)} />
        ))}
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

export default Projects;
