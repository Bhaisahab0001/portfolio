'use client'

const certifications = [
  {
    title: 'Virtual Experience Program',
    issuer: 'JPMorgan Chase & Co.',
    platform: 'Forage',
    category: 'Finance & Tech',
    icon: '🏦',
    color: 'from-blue-500/20 to-blue-600/5',
    borderColor: 'border-blue-500/20',
    accentColor: 'bg-blue-500',
  },
  {
    title: 'Data Visualization Program',
    issuer: 'Tata Group',
    platform: 'Forage',
    category: 'Data Science',
    icon: '📊',
    color: 'from-violet-500/20 to-violet-600/5',
    borderColor: 'border-violet-500/20',
    accentColor: 'bg-violet-500',
  },
  {
    title: 'SkillUp Certificate',
    issuer: 'Google Cloud',
    platform: 'Google',
    category: 'Cloud Computing',
    icon: '☁️',
    color: 'from-cyan-500/20 to-cyan-600/5',
    borderColor: 'border-cyan-500/20',
    accentColor: 'bg-cyan-500',
  },
  {
    title: 'Techfest Participation',
    issuer: 'IIT Bombay',
    platform: 'IIT Bombay',
    category: 'Competition',
    icon: '🏆',
    color: 'from-amber-500/20 to-amber-600/5',
    borderColor: 'border-amber-500/20',
    accentColor: 'bg-amber-500',
  },
  {
    title: 'Universe Ideathon Certificate',
    issuer: 'JIET',
    platform: 'JIET',
    category: 'Innovation',
    icon: '💡',
    color: 'from-purple-500/20 to-purple-600/5',
    borderColor: 'border-purple-500/20',
    accentColor: 'bg-purple-500',
  },
  {
    title: 'NPTEL Exam Applicant',
    issuer: 'NPTEL / IIT',
    platform: 'NPTEL',
    category: 'Academic',
    icon: '📜',
    color: 'from-teal-500/20 to-teal-600/5',
    borderColor: 'border-teal-500/20',
    accentColor: 'bg-teal-500',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 bg-black overflow-hidden">
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Recognition & Learning
          </p>
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Achievements &{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className={`group relative flex items-center gap-5 rounded-2xl px-6 py-5 bg-gradient-to-r ${cert.color} border ${cert.borderColor} hover:border-opacity-60 transition-all duration-300 hover:scale-[1.01] hover:shadow-lg overflow-hidden`}
            >
              {/* Left violet accent bar */}
              <div className={`absolute left-0 top-4 bottom-4 w-0.5 ${cert.accentColor} rounded-full`} />

              {/* Number */}
              <span className="text-zinc-600 text-sm font-mono font-bold min-w-[2rem]">
                0{index + 1}
              </span>

              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl flex-shrink-0">
                {cert.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-base group-hover:text-violet-300 transition-colors duration-200">
                  {cert.title}
                </h3>
                <p className="text-zinc-500 text-sm mt-0.5">
                  {cert.issuer}
                  <span className="mx-2 text-zinc-700">•</span>
                  <span className="text-zinc-600">{cert.platform}</span>
                </p>
              </div>

              {/* Category badge */}
              <div className="hidden sm:block flex-shrink-0">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-medium">
                  {cert.category}
                </span>
              </div>

              {/* Checkmark */}
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  className="w-3.5 h-3.5 text-violet-400"
                >
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
