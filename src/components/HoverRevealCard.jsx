import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GitBranch, ExternalLink } from "lucide-react";

export default function HoverRevealCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border bg-white/90 p-6 transition-all duration-300 ${
        isHovered ? "border-sky-400 shadow-lg shadow-sky-500/10" : "border-sky-100 hover:border-sky-300"
      }`}
    >
      {/* Glow on hover */}
      <div
        className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-r from-sky-400/10 via-sky-200/10 to-transparent transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Always visible header */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="text-xs font-semibold tracking-wider text-sky-600 uppercase">
          {project.category}
        </span>
        <span className="text-xs text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-sky-500">
          {isHovered ? "Detail terbuka ↗" : "Arahkan kursor ↗"}
        </span>
      </div>

      <h3 className="relative z-10 mt-2 text-xl font-semibold text-slate-900">
        {project.title}
      </h3>

      {/* Hover-reveal detail */}
      <AnimatePresence initial={false}>
        {isHovered && (
          <motion.div
            key="details"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 14 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="relative z-10 overflow-hidden"
          >
            <p className="text-sm leading-relaxed text-slate-600">
              {project.summary}
            </p>

            {project.highlights && (
              <ul className="mt-3 space-y-1 text-xs text-slate-500">
                {project.highlights.map((point, idx) => (
                  <li key={idx}>• {point}</li>
                ))}
              </ul>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs text-sky-800"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Placeholder links */}
            <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
              <a
                href={project.githubUrl || "#"}
                target={project.githubUrl && project.githubUrl !== "#" ? "_blank" : undefined}
                rel="noreferrer"
                onClick={(e) => {
                  if (project.isPlaceholder) {
                    e.preventDefault();
                    alert("Placeholder: Repository ini sedang dalam persiapan.");
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100 hover:text-sky-800"
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>{project.isPlaceholder ? "GitHub (Placeholder)" : "Repository"}</span>
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target={project.demoUrl !== "#" ? "_blank" : undefined}
                  rel="noreferrer"
                  onClick={(e) => {
                    if (project.demoUrl === "#") {
                      e.preventDefault();
                      alert("Demo link dalam persiapan.");
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-sky-200 hover:text-sky-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Demo</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
