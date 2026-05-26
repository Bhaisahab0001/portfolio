'use client'

const interests = [
  { emoji: '🤖', label: 'Artificial Intelligence' },
  { emoji: '🎨', label: 'UI / UX Design' },
  { emoji: '💻', label: 'Web Development' },
  { emoji: '🎮', label: 'Gaming' },
]

const details = [
  { emoji: '🎓', label: 'Institution', value: 'JIET Group of Institutions' },
  { emoji: '📚', label: 'Degree', value: 'B.Tech AI & ML (2024–2028)' },
  { emoji: '📧', label: 'Email', value: 'gehlotnaresh630@gmail.com' },
  { emoji: '🌍', label: 'Location', value: 'Jodhpur, Rajasthan' },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-zinc-950 overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Get to know me
          </p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            About{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: About text */}
          <div className="space-y-6">
            <p className="text-zinc-300 text-lg leading-relaxed">
              Hey! I&apos;m{' '}
              <span className="text-violet-400 font-semibold">Kanishk Gehlot</span>, known as{' '}
              <span className="text-violet-400 font-semibold">Krishna</span> to my friends. I&apos;m a
              passionate{' '}
              <span className="text-cyan-400 font-semibold">B.Tech AI & ML student</span> at JIET,
              Jodhpur, on a journey to blend technology with creativity.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed">
              I&apos;m deeply fascinated by the world of{' '}
              <span className="text-violet-400 font-medium">Artificial Intelligence</span> and{' '}
              <span className="text-violet-400 font-medium">Machine Learning</span>, while also having
              a strong passion for{' '}
              <span className="text-cyan-400 font-medium">web development</span> and crafting
              beautiful digital experiences.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me exploring{' '}
              <span className="text-violet-400 font-medium">UI/UX design</span>, participating in
              hackathons and ideathons, or leveling up through{' '}
              <span className="text-cyan-400 font-medium">online certifications</span>. I believe in
              continuous learning and building projects that matter.
            </p>

            {/* Interests */}
            <div className="pt-4">
              <p className="text-zinc-500 text-sm uppercase tracking-widest mb-4">Interests</p>
              <div className="flex flex-wrap gap-3">
                {interests.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 text-zinc-300 text-sm hover:border-violet-500/40 hover:text-violet-300 transition-all duration-300 cursor-default"
                  >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Details card */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-8 border border-white/10 relative overflow-hidden">
              {/* Card accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-600 to-cyan-500" />

              <h3 className="text-lg font-bold text-white mb-6">Quick Info</h3>

              <div className="space-y-5">
                {details.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-2xl mt-0.5">{item.emoji}</span>
                    <div>
                      <p className="text-zinc-500 text-xs uppercase tracking-wider mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-zinc-200 text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { number: '7.0', label: 'CGPA' },
                { number: '4+', label: 'Projects' },
                { number: '5+', label: 'Certs' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-xl p-4 text-center border border-white/10 hover:border-violet-500/30 transition-all duration-300"
                >
                  <p className="text-2xl font-black bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                    {stat.number}
                  </p>
                  <p className="text-zinc-500 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
