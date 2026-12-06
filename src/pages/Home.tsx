import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { CORE_SKILLS, PROJECTS } from '../data/projects';

export function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    }
  }, [location.hash]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="mx-auto max-w-5xl px-6">
      {/* Hero Section */}
      <section className="py-20 sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#111827] px-3 py-1 text-xs font-medium text-[#94A3B8]">
          <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
          Tangerang Selatan, Banten, Indonesia
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Data Analyst focused on SQL, Python, and BI reporting.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          Informatics Engineering graduate and Data Analyst turning raw datasets into clear,
          actionable business insights using SQL, Python, Power BI, Tableau, and Excel.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={scrollToProjects}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#0369A1]"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="mailto:ghifaryr@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-slate-600 hover:bg-slate-800"
          >
            <Mail className="h-4 w-4 text-[#94A3B8]" />
            Contact Me
          </a>
        </div>

        {/* Core Skills */}
        <div className="mt-12 border-t border-slate-800/80 pt-8">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
            Core Skills &amp; Tools
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {CORE_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-slate-800 bg-[#111827] px-3 py-1.5 font-mono text-xs font-medium text-[#F8FAFC]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#38BDF8]">
              Selected Work
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Featured Projects
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8]">
            Case studies covering NLP, BI dashboards, and operations analytics.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              to={`/project/${project.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#94A3B8]">
                    {project.category}
                  </span>
                  {project.isDummy && (
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-medium text-[#94A3B8]">
                      Sample Layout
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#F8FAFC] group-hover:text-[#38BDF8]">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[#0F172A] px-2 py-1 font-mono text-[11px] font-medium text-[#94A3B8] ring-1 ring-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8]">
                  Case Study
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About & Background */}
      <section id="about" className="border-t border-slate-800/80 py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#38BDF8]">
              Background
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              About Me
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            <p>
              I hold a <strong className="font-semibold text-[#F8FAFC]">Bachelor of Informatics Engineering</strong> from{' '}
              <strong className="font-semibold text-[#F8FAFC]">UIN Syarif Hidayatullah Jakarta</strong> (GPA{' '}
              <span className="font-mono font-medium text-[#F8FAFC]">3.33/4.00</span>), where my
              undergraduate thesis focused on comparative machine learning sentiment analysis
              (SVM vs. Naive Bayes) on Indonesian COVID-19 social media data.
            </p>
            <p>
              Alongside my academic foundation, I gained hands-on IT operations experience
              supporting high-volume national recruitment exams at{' '}
              <strong className="font-semibold text-[#F8FAFC]">BKN (Badan Kepegawaian Negara)</strong>,
              ensuring system reliability, data integrity, and smooth execution under strict
              operational timelines.
            </p>
            <p>
              I build SQL queries, Python data pipelines, and dashboards in Power BI, Tableau,
              and Excel.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
