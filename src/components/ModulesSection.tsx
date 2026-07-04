import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { modules } from "../data/mockData";

function ModuleIcon({ type }: { type: string }): React.ReactElement | null {
  const icons: Record<string, React.ReactElement> = {
    seo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 21l-5.197-5.197M15 10.5a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" strokeLinecap="round" />
        <path d="M3 17l4-4 3 3 5-6 4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    ia: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.5">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    lang: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    aff: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  };
  return icons[type] ?? null;
}

export default function ModulesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [active, setActive] = useState(0);

  return (
    <section id="modules" className="py-20 sm:py-28 bg-[#002D62] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(0,174,239,0.08),transparent_70%)]" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#C9A961] text-sm tracking-[0.25em] uppercase font-medium">
            Modules avances
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-white">
            Ecosysteme{" "}
            <span className="font-medium text-[#00AEEF]">modulaire</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-14">
          {modules.map((mod, i) => (
            <motion.button
              key={mod.id}
              type="button"
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                active === i
                  ? "bg-gradient-to-r from-[#C9A961] to-[#E8D5A3] text-[#002D62] shadow-lg"
                  : "bg-white/10 text-white/70 hover:bg-white/15 hover:text-white"
              }`}
            >
              {mod.title}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <div className="order-2 lg:order-1">
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${modules[active].color} text-white mb-6`}>
                <ModuleIcon type={modules[active].icon} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-light text-white mb-4">
                {modules[active].title}
              </h3>
              <p className="text-white/60 leading-relaxed mb-8 text-sm sm:text-base">
                {modules[active].description}
              </p>
              <div className="grid grid-cols-3 gap-4">
                {modules[active].metrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                  >
                    <div className="text-2xl sm:text-3xl font-light text-[#C9A961]">
                      {metric.value}
                      {metric.label !== "Langues" && metric.label !== "Partenaires" && metric.label !== "Pages" ? "%" : ""}
                    </div>
                    <div className="text-white/50 text-xs mt-1 uppercase tracking-wider">
                      {metric.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className={`absolute -inset-4 bg-gradient-to-br ${modules[active].color} opacity-20 rounded-3xl blur-2xl`} />
              <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 sm:p-8 overflow-hidden">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  <span className="ml-3 text-white/40 text-xs">Dashboard — {modules[active].title}</span>
                </div>
                <div className="space-y-4">
                  {modules[active].metrics.map((metric, i) => (
                    <div key={metric.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-white/60">{metric.label}</span>
                        <span className="text-white/90">{metric.value}{metric.label !== "Langues" && metric.label !== "Partenaires" && metric.label !== "Pages" ? "%" : ""}</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(metric.value, 100)}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${modules[active].color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-[#00AEEF] text-lg font-light">+24%</div>
                    <div className="text-white/40 text-xs">Croissance mensuelle</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-[#C9A961] text-lg font-light">Live</div>
                    <div className="text-white/40 text-xs">Monitoring actif</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
