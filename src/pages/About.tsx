import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Award, Clock } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { imgAttrs, SIZES } from "@/lib/images";

const About = () => {
  return (
    <div className="w-full pt-24 bg-background">
      <SEO
        title="About Pine St. Painting | Fully Insured Painters in Central Ontario"
        description="Meet Pine St. Painting — a fully insured, detail-obsessed painting team serving luxury homes across Southern Georgian Bay, Simcoe County and Muskoka."
        image="/images/d19c26c5-3642-4593-8164-401a44d51fdb.webp"
      />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif mb-6">Our Story: Luxury Painters Serving Southern Georgian Bay, Simcoe County & Muskoka</h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded on the principles of integrity, precision, and unparalleled craftsmanship, Pine St. Painting has grown to become the premier choice for luxury residential painting in Central Ontario.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We understand that inviting contractors into your home requires trust. That's why our team is comprised of meticulous professionals who treat your property with the utmost respect. From the initial consultation to the final walkthrough, we ensure a seamless, stress-free experience.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Led by Jacob, our crew brings years of specialized experience in high-end finishes, ensuring that every brushstroke contributes to the flawless aesthetic of your home.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] max-w-md mx-auto lg:ml-auto"
          >
            <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 -z-10" />
            <img loading="eager" fetchPriority="high"
              src="/images/d19c26c5-3642-4593-8164-401a44d51fdb.webp"
          {...imgAttrs("/images/d19c26c5-3642-4593-8164-401a44d51fdb.webp", SIZES.full)}
              alt="Jacob, Owner of Pine St. Painting"
              className="w-full h-full object-cover object-top shadow-2xl"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            {
              icon: <ShieldCheck className="h-10 w-10 text-primary mb-4" />,
              title: "Fully Insured",
              description: "Complete peace of mind with comprehensive liability insurance and WSIB coverage."
            },
            {
              icon: <Award className="h-10 w-10 text-primary mb-4" />,
              title: "Premium Materials",
              description: "We exclusively use top-tier, low-VOC paints and materials for lasting durability and finish."
            },
            {
              icon: <Clock className="h-10 w-10 text-primary mb-4" />,
              title: "On Time & On Budget",
              description: "Transparent pricing and reliable scheduling. We respect your time and your investment."
            }
          ].map((val, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 border border-border bg-card"
            >
              {val.icon}
              <h2 className="text-2xl font-serif mb-3">{val.title}</h2>
              <p className="text-muted-foreground">{val.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-serif mb-6">Experience the Difference</h2>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8">
            <Link to="/contact">Request a Consultation</Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
