'use client'

const projects = [
  {
    title: 'Portfolio Website',
    description:
      'Modern responsive personal portfolio with smooth animations, glassmorphism design, and dynamic sections showcasing skills and projects.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    icon: '🌐',
    gradient: 'from-violet-600/20 to-purple-600/10',
  },
  {
    title: 'E-Commerce Template',
    description:
      'Shopping website template with modern UI, product listings, cart functionality, and a clean checkout flow built for scalability.',
    tags: ['React.js', 'JavaScript', 'CSS3'],
    icon: '🛒',
    gradient: 'from-cyan-600/20 to-teal-600/10',
  },
  {
    title: 'Advanced Todo App',
    description:
      'Feature-rich task management application with user authentication, personal dashboards, and persistent data storage.',
    tags: ['React.js', 'Firebase', 'Tailwind CSS'],
    icon: '✅',
    gradient: 'from-purple-600/20 to-violet-600/10',
  },
  {
    title: 'Website Clone Project',
    description:
      'Pixel-perfect functional clone of an existing website, built to practice layout precision, responsiveness, and frontend skills.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    icon: '🔁',
    gradient: 'from-violet-600/15 to-cyan-600/15',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 bg-zinc-950 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
            What I&apos;ve built
          </p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Featured{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`group relative rounded-2xl p-7 bg-gradient-to-br ${project.gradient} border border-white/8 hover:border-violet-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-600/10 overflow-hidden`}
            >
              {/* Top gradient accent line */}
              <div className="absolute top-0 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500 group-hover:w-full transition-all duration-500" />

              <div className="relative space-y-4">
                {/* Icon + title */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl flex-shrink-0">
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-xl group-hover:text-violet-300 transition-colors duration-200">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed">{project.description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-400 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="pt-2">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-cyan-400 transition-colors duration-200 group/btn"
                  >
                    View Project
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
