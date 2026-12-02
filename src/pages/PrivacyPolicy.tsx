import { motion } from "framer-motion";
import { SEO } from "@/seo/SEO";

const PrivacyPolicy = () => {
  return (
    <div className="w-full pt-24 bg-background">
      <SEO
        title="Privacy Policy — Pine St. Painting"
        description="How Pine St. Painting collects, uses and protects your personal information, including our SMS/text message policy."
      />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-serif mb-4">Privacy Policy</h1>
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-12">
            Last Updated: August 13, 2026
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            Pine St. Painting ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website at pinestpainting.com or interact with us.
          </p>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Information We Collect</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We may collect the following personal information: your name, email address, phone number, and project details when you submit a contact or quote request, book an appointment, or communicate with us via our chat widget.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">How We Use Your Information</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We use the information you provide to respond to your inquiries, schedule consultations and appointments, send appointment reminders and project updates, and improve our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">SMS / Text Message Communications</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              By providing your phone number on any form on this website, you expressly consent to receive text messages (SMS) from Pine St. Painting. These messages may include appointment confirmations, project reminders, estimate follow-ups, and occasional service updates.
            </p>
            <ul className="space-y-3 text-lg text-muted-foreground leading-relaxed list-disc pl-6 marker:text-primary">
              <li>Message and data rates may apply.</li>
              <li>Message frequency varies.</li>
              <li>To opt out of text messages at any time, reply STOP to any message we send you.</li>
              <li>
                To get help, reply HELP or contact us at{" "}
                <a href="mailto:jacob@pinestpainting.com" className="text-primary hover:text-primary/80 transition-colors">
                  jacob@pinestpainting.com
                </a>
                .
              </li>
              <li>We will never sell or share your phone number with third parties for their marketing purposes.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Data Security</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We take reasonable steps to protect your personal information from unauthorized access, use, or disclosure.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Third-Party Services</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our website may use third-party tools to manage appointments and communications. These services have their own privacy policies governing their use of your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-serif mb-4">Contact Us</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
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

export default PrivacyPolicy;
