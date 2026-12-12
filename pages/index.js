import Link from 'next/link';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import { HeroFlow, Marquee, Reveal, StackVisual } from '@/components/motion';
import { CTABand, IconBadge, Picture, ProjectCard, SectionHeader } from '@/components/ui';
import { company, heroSlides, projects, services } from '@/lib/content';

export default function Home() {
  const core = services.find((s) => s.core);
  const supporting = services.filter((s) => !s.core);

  return (
    <>
      <Seo />

      {/* Hero */}
      <section className="relative -mt-16 overflow-hidden bg-white pt-16 md:-mt-20 md:pt-20">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]" aria-hidden="true" />
        <div className="absolute -top-32 left-1/2 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent-100 via-accent-200 to-accent-100 opacity-60 blur-3xl" aria-hidden="true" />

        <div className="container relative grid items-center gap-12 pb-14 pt-10 md:pt-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-accent-200 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span> Software · Embedded systems · Engineering
            </span>
            <h1 className="mt-6 animate-fade-up text-5xl font-extrabold leading-[1.05] text-ink [animation-delay:80ms] sm:text-6xl lg:text-7xl">
              Where{' '}
              <span className="text-accent-500">hardware</span>
              <br />
              meets{' '}
              <span className="text-accent-500">software</span>.
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-slate-600 [animation-delay:160ms]">
              {company.description}
            </p>
            <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Start a project <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/projects" className="btn-ghost">
                See our work
              </Link>
            </div>
          </div>
          <div className="animate-fade-up [animation-delay:300ms]">
            <HeroFlow slides={heroSlides} />
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="relative overflow-hidden bg-brand-950 py-10">
        <div className="relative mb-6 flex items-center justify-center gap-4 px-5">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-accent-400/70 sm:w-20" />
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-accent-300">Platforms & tools we build with</p>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-accent-400/70 sm:w-20" />
        </div>
        <div className="relative">
          <Marquee />
        </div>
      </section>

      {/* Full stack: every layer, one team */}
      <section className="relative overflow-hidden bg-white py-16 lg:py-20">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" aria-hidden="true" />
        <div className="absolute right-0 top-1/2 h-[380px] w-[620px] -translate-y-1/2 rounded-full bg-accent-100 opacity-60 blur-3xl" aria-hidden="true" />
        <div className="container relative grid items-center gap-14 lg:grid-cols-2">
          <SectionHeader
            eyebrow="How it fits together"
            title="Every layer of a connected system, under one roof"
            subtitle="From the wall socket to the phone screen: we design the electronics, write the firmware, build the app and install it. One team, one contract."
          />
          <Reveal from="scale">
            <StackVisual />
          </Reveal>
        </div>
      </section>

      {/* Core: embedded */}
      <section className="container py-16 lg:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal from="left">
            <Picture src={core.image} alt="Custom embedded electronics we built" className="shadow-xl shadow-brand-900/10" />
          </Reveal>
          <div>
            <SectionHeader eyebrow="Our core" title={core.name} subtitle={core.summary} />
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {core.items.map((it) => (
                <li key={it.title} className="flex items-start gap-2 text-sm font-medium text-ink">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" strokeWidth={2.5} /> {it.title}
                </li>
              ))}
            </ul>
            <Link href="/services#embedded" className="btn-primary mt-8">
              Explore embedded services <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Supporting services */}
      <section className="bg-slate-50/70 py-16 lg:py-20">
        <div className="container">
        <SectionHeader
          center
          eyebrow="Around the core"
          title="Everything a smart system needs to succeed"
          subtitle="Our supporting services make sure the devices we build are powered, connected, usable — and that there are people trained to run them."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {supporting.map((s, i) => (
            <Reveal key={s.slug} delay={i * 120}>
              <Link href={`/services#${s.slug}`} className="card card-hover group block h-full overflow-hidden p-0">
                <Picture src={s.image} alt={s.name} aspect="aspect-[16/10]" rounded="rounded-none" />
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <IconBadge name={s.icon} color="brand" />
                    <h3 className="text-lg font-bold">{s.name}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{s.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                    Learn more <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 lg:py-20">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader eyebrow="Featured work" title="Built, wired and shipped" subtitle="A look at the kind of systems we design and deliver." />
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
              All projects <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {projects.filter((p) => p.featured).map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
