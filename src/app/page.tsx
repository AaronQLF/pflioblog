import Header from '../components/Header';
import SkillTreeCard from '../components/SkillTreeCard';
import ExperienceCard from '../components/ExperienceCard';
import EducationCard from '../components/EducationCard';
import ProjectsCard from '../components/ProjectsCard';
import BooksCard from '../components/BooksCard';
import BlogCard from '../components/BlogCard';
import TutorialsCard from '../components/TutorialsCard';
import ActivityGraph from '../components/ActivityGraph';
import MacWindowCard from '../components/MacWindowCard';
import FadeIn from '../components/FadeIn';
import { getAllPosts } from '../lib/blog';
import { getAllTutorialFolders } from '../lib/tutorials';

export default function Home() {
  const recentPosts = getAllPosts();
  const tutorialFolders = getAllTutorialFolders();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const profileSrc = `${basePath}/images/profile.png`;

  return (
    <main className="min-h-screen pb-16">
      <Header />

      <FadeIn>
        <section className="container mt-6 sm:mt-8 mb-10 relative">
          {/* Floating Retro Kaomojis / Sticky notes */}
          <div className="hidden lg:block absolute -top-3 -left-6 kaomoji-tag z-10 select-none">
            [ ^ ω ^ ]
          </div>
          <div className="hidden lg:block absolute top-10 -right-6 kaomoji-tag z-10 select-none">
            [ &#123; ^-^ &#125; ]
          </div>
          <div className="hidden lg:block absolute -bottom-4 left-10 kaomoji-tag z-10 select-none">
            [ ¯\_(ツ)_/¯ ]
          </div>

          <MacWindowCard title="C:\HAROUN\BIO.TXT" actionText="PORT: 8080 · MONTREAL">
            <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
              {/* Retro Scanned Photograph Frame */}
              <figure className="shrink-0 mx-auto md:mx-0 w-full max-w-[180px] md:max-w-[200px]">
                <div className="retro-inset p-1 bg-white dark:bg-black shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profileSrc}
                    alt="Aaron (Haroun) Guessous"
                    className="w-full aspect-[4/5] object-cover object-center grayscale-30 contrast-110"
                    width={480}
                    height={600}
                    fetchPriority="high"
                  />
                  <figcaption className="text-center font-mono text-[11px] font-bold text-black dark:text-[#33ff33] pt-1">
                    Fig. 1.0: Aaron (Haroun) Guessous
                  </figcaption>
                </div>
              </figure>

              <div className="min-w-0 flex-1 space-y-4">
                {/* Under Construction / Status Banner */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="retro-outset bg-yellow-200 text-black text-xs font-mono font-bold px-2 py-0.5 border border-yellow-600 inline-flex items-center gap-1">
                    <span>⚠️</span>
                    <span>UNDER CONSTRUCTION</span>
                  </div>
                  <div className="retro-inset bg-black text-[#00ff00] text-xs font-mono px-2 py-0.5 inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#00ff00] inline-block animate-pulse"></span>
                    <span>SYSTEM ONLINE</span>
                  </div>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-4xl font-serif font-bold leading-tight text-black dark:text-[#33ff33]">
                    Hi, I&apos;m Aaron (Haroun) Guessous.
                  </h1>
                  <p className="text-xs font-mono text-[#555555] dark:text-[#00aa00] mt-0.5">
                    [ML Researcher / Computer Scientist / Montreal, QC]
                  </p>
                </div>

                <div className="text-[15px] sm:text-base leading-relaxed text-black dark:text-[#33ff33] font-serif border-t border-t-[#808080] border-b border-b-white pt-3 pb-3">
                  <p>
                    Engineer, ML researcher, and amateur runner. Co-founded{' '}
                    <b>Divitae Eventure</b>, a systematic quantitative trading fund where 15% of annual profits go directly to leukemia research.
                  </p>
                </div>

                {/* Retro Push Button Links */}
                <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
                  <a
                    href="mailto:haroun.guessous@mail.mcgill.ca"
                    className="retro-btn"
                  >
                    <span>✉</span> Send Electronic Mail
                  </a>
                  <a
                    href="https://github.com/AaronQLF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn"
                  >
                    <span>💻</span> GitHub Repository
                  </a>
                  <a
                    href="https://www.goodreads.com/user/show/150192618-haroun-guessous"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn"
                  >
                    <span>📚</span> Goodreads Profile
                  </a>
                </div>
              </div>
            </div>
          </MacWindowCard>
        </section>
      </FadeIn>

      <div className="container space-y-10 sm:space-y-12">
        <FadeIn>
          <section id="skills" className="w-full">
            <SkillTreeCard />
          </section>
        </FadeIn>

        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section id="experience">
              <ExperienceCard />
            </section>
            <FadeIn delay={100}>
              <section id="education">
                <EducationCard />
              </section>
            </FadeIn>
          </div>
        </FadeIn>

        <FadeIn>
          <section id="reading" className="w-full">
            <BooksCard />
          </section>
        </FadeIn>

        <FadeIn>
          <section id="blog" className="w-full">
            <BlogCard posts={recentPosts} />
          </section>
        </FadeIn>

        <FadeIn>
          <section id="tutorials" className="w-full">
            <TutorialsCard folders={tutorialFolders} />
          </section>
        </FadeIn>

        <FadeIn>
          <section>
            <ActivityGraph />
          </section>
        </FadeIn>

        <FadeIn>
          <section id="projects">
            <ProjectsCard />
          </section>
        </FadeIn>
      </div>
    </main>
  );
}
