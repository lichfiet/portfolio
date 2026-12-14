/** Screenshot if the project has one, otherwise a row of its tech logos. */
export default function ProjectArt({ project, className = '' }) {
  if (project.imgSrc) {
    return (
      <div className={`aspect-video overflow-hidden bg-neutral-300 dark:bg-neutral-700 ${className}`}>
        <img
          src={project.imgSrc}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  const logos = project.logos ?? [];
  return (
    <div
      className={`aspect-video flex items-center justify-center gap-5 px-6 flex-wrap bg-gradient-to-br from-neutral-100 to-neutral-300 dark:from-neutral-800 dark:to-neutral-950 ${className}`}
      aria-hidden="true"
    >
      {logos.length === 0 ? (
        <span className="text-4xl font-semibold text-neutral-500 select-none">{project.name.slice(0, 2).toUpperCase()}</span>
      ) : (
        logos.map((logo) =>
          logo.startsWith('/') ? (
            <img key={logo} src={logo} alt="" className="h-11 w-11 drop-shadow-md" />
          ) : (
            <i key={logo} className={`${logo} text-5xl drop-shadow-md dark:[&:not(.colored)]:text-white`} />
          )
        )
      )}
    </div>
  );
}
