import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import React from "react";

export interface Reason {
  icon: LucideIcon;
  title: string;
  description: React.ReactNode;
}

interface ReasonsSectionProps {
  title: string;
  description: React.ReactNode;
  reasons: Reason[];
}

export const ReasonsSection = ({ title, description, reasons }: ReasonsSectionProps) => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Subtle background texture/pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(250px,auto)]">
          {reasons.map((reason, index) => {
            // Create a bento box layout by varying spans based on index
            const isLarge = index === 0 || index === 3 || index === 4 || index === 7;
            const spanClass = isLarge ? "md:col-span-2" : "md:col-span-1 lg:col-span-2";
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative overflow-hidden bg-card/40 backdrop-blur-md border border-border/50 p-8 md:p-10 hover:bg-card/60 transition-all duration-500 group ${spanClass}`}
              >
                {/* Large faded background number */}
                <div className="absolute -right-4 -bottom-8 text-[12rem] font-serif font-bold text-foreground/[0.03] select-none pointer-events-none leading-none group-hover:text-primary/[0.05] transition-colors duration-500">
                  {String(index + 1).padStart(2, '0')}
                </div>
                
                <div className="relative z-10 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif mb-4 text-foreground">{reason.title.replace(/^\d+\.\s/, '')}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg mt-auto">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
