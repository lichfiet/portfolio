import GithubGraph from "../components/GithubGraph";

const panel =
  "rounded-2xl bg-white/95 dark:bg-neutral-900/95 ring-1 ring-black/10 dark:ring-white/10 shadow-xl shadow-black/25 p-6 md:p-8";

const linkClass = "text-black dark:text-white underline underline-offset-2 hover:no-underline";

const STACK = [
  ["devicon-python-plain colored", "Python"],
  ["devicon-fastapi-plain colored", "FastAPI"],
  ["devicon-react-original colored", "React"],
  ["devicon-tailwindcss-original colored", "Tailwind"],
  ["devicon-amazonwebservices-plain-wordmark colored", "AWS"],
  ["devicon-terraform-plain colored", "Terraform"],
  ["devicon-docker-plain colored", "Docker"],
  ["devicon-kubernetes-plain colored", "Kubernetes"],
  ["devicon-argocd-plain colored", "Argo CD"],
  ["devicon-githubactions-plain colored", "GitHub Actions"],
  ["devicon-postgresql-plain colored", "PostgreSQL"],
];

const About = function () {
  return (
    <div className="container mx-auto px-4 md:px-10 xl:px-20 pb-16 text-black dark:text-neutral-200">
      <div className="max-w-6xl mx-auto grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] items-start">
        <aside className="order-2 lg:sticky lg:top-6 space-y-6">
          <section className={panel}>
            <h2 className="text-2xl font-semibold text-black dark:text-white mb-4 text-xl lg:text-2xl">What I work with</h2>
            <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-4">
              {STACK.map(([icon, name]) => (
                <li key={name} className="flex flex-col items-center gap-1.5 text-center">
                  <i className={`${icon} text-4xl`} aria-hidden="true"></i>
                  <span className="text-xs text-neutral-600 dark:text-neutral-400">{name}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
        <div className="order-1 space-y-6 min-w-0">
        <section className={panel}>
          <h1 className="text-3xl font-bold text-black dark:text-white mb-4">About me</h1>
          <div className="space-y-3 leading-relaxed">
            <p>
              I'm Trevor Poulter, a cloud and DevOps engineer. I got married recently and my last name
              changed, so you might know me as Trevor Lichfield.
            </p>
            <p>
              I've been into computers since my family's first one, where I played a lot of Roller Coaster
              Tycoon and early Roblox. My first taste of web development was editing free HTML templates
              for an SEO project. Then came a JavaScript class in middle school, and running Minecraft
              servers in Docker with my dad. I started out in software support, where I learned SQL and how
              real systems break. These days I work on the infrastructure and automation that keeps
              software running.
            </p>
            <p>
              On the side I build{' '}
              <a href="https://openlingoapp.com" target="_blank" rel="noopener noreferrer" className={linkClass}>Open Lingo</a>,
              a free language-learning app, and I look after the website for{' '}
              <a href="https://opgd.trevorlichfield.com" target="_blank" rel="noopener noreferrer" className={linkClass}>On Point Garage Doors</a>.
            </p>
            <p>
              Away from the keyboard I'm watering my plants, rock climbing, playing video games, traveling, or
              making a good cup of coffee. I listen to a lot of K-pop and I'm learning Korean. I've been to
              Korea twice.
            </p>
          </div>
        </section>

        <section className={panel}>
          <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">On GitHub</h2>
          <GithubGraph />
        </section>


        <section className={panel}>
          <h2 className="text-2xl font-semibold text-black dark:text-white mb-3">Open source</h2>
          <p className="leading-relaxed mb-3">
            I like building things that help people, and open source is the easiest way to do that. Someday
            I'd love to work somewhere like PBS, which feels like open source for information.
          </p>
          <p className="mb-2">Projects I've contributed to:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <a href="https://github.com/grafana/loki" target="_blank" rel="noopener noreferrer" className={linkClass}>Grafana Loki</a>
              <span className="text-neutral-600 dark:text-neutral-400"> (documentation)</span>
            </li>
            <li>
              <a href="https://github.com/awsdocs/aws-doc-sdk-examples" target="_blank" rel="noopener noreferrer" className={linkClass}>AWS EventBridge examples</a>
              <span className="text-neutral-600 dark:text-neutral-400"> (documentation)</span>
            </li>
            <li>
              <a href="https://github.com/celery/celery" target="_blank" rel="noopener noreferrer" className={linkClass}>Celery</a>
              <span className="text-neutral-600 dark:text-neutral-400"> (Python distributed task queue)</span>
            </li>
          </ul>
        </section>

        <section className={panel}>
          <h2 className="text-2xl font-semibold text-black dark:text-white mb-3">Music</h2>
          <p className="leading-relaxed mb-4">
            Music has been there for a lot of my life. I like K-pop and older stuff too. Here's my geriatric
            pop playlist (pre-2000s), which I listen to all the time.
          </p>
          <iframe
            src="https://open.spotify.com/embed/playlist/0G7BnxP1X1M827QDhg0AB5?utm_source=generator"
            width="100%"
            height="400"
            frameBorder="0"
            allowFullScreen=""
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Geriatric pop playlist on Spotify"
            className="rounded-lg"
          ></iframe>
        </section>
        </div>
      </div>
    </div>
  );
};

export default About;
