import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { DashboardPreview } from '../components/DashboardPreview';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-[#F8FAFC]">Project Not Found</h1>
        <p className="mt-2 text-sm text-[#94A3B8]">
          The case study you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-4 py-2 text-sm font-medium text-white hover:bg-[#0369A1]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>

      {/* Header */}
      <header className="mt-8 border-b border-slate-800/80 pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-medium text-[#38BDF8]">
            {project.category}
          </span>
          <span className="text-slate-700">·</span>
          <span className="font-mono text-xs text-[#94A3B8]">{project.year}</span>
          <span className="text-slate-700">·</span>
          <span className="font-mono text-xs text-[#94A3B8]">{project.role}</span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-800 bg-[#111827] px-2.5 py-1 font-mono text-xs font-medium text-[#F8FAFC]"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.isDummy && (
          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-sky-900/60 bg-sky-950/40 px-4 py-3 text-xs text-sky-200 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
            <div>
              <span className="font-mono font-semibold">[Dummy Data — Sample Dashboard Layout]</span>{' '}
              This case study uses placeholder metrics and a sample layout ready to be replaced
              with real datasets and screenshots.
            </div>
          </div>
        )}
      </header>

      {/* Structured Case Study Sections */}
      <div className="mt-10 space-y-12">
        {/* 01. Business Objective & Question */}
        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            01. Business Objective &amp; Question
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            {project.objective.context}
          </p>
          <ul className="mt-4 space-y-2">
            {project.objective.questions.map((q) => (
              <li
                key={q}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F8FAFC]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                {q}
              </li>
            ))}
          </ul>
        </section>

        {/* 02. Dataset & Tools Used */}
        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            02. Dataset &amp; Tools Used
          </h2>
          <div className="mt-4 grid gap-4 rounded-xl border border-slate-800 bg-[#111827] p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Dataset Source</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                {project.datasetAndTools.datasetSource}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Volume / Scope</p>
              <p className="mt-1 font-mono text-sm font-medium text-[#F8FAFC]">
                {project.datasetAndTools.recordCount}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs font-medium text-[#94A3B8]">Tools &amp; Stack</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.datasetAndTools.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-medium text-[#F8FAFC] ring-1 ring-slate-800"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03. Data Cleaning & Preparation */}
        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            03. Data Cleaning &amp; Preparation
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.dataPreparation.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-lg border border-slate-800 bg-[#111827] px-4 py-3 text-sm text-[#94A3B8]"
              >
                <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                  0{index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 04. Dashboard & Visual Preview */}
        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            04. Dashboard &amp; Visual Preview
          </h2>
          <div className="mt-4">
            <DashboardPreview
              chartTitle={project.preview.chartTitle}
              chartSubtitle={project.preview.chartSubtitle}
              kpis={project.preview.kpis}
              bars={project.preview.bars}
            />
          </div>
        </section>

        {/* 05. Key Insights & Recommendations */}
        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            05. Key Insights &amp; Recommendations
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-[#111827] p-5">
              <h3 className="text-sm font-semibold text-[#F8FAFC]">Key Insights</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                {project.insightsAndRecommendations.insights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F8FAFC]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#111827] p-5">
              <h3 className="text-sm font-semibold text-[#F8FAFC]">Recommendations</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                {project.insightsAndRecommendations.recommendations.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
