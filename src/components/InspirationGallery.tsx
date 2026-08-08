import { motion } from "framer-motion";
import { imgAttrs, SIZES } from "@/lib/images";

export interface InspirationItem {
  name: string;
  description: string;
  color?: string;
  image?: string;
}

export const InspirationGallery = ({ title, description, items }: { title: string, description: string, items: InspirationItem[] }) => {
  return (
    <section className="py-24 bg-card border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{description}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden aspect-[4/5] border border-border"
            >
              {item.image ? (
                <img loading="lazy" src={item.image}
          {...imgAttrs(item.image, SIZES.card)} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              ) : (
                <div className="w-full h-full" style={{ backgroundColor: item.color }}></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-xl font-serif text-white mb-2">{item.name}</h3>
                <p className="text-white/80 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
