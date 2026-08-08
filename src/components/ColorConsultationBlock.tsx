import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { imgAttrs, SIZES } from "@/lib/images";

export const ColorConsultationBlock = () => {
  return (
    <section className="py-24 bg-background border-t border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] w-full overflow-hidden"
          >
            <img loading="lazy"
              src="/images/08451f76-2786-43ed-ae2d-d442181a0332.webp"
          {...imgAttrs("/images/08451f76-2786-43ed-ae2d-d442181a0332.webp", SIZES.card)}
              alt="Color Consultation"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-foreground leading-tight">
              Need Help Choosing a Color? <br/> Let's Chat
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-md">
              Selecting the perfect palette can be overwhelming. Pine St. Painting is here to help you navigate through the endless swatches to find the ideal colors for your space, ensuring flawless results that truly reflect your style.
            </p>
            <div>
              <Button asChild variant="outline" size="lg" className="border-foreground text-foreground hover:bg-foreground hover:text-background text-sm font-bold uppercase tracking-widest px-8 py-6 rounded-none">
                <Link to="/contact">Book a Consultation</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
