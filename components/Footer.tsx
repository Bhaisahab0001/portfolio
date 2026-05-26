'use client'

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 py-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-violet-950/10 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + copyright */}
          <div className="flex items-center gap-3">
            <span className="text-xl font-black bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              KG
            </span>
            <span className="text-zinc-600 text-sm">
              Kanishk Gehlot &copy; 2026
            </span>
          </div>

          {/* Built with */}
          <p className="text-zinc-600 text-sm flex items-center gap-1.5">
            Built with
            <span className="text-zinc-400 font-medium">Next.js</span>
            &
            <span className="text-zinc-400 font-medium">Tailwind CSS</span>
          </p>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-zinc-500 hover:text-violet-400 text-sm transition-colors duration-200 group"
          >
            Back to top
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-200"
            >
              <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
