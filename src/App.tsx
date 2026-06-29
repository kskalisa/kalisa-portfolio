import heroArt from './assets/hero-programming.png'
import cvUrl from './assets/KalisaCV.pdf'
import mobileMapUi from './assets/mobile-map-ui.png'
import uiuxMobileScreens from './assets/uiux-mobile-screens.png'
import type { FormEvent, ReactNode } from 'react'
import { useState } from 'react'
import './App.css'

type IconName =
  | 'arrow'
  | 'briefcase'
  | 'code'
  | 'download'
  | 'figma'
  | 'github'
  | 'instagram'
  | 'layers'
  | 'linkedin'
  | 'mail'
  | 'map'
  | 'menu'
  | 'phone'
  | 'spark'
  | 'star'
  | 'whatsapp'

type Service = {
  title: string
  description: string
  icon: IconName
}

type TimelineItem = {
  title: string
  role: string
  meta: string
  location: string
}

type Project = {
  title: string
  category: string
  icon: string
  description: string
  tags: string[]
  features: string[]
  image: string
  imageAlt: string
}

type TechStack = {
  name: string
  logo: string
  accent: string
}

const contactInfo = {
  phone: '0781218195',
  phoneHref: 'tel:+250781218195',
  whatsappHref: 'https://wa.me/250781218195',
  email: 'mutabazikalisa9@gmail.com',
  emailHref: 'mailto:mutabazikalisa9@gmail.com',
  instagram: 'ks_kalisa',
  instagramHref: 'https://www.instagram.com/ks_kalisa/',
  github: 'kskalisa',
  githubHref: 'https://github.com/kskalisa/',
  linkedin: 'kalisa-mutabazi-281096391',
  linkedinHref: 'https://www.linkedin.com/in/kalisa-mutabazi-281096391/',
}

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Resume', href: '#resume' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

const services: Service[] = [
  {
    title: 'Product UI/UX Design',
    icon: 'figma',
    description:
      'Research-backed flows, wireframes, polished interfaces, and prototypes built for clear user journeys.',
  },
  {
    title: 'Full Stack Web Apps',
    icon: 'code',
    description:
      'Responsive React interfaces, practical backend integrations, and maintainable systems for real products.',
  },
  {
    title: 'Mobile Experiences',
    icon: 'phone',
    description:
      'Mobile-first product screens, design systems, and implementation-ready experiences for Android and iOS.',
  },
]

const experiences: TimelineItem[] = [
  {
    title: 'SOLVIT AFRICA',
    role: 'Frontend Developer & UI/UX Designer',
    meta: 'June 2025 - Present',
    location: 'Kigali, Rwanda',
  },
  {
    title: 'Auca Innovation Center',
    role: 'Full-Stack Developer',
    meta: 'June 2024 - June 2025',
    location: 'Kigali, Rwanda',
  },
]

const education: TimelineItem[] = [
  {
    title: 'Full Stack Development',
    role: 'Frontend, backend, and product design practice',
    meta: '2022 - Present',
    location: 'Kigali, Rwanda',
  },
  {
    title: 'UI/UX Product Design',
    role: 'Interfaces, prototyping, and design systems',
    meta: '2023 - Present',
    location: 'Remote',
  },
]

const techStacks: TechStack[] = [
  { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', accent: 'bg-orange-50' },
  { name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', accent: 'bg-blue-50' },
  { name: 'Sass', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg', accent: 'bg-pink-50' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', accent: 'bg-yellow-50' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', accent: 'bg-sky-50' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', accent: 'bg-cyan-50' },
  { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', accent: 'bg-slate-100' },
  { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', accent: 'bg-teal-50' },
  { name: 'Redux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg', accent: 'bg-violet-50' },
  { name: 'Node', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', accent: 'bg-green-50' },
  { name: 'Express', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', accent: 'bg-neutral-100' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', accent: 'bg-blue-50' },
  { name: 'Django', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', accent: 'bg-emerald-50' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', accent: 'bg-sky-50' },
  { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', accent: 'bg-purple-50' },
  { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', accent: 'bg-orange-50' },
]

const projects: Project[] = [
  {
    title: 'AgriConnect',
    category: 'Web',
    icon: 'AF',
    description: 'Full-stack agricultural platform empowering farmers with digital advisory and market access.',
    tags: ['React', 'Node.js', 'Spring Boot', 'SQL'],
    features: ['Role-based auth and secure API', 'RESTful backend architecture', 'Scalable production design'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Laptop showing code and product interface',
  },
  {
    title: 'VetLink',
    category: 'Web',
    icon: 'VL',
    description: 'Veterinary service management connecting livestock farmers with vets.',
    tags: ['Java', 'Web Technologies', 'Database'],
    features: ['Appointment scheduling system', 'Secure data handling', 'Scalable service architecture'],
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Laptop on a clean desk showing a digital interface',
  },
  {
    title: 'Herebus',
    category: 'Mobile',
    icon: 'HB',
    description: 'Smart transport management improving bus routes and passenger experience.',
    tags: ['React', 'Backend API', 'Database'],
    features: ['Integrated frontend and backend', 'User-friendly UI design', 'Real-time route management'],
    image: mobileMapUi,
    imageAlt: 'Mobile transport map UI showing route navigation and trip screens',
  },
  {
    title: 'CodeCircle',
    category: 'UI/UX',
    icon: 'CC',
    description: 'Tech club collaboration platform for communication and project coordination.',
    tags: ['React', 'Figma', 'REST API'],
    features: ['Intuitive UI/UX prototypes', 'Responsive React frontend', 'Agile team collaboration'],
    image: uiuxMobileScreens,
    imageAlt: 'UI UX mobile app screens showing dashboard, projects, and events',
  },
]

const avatars = [
  { name: 'AK', title: 'Product Lead', image: 'https://i.pravatar.cc/96?img=12' },
  { name: 'NM', title: 'Founder', image: 'https://i.pravatar.cc/96?img=32' },
  { name: 'CI', title: 'Client', image: 'https://i.pravatar.cc/96?img=47' },
]

const rotatingRoles = ['Full Stack Developer', 'UI/UX Designer', 'Mobile App Developer', 'Frontend Engineer']

function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const common = {
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 2,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
  }

  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    briefcase: (
      <>
        <path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" />
        <path d="M4 7h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
        <path d="M4 12h16" />
      </>
    ),
    code: (
      <>
        <path d="m8 9-4 3 4 3" />
        <path d="m16 9 4 3-4 3" />
        <path d="m14 5-4 14" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
    figma: (
      <>
        <path d="M12 12a4 4 0 1 1 0 8h-1a4 4 0 0 1 0-8Z" />
        <path d="M12 4h4a4 4 0 0 1 0 8h-4Z" />
        <path d="M8 4h4v8H8a4 4 0 0 1 0-8Z" />
      </>
    ),
    github: (
      <>
        <path d="M15 22v-4a4 4 0 0 0-1-3c3 0 6-2 6-6a5 5 0 0 0-1-3 4 4 0 0 0 0-3s-1 0-3 1a10 10 0 0 0-6 0C8 3 7 3 7 3a4 4 0 0 0 0 3 5 5 0 0 0-1 3c0 4 3 6 6 6a4 4 0 0 0-1 3v4" />
        <path d="M9 18c-4 1-4-2-6-2" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 13 9 5 9-5" />
        <path d="m3 18 9 5 9-5" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <path d="M2 9h4v12H2z" />
        <path d="M4 4h.01" />
      </>
    ),
    mail: (
      <>
        <path d="M4 5h16v14H4z" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    map: (
      <>
        <path d="M12 21s7-5 7-12a7 7 0 1 0-14 0c0 7 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    phone: (
      <>
        <path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
        <path d="M11 18h2" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3v4" />
        <path d="M12 17v4" />
        <path d="M3 12h4" />
        <path d="M17 12h4" />
        <path d="m6 6 3 3" />
        <path d="m15 15 3 3" />
        <path d="m18 6-3 3" />
        <path d="m9 15-3 3" />
      </>
    ),
    star: (
      <path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.4-4.2 6-.9L12 3Z" />
    ),
    whatsapp: (
      <>
        <path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.7Z" />
        <path d="M9.5 8.5c.2 3 2.1 5 5 6l1.2-1.2" />
      </>
    ),
  }

  return <svg {...common}>{paths[name]}</svg>
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-blue">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p> : null}
      <div className={align === 'center' ? 'mx-auto mt-6 h-1.5 w-28 rounded-full bg-line-soft' : 'mt-6 h-1.5 w-28 rounded-full bg-line-soft'}>
        <div className="mx-auto h-full w-10 rounded-full bg-navy" />
      </div>
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-soft/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-navy">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-soft font-display text-xl font-bold">
            KM
          </span>
          <span className="font-display text-2xl font-bold tracking-tight">Kalisa</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a className="text-sm font-bold text-slate-700 transition hover:text-blue" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="interactive-hover hidden rounded-xl bg-navy px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-navy/20 transition hover:bg-blue sm:inline-flex"
            href="#contact"
          >
            Contact Me
          </a>
          <button className="grid h-11 w-11 place-items-center rounded-xl bg-sky-soft text-navy lg:hidden" type="button" aria-label="Open menu">
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-line-soft bg-white px-4 py-2 text-sm font-bold text-navy shadow-sm">
            <Icon name="spark" className="h-4 w-4 text-blue" />
            Available for product teams and freelance work
          </div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Hello, I am <span className="text-blue">Kalisa Mutabazi</span>
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-3xl font-extrabold text-navy sm:text-4xl">
            <span>I am a</span>
            <span className="role-rotator inline-grid h-[1.25em] overflow-hidden text-blue">
              {rotatingRoles.map((role) => (
                <span className="role-word" key={role}>
                  {role}
                </span>
              ))}
            </span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Kigali-based developer and designer turning ideas into fast, elegant, human-friendly
            web and mobile experiences.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="interactive-hover inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-4 font-extrabold text-white shadow-xl shadow-navy/20 transition hover:bg-blue" href={cvUrl} download>
              <Icon name="download" />
              Download CV
            </a>
            <a className="interactive-hover inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy px-6 py-4 font-extrabold text-navy transition hover:bg-navy hover:text-white" href="#portfolio">
              See my work
              <Icon name="arrow" />
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
            {[
              ['4+', 'Years Experience'],
              ['15+', 'Projects Done'],
              ['10+', 'Happy Clients'],
            ].map(([value, label]) => (
              <div className="rounded-2xl border border-line-soft bg-white p-4 shadow-sm" key={label}>
                <strong className="font-display text-3xl text-ink">{value}</strong>
                <span className="mt-1 block text-sm font-bold text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="absolute left-8 top-6 h-72 w-72 rounded-full bg-blue/10 blur-3xl" />
          <div className="absolute bottom-8 right-4 h-64 w-64 rounded-full bg-navy/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-line-soft bg-white p-5 shadow-2xl shadow-navy/15">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-sky-soft via-white to-slate-50 p-5">
              <img
                className="mx-auto w-full max-w-[520px] rounded-[1.25rem] object-contain"
                src={heroArt}
                alt="Programming activity illustration with hands typing code on a keyboard"
              />
            </div>
          </div>

          <div className="absolute -bottom-6 left-4 rounded-2xl border border-line-soft bg-white p-4 shadow-xl">
            <div className="flex -space-x-3">
              {avatars.map((avatar) => (
                <img
                  className="h-11 w-11 rounded-full border-2 border-white object-cover"
                  src={avatar.image}
                  title={avatar.title}
                  alt={`${avatar.title} avatar`}
                  key={avatar.name}
                />
              ))}
            </div>
            <p className="mt-3 text-sm font-bold text-slate-600">Trusted by founders and teams</p>
          </div>
          <div className="absolute -right-2 top-10 rounded-2xl border border-line-soft bg-white p-4 shadow-xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500">UI/UX Activity</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-3 w-12 rounded-full bg-blue" />
              <span className="h-3 w-8 rounded-full bg-line-soft" />
              <span className="h-3 w-10 rounded-full bg-navy" />
            </div>
          </div>
          <div className="absolute -left-2 top-1/2 hidden -translate-y-1/2 rounded-2xl bg-navy p-4 text-white shadow-xl sm:block">
            <Icon name="code" className="h-6 w-6" />
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="border-y border-line-soft bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="relative">
          <div className="rounded-[2rem] bg-sky-soft p-6">
            <div className="rounded-[1.5rem] bg-white p-5 shadow-xl shadow-navy/10">
              <div className="mb-5 flex items-center gap-4">
                <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-blue to-navy text-white">
                  <span className="font-display text-2xl font-bold">KM</span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-ink">Kalisa Mutabazi</h3>
                  <p className="font-bold text-blue">Full Stack Developer & UI/UX Designer</p>
                </div>
              </div>
              <div className="grid gap-3">
                {[
                  ['Location', 'Kigali, Rwanda'],
                  ['Experience', '4+ years'],
                  ['Focus', 'Web, mobile, and product design'],
                ].map(([label, value]) => (
                  <div className="flex items-center justify-between rounded-2xl bg-sky-soft px-4 py-3" key={label}>
                    <span className="text-sm font-extrabold uppercase tracking-wider text-slate-500">{label}</span>
                    <strong className="text-right text-navy">{value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="About"
            title="I build simple, useful digital products."
            description="I create clean web and mobile experiences that are easy to use, easy to maintain, and ready for real users."
          />
          <p className="mt-8 text-lg leading-8 text-slate-600">
            I combine frontend craft, backend understanding, and UI/UX thinking to move projects from
            early concept to usable product. My work style is simple: understand the user, shape the
            flow, build the interface, and keep improving until the experience feels clear.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Clean architecture', 'Reusable components and clear project structure.'],
              ['Design systems', 'Consistent spacing, typography, states, and responsive layouts.'],
              ['Product delivery', 'Practical execution for launches, dashboards, and client work.'],
              ['Collaboration', 'Clear communication with teams, clients, and stakeholders.'],
            ].map(([title, detail]) => (
              <div className="rounded-2xl border border-line-soft bg-white p-5 shadow-sm" key={title}>
                <Icon name="spark" className="mb-4 h-5 w-5 text-blue" />
                <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I can help you build"
          description="From first design direction to production-ready pages, I focus on work that looks refined and performs well."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article className="group rounded-3xl border border-line-soft bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/10" key={service.title}>
              <div className="mb-7 grid h-16 w-16 place-items-center rounded-2xl bg-sky-soft text-blue transition group-hover:bg-blue group-hover:text-white">
                <Icon name={service.icon} className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">{service.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ResumeCard({ item, icon }: { item: TimelineItem; icon: IconName }) {
  return (
    <article className="rounded-3xl border border-line-soft bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-white">
          <Icon name={icon} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2 inline-flex rounded-full bg-sky-soft px-3 py-1 text-sm font-extrabold text-blue">
                {item.role}
              </p>
            </div>
            <span className="font-bold text-navy">{item.meta}</span>
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm font-bold text-slate-500">
            <Icon name="map" className="h-4 w-4 text-blue" />
            {item.location}
          </p>
        </div>
      </div>
    </article>
  )
}

function Resume() {
  return (
    <section id="resume" className="border-y border-line-soft bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Resume" title="Experience, education, and stack" />
        <div className="mt-14 grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <h3 className="mb-5 font-display text-2xl font-bold text-ink">Tech stack</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {techStacks.map((stack) => (
                <span
                  className={`group flex items-center gap-3 rounded-2xl border border-line-soft ${stack.accent} px-4 py-3 text-sm font-extrabold text-navy shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg`}
                  key={stack.name}
                >
                  <img className="h-7 w-7 object-contain" src={stack.logo} alt={`${stack.name} logo`} />
                  {stack.name}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-ink">Professional experience</h3>
              <div className="grid gap-4">
                {experiences.map((item) => (
                  <ResumeCard item={item} icon="briefcase" key={`${item.title}-${item.meta}`} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold text-ink">Education</h3>
              <div className="grid gap-4">
                {education.map((item) => (
                  <ResumeCard item={item} icon="layers" key={`${item.title}-${item.meta}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Portfolio() {
  const filters = ['All', ...Array.from(new Set(projects.map((project) => project.category)))]
  const [activeFilter, setActiveFilter] = useState('All')
  const visibleProjects =
    activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="portfolio" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected recent work"
          description="A curated set of web, mobile, dashboard, and product concepts shaped for professional presentation."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              className={
                filter === activeFilter
                  ? 'interactive-hover rounded-full bg-navy px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-navy/15'
                  : 'interactive-hover rounded-full border border-line-soft bg-white px-5 py-2.5 text-sm font-extrabold text-slate-600 transition hover:border-blue hover:text-blue'
              }
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={filter === activeFilter}
              key={filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              className="group relative min-h-80 overflow-hidden rounded-3xl border border-line-soft bg-slate-100 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/10 focus-within:-translate-y-1 focus-within:shadow-2xl focus-within:shadow-navy/10"
              key={project.title}
              tabIndex={0}
            >
                <img
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 group-focus-within:scale-105"
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/90 via-ink/45 to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <div className="translate-y-4 transition duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
                  <span className="mb-3 inline-flex rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-navy backdrop-blur">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-2 max-w-xl leading-7 text-white/80">{project.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'UI/UX Design',
    message: '',
  })

  const contactMethods = [
    { icon: 'phone', label: 'Phone', value: contactInfo.phone, href: contactInfo.phoneHref },
    { icon: 'mail', label: 'Email', value: contactInfo.email, href: contactInfo.emailHref },
    { icon: 'instagram', label: 'Instagram', value: `@${contactInfo.instagram}`, href: contactInfo.instagramHref },
    { icon: 'linkedin', label: 'LinkedIn', value: contactInfo.linkedin, href: contactInfo.linkedinHref },
    { icon: 'github', label: 'GitHub', value: contactInfo.github, href: contactInfo.githubHref },
  ] as const

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name || 'a visitor'}`)
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Project type: ${formData.projectType}`,
        '',
        'Message:',
        formData.message,
      ].join('\n'),
    )

    window.location.href = `${contactInfo.emailHref}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="border-y border-line-soft bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contact"
            title="Tell me about your project"
            description="Use the form for a clear project request, or reach me directly through email, phone, WhatsApp, or social platforms."
          />

          <div className="mt-10 grid gap-3">
            {contactMethods.map((method) => (
              <a
                className="interactive-hover group flex items-center gap-4 rounded-2xl border border-line-soft bg-sky-soft/60 p-4 transition hover:border-blue hover:bg-white hover:shadow-lg hover:shadow-navy/10"
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noreferrer' : undefined}
                key={method.label}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-blue shadow-sm transition group-hover:bg-blue group-hover:text-white">
                  <Icon name={method.icon as IconName} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-extrabold uppercase tracking-widest text-slate-500">{method.label}</span>
                  <strong className="mt-1 block break-words text-navy">{method.value}</strong>
                </span>
              </a>
            ))}
          </div>
        </div>

        <form className="rounded-[1.5rem] border border-line-soft bg-white p-5 shadow-2xl shadow-navy/10 sm:p-8" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-extrabold text-ink">
              Full name
              <input
                className="rounded-xl border border-line-soft bg-slate-50 px-4 py-3 font-semibold text-ink outline-none transition focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10"
                type="text"
                name="name"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                placeholder="Your name"
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-ink">
              Email address
              <input
                className="rounded-xl border border-line-soft bg-slate-50 px-4 py-3 font-semibold text-ink outline-none transition focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10"
                type="email"
                name="email"
                value={formData.email}
                onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>

          <label className="mt-5 grid gap-2 text-sm font-extrabold text-ink">
            Project type
            <select
              className="rounded-xl border border-line-soft bg-slate-50 px-4 py-3 font-semibold text-ink outline-none transition focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10"
              name="projectType"
              value={formData.projectType}
              onChange={(event) => setFormData({ ...formData, projectType: event.target.value })}
            >
              <option>UI/UX Design</option>
              <option>Frontend Development</option>
              <option>Full Stack Web App</option>
              <option>Mobile App Design</option>
              <option>Other</option>
            </select>
          </label>

          <label className="mt-5 grid gap-2 text-sm font-extrabold text-ink">
            Project details
            <textarea
              className="min-h-40 resize-y rounded-xl border border-line-soft bg-slate-50 px-4 py-3 font-semibold leading-7 text-ink outline-none transition focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10"
              name="message"
              value={formData.message}
              onChange={(event) => setFormData({ ...formData, message: event.target.value })}
              placeholder="Tell me what you want to build, improve, or design."
              required
            />
          </label>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="interactive-hover inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-6 py-4 font-extrabold text-white shadow-xl shadow-navy/20 transition hover:bg-blue" type="submit">
              Send Message
              <Icon name="arrow" />
            </button>
            <a className="interactive-hover inline-flex items-center justify-center gap-2 rounded-xl border border-line-soft px-6 py-4 font-extrabold text-navy transition hover:border-blue hover:text-blue" href={contactInfo.whatsappHref} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" />
              WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#07111f] py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p className="text-sm font-bold text-white/60">Kalisa Mutabazi. Built with React and Tailwind CSS.</p>
        <div className="flex gap-3">
          {[
            ['github', 'GitHub', contactInfo.githubHref],
            ['linkedin', 'LinkedIn', contactInfo.linkedinHref],
            ['instagram', 'Instagram', contactInfo.instagramHref],
            ['mail', 'Email', contactInfo.emailHref],
          ].map(([icon, label, href]) => (
            <a className="interactive-hover grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-blue" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} aria-label={label} key={label}>
              <Icon name={icon as IconName} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Resume />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <a className="interactive-hover fixed bottom-6 right-6 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#16a34a] text-white shadow-2xl shadow-green-700/30 transition hover:scale-105" href={contactInfo.whatsappHref} target="_blank" rel="noreferrer" aria-label="Contact on WhatsApp">
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
    </>
  )
}

export default App
