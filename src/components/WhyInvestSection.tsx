import { motion } from "framer-motion";
import { imgAttrs, SIZES } from "@/lib/images";

export interface Reason {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const WhyInvestSection = ({ title, reasons, image, imageAlt }: { title: string, reasons: Reason[], image?: string, imageAlt?: string }) => {
  const defaultImage = "/images/dbc874a6-d694-46ce-907d-b8e9ddf68788.webp"; // Premium dark luxury interior
  const displayImage = image || defaultImage;
  const displayImageAlt = imageAlt || "Luxury interior painted by Pine St. Painting";

  return (
    <section className="py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[3/4] lg:aspect-auto lg:h-[750px] overflow-hidden"
          >
            <div className="absolute inset-0 bg-zinc-950/20 z-10" />
            <img
              src={displayImage}
          {...imgAttrs(displayImage, SIZES.card)}
              alt={displayImageAlt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            {/* Elegant border accent */}
            <div className="absolute inset-0 border border-white/10 m-6 z-20 pointer-events-none" />
          </motion.div>

          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif mb-12 text-white"
            >
              {title}
            </motion.h2>

            <div className="space-y-8">
              {reasons.map((reason, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-8 border-l border-white/10 hover:border-primary/50 transition-colors group"
                >
                  {/* Animated Gold Divider Line */}
                  <div className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-primary scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-500 ease-out" />
                  
                  {reason.icon && <div className="mb-4 text-primary">{reason.icon}</div>}
                  <h3 className="text-2xl font-serif mb-3 text-white/90">{reason.title}</h3>
                  <p className="text-zinc-400 leading-relaxed text-lg">{reason.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
