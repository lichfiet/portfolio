import { Link } from 'react-router-dom';
import RecentProjects from '../components/RecentProjects';
import { GITHUB_URL, LINKEDIN_URL } from '../links';

const linkRow = 'p-1 lg:p-0.5 text-center text-black dark:text-white font-mono text-5xl lg:text-[clamp(1.6rem,5vh,3rem)]';

/**
 * On large screens the page is exactly one viewport tall (minus the nav), and the
 * hero shrinks with the window height so the recent projects always fit below it.
 */
const HomePage = function () {
  return (
    <div className="flex-grow container mx-auto mt-10 lg:mt-0 px-4 md:px-16 lg:px-24 xl:px-48 flex flex-col lg:h-[calc(100dvh-104px)] lg:min-h-[520px]">
      <div className="lg:flex-1 lg:min-h-0 grid lg:grid-cols-2 items-center gap-6 lg:gap-10 lg:py-[2vh] halo">
        <div className="flex flex-col items-center lg:items-start">
          <img
            src="/me.png"
            alt="Trevor Poulter"
            className="w-48 h-48 md:w-60 md:h-60 lg:w-[min(14rem,20vh)] lg:h-[min(14rem,20vh)] rounded-full ring-4 ring-white dark:ring-neutral-800 shadow-xl shadow-black/30 mx-auto"
          />
          <p className="mt-4 px-2 font-medium text-black dark:text-white text-base lg:text-[clamp(0.9rem,2vh,1.1rem)] max-w-prose">
            Hi, I'm <b className="text-xl lg:text-[clamp(1.3rem,3.2vh,1.8rem)] italic">Trevor Poulter</b>,
            a cloud and DevOps engineer. I use my development background and a love of operations to make
            software easier to deploy and cheaper to keep running.
          </p>
        </div>
        <nav aria-label="Sections" className="flex flex-col justify-center">
          <p className={linkRow}><Link to="/projects" className="hover:font-bold">./projects</Link></p>
          <p className={linkRow}><Link to="/about" className="hover:font-bold">./about</Link></p>
          <p className={linkRow}><a href={GITHUB_URL} className="hover:font-bold">./github</a></p>
          <p className={linkRow}><a href={LINKEDIN_URL} className="hover:font-bold">./linkedin</a></p>
        </nav>
      </div>
      <RecentProjects compact />
    </div>
  );
};

export default HomePage;
