/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Globe2,
  Layers3,
  Sparkles,
  Users,
  WandSparkles,
} from "lucide-react";
import { ThemeQuickControls } from "../components/ThemeQuickControls.js";

type Project = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  kind: "live" | "source";
  initials: string;
  accent: string;
};

type CatalogProject = {
  slug: string;
  category: string;
  title: string;
  description: string;
  href: string;
  linkType: "live" | "source";
};

type ProjectCategory = {
  id: string;
  label: string;
  eyebrow: string;
  description: string;
  icon: React.ElementType;
  projects: Project[];
  comingSoon: string[];
  accent: string;
};

const categories: ProjectCategory[] = [
  {
    id: "portfolios",
    label: "Portfolios",
    eyebrow: "Personal presence",
    description: "Personal websites that introduce the people behind the work.",
    icon: Users,
    accent: "emerald",
    projects: [
      {
        title: "Rishi’s Portfolio",
        description: "A personal portfolio sharing projects, skills, and a developer journey.",
        href: "https://realrishiiscool.github.io/Myweb/",
        linkLabel: "Visit portfolio",
        kind: "live",
        initials: "RP",
        accent: "emerald",
      },
    ],
    comingSoon: ["Student portfolio", "Developer profile"],
  },
  {
    id: "frontend-only",
    label: "Front end",
    eyebrow: "Interface & interaction",
    description: "Browser-based experiences focused on thoughtful interfaces and interaction.",
    icon: WandSparkles,
    accent: "violet",
    projects: [],
    comingSoon: ["Interactive experience", "UI concept", "Browser tool"],
  },
  {
    id: "static",
    label: "Static websites",
    eyebrow: "Fast & lightweight",
    description: "Useful student-made tools and experiments, linked to their live websites.",
    icon: Globe2,
    accent: "blue",
    projects: [
      {
        title: "SGPA Calculator",
        description: "A quick way for students to calculate semester grade point averages.",
        href: "https://realrishiiscool.github.io/sgpacal/",
        linkLabel: "Open website",
        kind: "live",
        initials: "SG",
        accent: "blue",
      },
      {
        title: "Backlog Buster",
        description: "A student project designed to make backlog tracking easier.",
        href: "https://backlogbuster.github.io/backlogbuster/",
        linkLabel: "Open website",
        kind: "live",
        initials: "BB",
        accent: "amber",
      },
      {
        title: "Word Games Links",
        description: "A small collection of word-game links in one place.",
        href: "https://realrishiiscool.github.io/wordgameslinks/",
        linkLabel: "Open website",
        kind: "live",
        initials: "WG",
        accent: "rose",
      },
    ],
    comingSoon: ["Student utility", "Creative experiment"],
  },
  {
    id: "full-stack",
    label: "Full stack",
    eyebrow: "UI, APIs & data",
    description: "Applications that connect a user interface to server-side features.",
    icon: Layers3,
    accent: "cyan",
    projects: [
      {
        title: "SkillSpark",
        description: "A full-stack learning project. The source repository is available; a hosted demo is coming later.",
        href: "https://github.com/realrishiiscool/skillspark-test",
        linkLabel: "View source on GitHub",
        kind: "source",
        initials: "SS",
        accent: "cyan",
      },
    ],
    comingSoon: ["Full-stack student app", "API-powered project"],
  },
];

const accentClasses: Record<string, { badge: string; icon: string; glow: string; button: string }> = {
  emerald: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
    icon: "from-emerald-500 to-teal-400",
    glow: "bg-emerald-400/20",
    button: "text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-400/10",
  },
  violet: {
    badge: "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/20",
    icon: "from-violet-500 to-fuchsia-400",
    glow: "bg-violet-400/20",
    button: "text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-400/10",
  },
  blue: {
    badge: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20",
    icon: "from-blue-600 to-cyan-400",
    glow: "bg-blue-400/20",
    button: "text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-blue-400/10",
  },
  amber: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
    icon: "from-amber-500 to-orange-400",
    glow: "bg-amber-400/20",
    button: "text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-400/10",
  },
  rose: {
    badge: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20",
    icon: "from-rose-500 to-pink-400",
    glow: "bg-rose-400/20",
    button: "text-rose-700 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-400/10",
  },
  cyan: {
    badge: "bg-cyan-50 text-cyan-700 ring-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20",
    icon: "from-cyan-500 to-blue-500",
    glow: "bg-cyan-400/20",
    button: "text-cyan-700 hover:bg-cyan-50 dark:text-cyan-300 dark:hover:bg-cyan-400/10",
  },
};

function ProjectCard({ project }: { project: Project; key?: React.Key }) {
  const colors = accentClasses[project.accent];
  const LinkIcon = project.kind === "source" ? Github : ExternalLink;

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_30px_-20px_rgba(15,23,42,0.32)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_20px_50px_-26px_rgba(15,23,42,0.35)] dark:border-[#263449] dark:bg-[#101a2c] dark:hover:border-slate-600">
      <div className="relative h-44 overflow-hidden border-b border-slate-100 bg-slate-950 p-4 dark:border-[#263449]">
        <div className={`absolute -right-8 -top-14 h-48 w-48 rounded-full blur-3xl ${colors.glow}`} />
        <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-2xl">
          <div className="flex h-9 items-center gap-1.5 border-b border-white/10 px-3">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-2 truncate font-mono text-[10px] text-slate-400">{project.title.toLowerCase().replaceAll(" ", "-")}</span>
            <Globe2 className="ml-auto h-3.5 w-3.5 text-slate-500" />
          </div>
          <div className="flex flex-1 items-center justify-between px-5">
            <div className="space-y-2.5">
              <div className={`h-2 w-24 rounded-full bg-gradient-to-r ${colors.icon}`} />
              <div className="h-2 w-36 rounded-full bg-white/75" />
              <div className="h-2 w-28 rounded-full bg-white/25" />
              <div className={`mt-3 inline-flex rounded-lg bg-gradient-to-r px-3 py-1.5 text-[9px] font-bold text-slate-950 ${colors.icon}`}>PROJECT PREVIEW</div>
            </div>
            <div className={`flex h-16 w-16 items-center justify-center rounded-[1.35rem] bg-gradient-to-br text-xl font-black text-white shadow-lg ${colors.icon}`}>
              {project.initials}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ring-1 ring-inset ${colors.badge}`}>
            {project.kind === "source" ? <Github className="h-3 w-3" /> : <Globe2 className="h-3 w-3" />}
            {project.kind === "source" ? "Source repository" : "Live website"}
          </span>
          {project.kind === "live" && <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online link</span>}
        </div>
        <h3 className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">{project.title}</h3>
        <p className="mt-2 min-h-[3rem] text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-[#101a2c] ${colors.button}`}
        >
          <LinkIcon className="h-4 w-4" />
          {project.linkLabel}
          <ArrowUpRight className="ml-auto h-4 w-4 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </a>
      </div>
    </article>
  );
}

function ComingSoonCard({ title, accent }: { title: string; accent: string; key?: React.Key }) {
  const colors = accentClasses[accent];

  return (
    <article className="flex min-h-[19rem] flex-col justify-between rounded-3xl border border-dashed border-slate-300 bg-white/60 p-5 sm:p-6 dark:border-slate-700 dark:bg-[#101a2c]/60">
      <div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm ${colors.icon}`}>
          <Sparkles className="h-5 w-5" />
        </div>
        <h3 className="mt-5 text-lg font-bold text-slate-700 dark:text-slate-200">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">A place for the next student idea to land.</p>
      </div>
      <span className={`mt-6 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${colors.badge}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" /> Coming soon
      </span>
    </article>
  );
}

function CategorySection({ category }: { category: ProjectCategory; key?: React.Key }) {
  const Icon = category.icon;

  return (
    <section id={category.id} className="scroll-mt-28 py-12 sm:py-16">
      <div className="mb-7 flex flex-col justify-between gap-5 sm:mb-9 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${accentClasses[category.accent].icon}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">{category.eyebrow}</p>
              <h2 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">{category.label}</h2>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">{category.description}</p>
        </div>
        <span className="w-fit rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-500 dark:border-[#263449] dark:bg-[#101a2c] dark:text-slate-300">
          {category.projects.length} {category.projects.length === 1 ? "project" : "projects"} · {category.comingSoon.length} slots open
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {category.projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        {category.comingSoon.map((title) => <ComingSoonCard key={title} title={title} accent={category.accent} />)}
      </div>
    </section>
  );
}

export function StudentWebsitesPage() {
  const [displayCategories, setDisplayCategories] = useState(categories);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/public/student-projects")
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Project catalog unavailable")))
      .then((payload: { projects?: CatalogProject[] }) => {
        if (cancelled || !Array.isArray(payload.projects)) return;
        const projects = payload.projects;
        const nextCategories = categories.map((category) => ({
          ...category,
          projects: projects
            .filter((project) => project.category === category.id)
            .map((project, index): Project => ({
              title: project.title,
              description: project.description,
              href: project.href,
              linkLabel: project.linkType === "source" ? "View source on GitHub" : "Open website",
              kind: project.linkType,
              initials: project.title.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase(),
              accent: category.id === "portfolios" ? "emerald" : category.id === "full-stack" ? "cyan" : category.accent === "blue" ? ["blue", "amber", "rose"][index % 3] : category.accent,
            })),
        }));
        setDisplayCategories(nextCategories);
      })
      .catch(() => {
        // Keep the bundled sample catalog available in Vite-only previews.
      });
    return () => { cancelled = true; };
  }, []);

  const totalProjects = displayCategories.reduce((count, category) => count + category.projects.length, 0);
  const liveSites = displayCategories.reduce((count, category) => count + category.projects.filter((project) => project.kind === "live").length, 0);
  const fullStackCount = displayCategories.find((category) => category.id === "full-stack")?.projects.length ?? 0;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f8fd] font-sans text-slate-900 selection:bg-blue-500/20 dark:bg-[#0a1220] dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-[#263449] dark:bg-[#0b1120]/90">
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <img src="/mr-logo-icon.png" alt="MR Technologies" className="h-9 w-9 shrink-0 object-contain brand-logo-preserve" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-black tracking-tight text-slate-950 dark:text-white">MR TECHNOLOGIES</span>
              <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">Student showcase</span>
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link to="/" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white sm:inline-flex">Home</Link>
            <ThemeQuickControls compact />
            <Link to="/student/login" className="inline-flex h-9 items-center gap-2 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:h-10 sm:px-4 sm:text-sm">
              Student Login <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden border-b border-slate-200/80 bg-white dark:border-[#263449] dark:bg-[#0d1728]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_25%,rgba(59,130,246,0.13),transparent_30%),radial-gradient(circle_at_20%_90%,rgba(16,185,129,0.10),transparent_28%)]" />
          <div className="absolute inset-0 -z-10 opacity-40 dark:opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.18) 1px, transparent 1px)", backgroundSize: "36px 36px", maskImage: "linear-gradient(to bottom, black, transparent 90%)" }} />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-800 shadow-sm dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" /> Built by students · Shared with the world
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.06] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                Ideas from the classroom, <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">out in the world.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
                Explore websites, tools, portfolios, and full-stack projects created by MR Technologies learners. Every project starts with someone learning by building.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#project-gallery" className="inline-flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">
                  Explore student work <ArrowDown className="h-4 w-4" />
                </a>
                <span className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 text-sm font-semibold text-slate-600 dark:border-[#263449] dark:bg-[#101a2c]/80 dark:text-slate-300">
                  <Code2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> New projects added over time
                </span>
              </div>
              <div className="mt-9 flex flex-wrap gap-6 border-t border-slate-200/80 pt-6 dark:border-[#263449]">
                <div><strong className="block text-2xl font-black text-slate-950 dark:text-white">{totalProjects}</strong><span className="text-xs font-medium text-slate-500 dark:text-slate-400">Featured projects</span></div>
                <div className="h-10 w-px bg-slate-200 dark:bg-[#263449]" />
                <div><strong className="block text-2xl font-black text-slate-950 dark:text-white">{liveSites}</strong><span className="text-xs font-medium text-slate-500 dark:text-slate-400">Live websites</span></div>
                <div className="h-10 w-px bg-slate-200 dark:bg-[#263449]" />
                <div><strong className="block text-2xl font-black text-slate-950 dark:text-white">{fullStackCount}</strong><span className="text-xs font-medium text-slate-500 dark:text-slate-400">Full-stack source</span></div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-blue-500/15 via-cyan-400/10 to-emerald-400/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-3 shadow-[0_35px_100px_-45px_rgba(15,23,42,.45)] dark:border-[#263449] dark:bg-[#101a2c]">
                <div className="overflow-hidden rounded-[1.5rem] bg-[#0b1220] text-white">
                  <div className="flex h-11 items-center gap-2 border-b border-white/10 px-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <div className="mx-auto flex h-6 max-w-48 flex-1 items-center justify-center rounded-md bg-white/5 font-mono text-[9px] text-slate-400">student-projects.dev</div>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" />
                  </div>
                  <div className="grid min-h-[17rem] grid-cols-[.8fr_1.2fr] gap-4 p-5 sm:p-7">
                    <div className="flex flex-col justify-between">
                      <div>
                        <div className="inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.14em] text-emerald-300">Selected work</div>
                        <h2 className="mt-4 text-xl font-black leading-tight sm:text-2xl">Make it.<br /><span className="text-cyan-300">Ship it.</span></h2>
                        <p className="mt-2 max-w-36 text-[10px] leading-5 text-slate-400 sm:text-xs">Real student projects, made visible.</p>
                      </div>
                      <div className="flex items-center gap-2 text-[9px] font-semibold text-slate-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> 4 live links</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 self-center">
                      <div className="col-span-2 flex h-20 items-end rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 p-3 text-xs font-black shadow-lg shadow-blue-500/20">SGPA Calculator</div>
                      <div className="flex h-20 items-end rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-400 p-3 text-[10px] font-bold">Portfolio</div>
                      <div className="flex h-20 items-end rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-300 p-3 text-[10px] font-bold text-emerald-950">SkillSpark</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 bg-white/[.03] px-5 py-3 font-mono text-[9px] text-slate-400 sm:px-7">
                    <span>LEARN · BUILD · SHARE</span><FolderGit2 className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="project-gallery" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="sticky top-[4.25rem] z-30 -mx-4 border-b border-slate-200/80 bg-[#f5f8fd]/90 px-4 py-3 backdrop-blur-xl dark:border-[#263449] dark:bg-[#0a1220]/90 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto">
              <span className="mr-2 hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-[.18em] text-slate-400 sm:inline">Browse by type</span>
              {displayCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <a key={category.id} href={`#${category.id}`} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-300 hover:text-blue-700 dark:border-[#263449] dark:bg-[#101a2c] dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-blue-300">
                    <Icon className="h-3.5 w-3.5" /> {category.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="pt-8">
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[.2em] text-blue-600 dark:text-blue-300"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Project directory</div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Made by learners. Ready to explore.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">Browse by project type. Live websites open in a separate tab; full-stack entries can link to their source while a hosted demo is being prepared.</p>
          </div>

          {displayCategories.map((category) => <CategorySection key={category.id} category={category} />)}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white dark:border-[#263449] dark:bg-[#0d1728]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img src="/mr-logo-icon.png" alt="" className="h-8 w-8 object-contain brand-logo-preserve" />
            <div><p className="text-xs font-extrabold text-slate-900 dark:text-white">MR TECHNOLOGIES</p><p className="text-[11px] text-slate-500 dark:text-slate-400">Student work showcase</p></div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Have a project to share? Ask your instructor about getting it featured.</p>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 dark:text-blue-300">Back to home <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </footer>
    </div>
  );
}

export default StudentWebsitesPage;
