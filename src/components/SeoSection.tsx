import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { seoChartData } from "../data/mockData";

export default function SeoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const maxScore = 100;
  const chartHeight = 200;
  const barWidth = 36;
  const gap = 16;
  const totalWidth = seoChartData.length * (barWidth + gap);

  return (
    <section id="seo" className="py-20 sm:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#00AEEF] text-sm tracking-[0.25em] uppercase font-medium">
              Moteur SEO Empirique
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#002D62] leading-tight">
              Optimisation{" "}
              <span className="font-medium">continue</span>
              <br />
              et intelligente
            </h2>
            <p className="mt-5 text-[#333333]/70 leading-relaxed text-sm sm:text-base">
              Notre moteur SEO analyse les performances en temps reel, apprend
              des resultats empiriques et propose des optimisations automatiques
              pour maximiser la visibilite de chaque page produit.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Pages optimisees", value: "847" },
                { label: "Gain de trafic", value: "+156%" },
                { label: "Temps de chargement", value: "0,8s" },
                { label: "Core Web Vitals", value: "98/100" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-4 sm:p-5 bg-white rounded-xl shadow-sm border border-[#002D62]/5"
                >
                  <div className="text-xl sm:text-2xl font-light text-[#002D62]">{stat.value}</div>
                  <div className="text-[#333333]/50 text-xs sm:text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-[#00AEEF]/10 to-[#002D62]/5 rounded-3xl blur-xl" />
            <div className="relative bg-white rounded-2xl shadow-xl shadow-[#002D62]/10 p-6 sm:p-8 border border-[#002D62]/5">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-[#002D62] font-medium">Evolution SEO</h3>
                  <p className="text-[#333333]/50 text-xs sm:text-sm">6 derniers mois</p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#00AEEF]" />
                    Score SEO
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#C9A961]" />
                    Trafic
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto pb-2">
                <svg
                  viewBox={`0 0 ${totalWidth + 40} ${chartHeight + 60}`}
                  className="w-full min-w-[320px]"
                  style={{ maxHeight: 260 }}
                >
                  {seoChartData.map((d, i) => {
                    const barH = (d.score / maxScore) * chartHeight;
                    const trafficH = (d.traffic / maxScore) * chartHeight;
                    const x = 20 + i * (barWidth + gap);

                    return (
                      <g key={d.month}>
                        <motion.rect
                          x={x}
                          y={chartHeight - barH + 10}
                          width={barWidth / 2 - 2}
                          height={barH}
                          rx={4}
                          fill="#00AEEF"
                          initial={{ height: 0, y: chartHeight + 10 }}
                          animate={isInView ? { height: barH, y: chartHeight - barH + 10 } : {}}
                          transition={{ duration: 0.8, delay: 0.4 + i * 0.08, ease: "easeOut" }}
                        />
                        <motion.rect
                          x={x + barWidth / 2 + 2}
                          y={chartHeight - trafficH + 10}
                          width={barWidth / 2 - 2}
                          height={trafficH}
                          rx={4}
                          fill="#C9A961"
                          initial={{ height: 0, y: chartHeight + 10 }}
                          animate={isInView ? { height: trafficH, y: chartHeight - trafficH + 10 } : {}}
                          transition={{ duration: 0.8, delay: 0.5 + i * 0.08, ease: "easeOut" }}
                        />
                        <text
                          x={x + barWidth / 2}
                          y={chartHeight + 30}
                          textAnchor="middle"
                          fill="#333333"
                          opacity={0.5}
                          fontSize="11"
                        >
                          {d.month}
                        </text>
                      </g>
                    );
                  })}

                  <motion.polyline
                    points={seoChartData
                      .map((d, i) => {
                        const x = 20 + i * (barWidth + gap) + barWidth / 4;
                        const y = chartHeight - (d.score / maxScore) * chartHeight + 10;
                        return `${x},${y}`;
                      })
                      .join(" ")}
                    fill="none"
                    stroke="#00AEEF"
                    strokeWidth="2"
                    strokeDasharray="200"
                    initial={{ strokeDashoffset: 200 }}
                    animate={isInView ? { strokeDashoffset: 0 } : {}}
                    transition={{ duration: 1.5, delay: 0.8 }}
                    opacity={0.4}
                  />
                </svg>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-[#002D62]/5 to-[#00AEEF]/5 border border-[#00AEEF]/10">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#00AEEF]/20 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#00AEEF]" stroke="currentColor" strokeWidth="2">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#002D62] text-sm font-medium">Recommandation IA</p>
                    <p className="text-[#333333]/60 text-xs sm:text-sm mt-1">
                      Enrichir les meta descriptions de 12 pages produits pour un gain estime de +18% de CTR.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
