import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { imgAttrs, SIZES } from "@/lib/images";

interface ProcessStep {
  title: string;
  /** ReactNode so step copy can carry inline <Link>s to related pages. */
  description: ReactNode;
  image: string;
}

interface ProcessSectionProps {
  title?: string;
  description?: string;
  steps: ProcessStep[];
}

export function ProcessSection({
  title = "Our Process",
  description = "A meticulous approach ensuring flawless results and complete peace of mind.",
  steps
}: ProcessSectionProps) {
  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif mb-4"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            {description}
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-card border border-border group overflow-hidden w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.35rem)] flex-grow-0"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img loading="lazy"
                  src={step.image}
                  {...imgAttrs(step.image, SIZES.card)}
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-6 left-8 w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-serif text-xl shadow-lg border-2 border-card">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-serif mt-2 mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
