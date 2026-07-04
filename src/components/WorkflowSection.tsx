import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { workflowSteps } from "../data/mockData";

export default function WorkflowSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="parcours" className="py-20 sm:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-[#C9A961] text-sm tracking-[0.25em] uppercase font-medium">
            Methodologie
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#002D62]">
            Parcours de transformation{" "}
            <span className="font-medium">V2</span>
          </h2>
          <p className="mt-4 text-[#333333]/70 max-w-2xl mx-auto text-sm sm:text-base">
            Un flux de travail structure en 4 phases pour migrer votre MVP
            vers une plateforme WordPress modulaire et performante.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A961]/30 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="relative group"
              >
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg shadow-[#002D62]/5 border border-[#002D62]/5 hover:shadow-xl hover:border-[#C9A961]/20 transition-all h-full">
                  <div className="flex items-center gap-4 mb-5">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-[#002D62] to-[#00AEEF] flex items-center justify-center text-white font-light text-lg shrink-0"
                    >
                      {step.step}
                    </motion.div>
                    <span className="text-[#C9A961] text-xs uppercase tracking-wider font-medium">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-[#002D62] mb-3 group-hover:text-[#00AEEF] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#333333]/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {i < workflowSteps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-2">
                    <motion.div
                      animate={{ y: [0, 4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-0.5 h-6 bg-gradient-to-b from-[#C9A961] to-transparent"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
