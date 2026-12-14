/** Screenshot if the project has one, otherwise a row of its tech logos. */
/** compact: the home page cards, which shrink with the window height on large screens */
export default function ProjectArt({ project, compact = false }) {
  const size = compact ? 'aspect-video lg:aspect-auto lg:h-[15vh]' : 'aspect-video';
  if (project.imgSrc) {
    return (
      <div className={`${size} overflow-hidden bg-neutral-300 dark:bg-neutral-700`}>
        <img
          src={project.imgSrc}
          alt=""
          loading={compact ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  const logos = project.logos ?? [];
  return (
    <div
      className={`${size} overflow-hidden flex items-center justify-center gap-4 px-6 flex-wrap ${compact ? 'lg:flex-nowrap lg:gap-3' : ''} bg-gradient-to-br from-neutral-100 to-neutral-300 dark:from-neutral-800 dark:to-neutral-950`}
      aria-hidden="true"
    >
      {logos.length === 0 ? (
        <span className="text-4xl font-semibold text-neutral-500 select-none">{project.name.slice(0, 2).toUpperCase()}</span>
      ) : (
        logos.map((logo) =>
          logo.startsWith('/') ? (
            <img key={logo} src={logo} alt="" className={`h-9 w-9 ${compact ? 'lg:h-7 lg:w-7' : ''} drop-shadow-md`} />
          ) : (
            <i key={logo} className={`${logo} text-4xl ${compact ? 'lg:text-3xl' : ''} drop-shadow-md dark:[&:not(.colored)]:text-white`} />
          )
        )
      )}
    </div>
  );
}
