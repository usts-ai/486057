import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
          alt="Interieur premium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#002D62]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,97,0.15),transparent_70%)]" />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[#C9A961] text-sm tracking-[0.25em] uppercase font-medium">
            Pret pour la V2
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight">
            Elevez votre presence digitale au{" "}
            <span className="font-medium bg-gradient-to-r from-[#C9A961] to-[#00AEEF] bg-clip-text text-transparent">
              niveau premium
            </span>
          </h2>
          <p className="mt-5 text-white/60 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Architecture WordPress modulaire, moteur SEO empirique et assistance IA —
            tout ce dont votre maison premium a besoin pour exceller en ligne.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="#modules"
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(201,169,97,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 font-medium text-[#002D62] bg-gradient-to-r from-[#C9A961] to-[#E8D5A3] rounded-full shadow-xl"
            >
              Demarrer le projet
            </motion.a>
            <motion.a
              href="#ia"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 font-medium text-white border border-white/30 rounded-full backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              Tester l assistant IA
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap justify-center gap-8 sm:gap-12"
          >
            {[
              { value: "12", label: "Semaines de deploiement" },
              { value: "4", label: "Modules avances" },
              { value: "8", label: "Langues supportees" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-light text-[#C9A961]">{stat.value}</div>
                <div className="text-white/40 text-xs sm:text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
