'use client'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: '⌨️',
    gradient: 'from-violet-600/20 to-violet-600/5',
    borderColor: 'border-violet-500/20',
    skills: [
      { name: 'C++', color: 'bg-blue-500/15 text-blue-300 border-blue-500/20' },
      { name: 'Python', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/20' },
      { name: 'JavaScript', color: 'bg-amber-500/15 text-amber-300 border-amber-500/20' },
      { name: 'TypeScript', color: 'bg-blue-400/15 text-blue-300 border-blue-400/20' },
    ],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    gradient: 'from-cyan-600/20 to-cyan-600/5',
    borderColor: 'border-cyan-500/20',
    skills: [
      { name: 'React.js', color: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20' },
      { name: 'Next.js', color: 'bg-white/10 text-zinc-300 border-white/20' },
      { name: 'Tailwind CSS', color: 'bg-teal-500/15 text-teal-300 border-teal-500/20' },
      { name: 'HTML5', color: 'bg-orange-500/15 text-orange-300 border-orange-500/20' },
      { name: 'CSS3', color: 'bg-blue-500/15 text-blue-300 border-blue-500/20' },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    gradient: 'from-purple-600/20 to-purple-600/5',
    borderColor: 'border-purple-500/20',
    skills: [
      { name: 'VS Code', color: 'bg-blue-500/15 text-blue-300 border-blue-500/20' },
      { name: 'Git & GitHub', color: 'bg-orange-500/15 text-orange-300 border-orange-500/20' },
      { name: 'Vercel', color: 'bg-white/10 text-zinc-300 border-white/20' },
      { name: 'Firebase', color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/20' },
      { name: 'Figma', color: 'bg-pink-500/15 text-pink-300 border-pink-500/20' },
      { name: 'Canva', color: 'bg-teal-500/15 text-teal-300 border-teal-500/20' },
    ],
  },
  {
    title: 'AI & Data',
    icon: '🤖',
    gradient: 'from-violet-600/20 to-cyan-600/10',
    borderColor: 'border-violet-500/20',
    skills: [
      { name: 'AI Basics', color: 'bg-violet-500/15 text-violet-300 border-violet-500/20' },
      { name: 'ML Fundamentals', color: 'bg-purple-500/15 text-purple-300 border-purple-500/20' },
      { name: 'Data Visualization', color: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 bg-black overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
            What I work with
          </p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Tech{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Arsenal
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className={`relative rounded-2xl p-7 border ${category.borderColor} bg-gradient-to-br ${category.gradient} backdrop-blur-sm hover:border-opacity-60 transition-all duration-300 group overflow-hidden`}
            >
              {/* Hover shimmer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-white font-bold text-lg">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${skill.color} hover:scale-105 hover:shadow-lg transition-all duration-200 cursor-default`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
