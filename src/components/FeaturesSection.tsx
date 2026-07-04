import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { features } from "../data/mockData";

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00AEEF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#C9A961]/10 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-[#C9A961] text-sm tracking-[0.25em] uppercase font-medium">
            Excellence digitale
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#002D62]">
            Une plateforme{" "}
            <span className="font-medium bg-gradient-to-r from-[#002D62] to-[#00AEEF] bg-clip-text text-transparent">
              haut de gamme
            </span>
          </h2>
          <p className="mt-4 text-[#333333]/70 max-w-2xl mx-auto text-sm sm:text-base">
            De l architecture WordPress from scratch aux modules avances,
            chaque element est pense pour une experience premium sans compromis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, i) => (
            <motion.article
              key={feature.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-[#002D62]/5 hover:shadow-xl hover:shadow-[#002D62]/10 transition-shadow"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="text-3xl sm:text-4xl font-light text-white">
                      {feature.stat}
                    </span>
                    <span className="block text-white/70 text-xs uppercase tracking-wider">
                      {feature.statLabel}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-medium text-[#002D62] mb-2 group-hover:text-[#00AEEF] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[#333333]/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#C9A961] to-[#00AEEF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
