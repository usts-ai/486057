import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { aiMessages } from "../data/mockData";

function AIFeatureIcon({ type }: { type: string }) {
  if (type === "target") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#40E0D0]" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (type === "chart") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#40E0D0]" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 17l4-4 3 3 5-6 4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#40E0D0]" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AIShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [visibleMessages, setVisibleMessages] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    aiMessages.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleMessages(i + 1), 800 + i * 1200));
    });
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section id="ia" className="py-20 sm:py-28 bg-gradient-to-b from-[#001a3a] to-[#002D62] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#7B1FA2]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#40E0D0]/10 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#40E0D0] text-sm tracking-[0.25em] uppercase font-medium">
            Intelligence Artificielle
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-white">
            Assistance IA{" "}
            <span className="font-medium bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0] bg-clip-text text-transparent">
              augmentee
            </span>
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto text-sm sm:text-base">
            Un conseiller intelligent integre a votre plateforme pour guider
            les visiteurs et optimiser vos contenus en temps reel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-[#7B1FA2]/30 to-[#40E0D0]/20 rounded-3xl blur-2xl" />
            <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B1FA2] to-[#40E0D0] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Assistant Aurelie IA</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white/40 text-xs">En ligne</span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-4 min-h-[280px] sm:min-h-[320px]">
                <AnimatePresence>
                  {aiMessages.slice(0, visibleMessages).map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-[#C9A961]/20 text-white/90 rounded-br-md"
                            : "bg-white/10 text-white/80 rounded-bl-md border border-white/5"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {visibleMessages < aiMessages.length && (
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="flex gap-1 px-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                  </motion.div>
                )}
              </div>

              <div className="px-4 sm:px-6 py-4 border-t border-white/10 flex gap-3">
                <div className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/30 text-sm">
                  Posez votre question...
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth="2">
                    <path d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="order-1 lg:order-2"
          >
            <div className="space-y-6">
              {[
                {
                  title: "Conseil produit personnalise",
                  desc: "Recommandations basees sur les preferences et le parcours de navigation.",
                  icon: "target",
                },
                {
                  title: "Optimisation de contenu",
                  desc: "Analyse SEO automatique et suggestions d amelioration en temps reel.",
                  icon: "chart",
                },
                {
                  title: "Support multilingue",
                  desc: "Interaction fluide dans 8 langues avec traduction contextuelle.",
                  icon: "globe",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.15 }}
                  whileHover={{ x: 8 }}
                  className="flex gap-4 p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/8 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7B1FA2]/30 to-[#40E0D0]/30 flex items-center justify-center shrink-0">
                    <AIFeatureIcon type={item.icon} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">{item.title}</h3>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="mt-8 p-5 rounded-xl bg-gradient-to-r from-[#7B1FA2]/20 to-[#40E0D0]/10 border border-[#40E0D0]/20"
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl font-light text-[#40E0D0]">97%</div>
                <div>
                  <div className="text-white text-sm font-medium">Taux de satisfaction</div>
                  <div className="text-white/40 text-xs">Base sur 12 400 interactions</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
