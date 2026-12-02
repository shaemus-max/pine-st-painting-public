import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SEO } from "@/seo/SEO";

const Terms = () => {
  return (
    <div className="w-full pt-24 bg-background">
      <SEO
        title="Terms of Service — Pine St. Painting"
        description="The terms governing your use of the Pine St. Painting website, service inquiries, quotes and SMS communications."
      />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-serif mb-4">Terms of Service</h1>
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-12">
            Last Updated: August 13, 2026
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            Pine St. Painting ("we," "us," or "our") provides painting services to residential and commercial customers in Ontario, Canada. By using our website at pinestpainting.com, you agree to these Terms of Service.
          </p>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Use of Website</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This website is for informational purposes and to facilitate service inquiries. You agree not to misuse this site or submit false information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Services</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              All painting services are subject to a separate written estimate and agreement. Quotes provided through this website are not binding until confirmed in writing by Pine St. Painting.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">SMS Communications</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              By submitting your phone number through any form on this website, you consent to receive text messages from Pine St. Painting. You may opt out at any time by replying STOP to any message. Message and data rates may apply.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Limitation of Liability</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Pine St. Painting is not liable for any indirect or incidental damages arising from the use of this website or our services beyond the value of the specific service provided.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Privacy</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your use of this website is also governed by our{" "}
              <Link to="/privacy-policy" className="text-primary hover:text-primary/80 transition-colors">
                Privacy Policy
              </Link>
              , which is incorporated into these Terms by reference.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Contact</h2>
            <ul className="space-y-2 text-lg text-muted-foreground">
              <li className="text-foreground font-medium">Pine St. Painting</li>
              <li>
                Email:{" "}
                <a href="mailto:jacob@pinestpainting.com" className="text-primary hover:text-primary/80 transition-colors">
                  jacob@pinestpainting.com
                </a>
              </li>
              <li>
                Phone:{" "}
                <a href="tel:9059957015" className="text-primary hover:text-primary/80 transition-colors">
                  905-995-7015
                </a>
              </li>
            </ul>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
