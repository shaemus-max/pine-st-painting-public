import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export interface Factor {
  title: string;
  description: string;
}

export const FactorsToConsider = ({ title, description, factors }: { title: string; description: string; factors: Factor[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section className="py-32 bg-zinc-950 text-white relative overflow-hidden" ref={containerRef}>
      {/* Liquid glass blur effect background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-zinc-950 opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif mb-6 text-white"
          >
            {title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 max-w-2xl mx-auto"
          >
            {description}
          </motion.p>
        </div>

        <div className="relative">
          {/* Glowing center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-zinc-800 -translate-x-1/2" />
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-primary -translate-x-1/2 shadow-[0_0_15px_rgba(var(--primary),0.5)]" 
            style={{ height: lineHeight }}
          />

          <div className="space-y-16">
            {factors.map((factor, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-zinc-950 border-2 border-primary -translate-x-1/2 mt-2 md:mt-0 z-10" />
                  
                  {/* Content Container */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0">
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`p-8 bg-zinc-900/50 backdrop-blur-md border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-colors ${isEven ? 'md:ml-12' : 'md:mr-12'}`}
                    >
                      <div className="text-primary/50 text-sm font-bold tracking-widest uppercase mb-2">Factor {String(idx + 1).padStart(2, '0')}</div>
                      <h3 className="text-2xl font-serif mb-4 text-white/90">{factor.title}</h3>
                      <p className="text-zinc-400 leading-relaxed text-lg">{factor.description}</p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
