import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { SEO } from "@/seo/SEO";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    
    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "Request a Quote",
      formData: {
        first_name: formData.get("firstName") as string,
        last_name: formData.get("lastName") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        calendar_notes: formData.get("project") as string,
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone Number",
        calendar_notes: "Project Details",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "tk_2d7ac0b2c63b429ebae1e71f6a7bab6d",
      locationId: "YABGk2rDOh7nDOEG9EYQ",
      sessionId: crypto.randomUUID(),
      customFields: [
        {
          id: "pef7OQZek66gRR9AeMVN",
          field_value: formData.get("project") as string,
        },
      ],
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
      },
    };

    fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        version: "2021-07-28",
      },
      body: JSON.stringify(trackingPayload),
    }).catch(() => {});

    toast({
      title: "Request Sent",
      description: "Thank you for your inquiry. We'll be in touch shortly!",
    });

    e.currentTarget.reset();
    setIsSubmitting(false);
  };
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://api.leadconnectorhq.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="w-full pt-24 bg-background">
      <SEO
        title="Contact Pine St. Painting | Request a Free Painting Quote"
        description="Request a free painting quote from Pine St. Painting. Serving Southern Georgian Bay, Simcoe County and Muskoka. Call 905 995 7015."
        image="https://api.leadconnectorhq.com/widget/booking/H48JJuFcCz6xsVfKM34y"
      />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif mb-6">Contact Our Painters in Southern Georgian Bay, Simcoe County & Muskoka</h1>
          <p className="text-xl text-muted-foreground">
            Ready to elevate your space? Reach out to schedule your complimentary consultation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif mb-6">Get in Touch</h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-start">
                <Phone className="h-6 w-6 text-primary mr-4 mt-1" />
                <div>
                  <h3 className="font-medium text-lg mb-1">Phone</h3>
                  <a href="tel:9059957015" className="text-muted-foreground hover:text-primary transition-colors">905 995 7015</a>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="h-6 w-6 text-primary mr-4 mt-1" />
                <div>
                  <h3 className="font-medium text-lg mb-1">Email</h3>
                  <a href="mailto:jacob@pinestpainting.com" className="text-muted-foreground hover:text-primary transition-colors">jacob@pinestpainting.com</a>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-primary mr-4 mt-1" />
                <div>
                  <h3 className="font-medium text-lg mb-1">Service Area</h3>
                  <p className="text-muted-foreground">Southern Georgian Bay, Simcoe County & Muskoka</p>
                </div>
              </div>
            </div>

            {/* HIDDEN FOR A2P REVIEW - unhide after approval */}
            <div style={{ display: "none" }}>
              <h2 className="text-3xl font-serif mb-6">Schedule a free quote</h2>
              <div className="bg-card border border-border w-full overflow-hidden">
                <iframe
                  src="https://api.leadconnectorhq.com/widget/booking/H48JJuFcCz6xsVfKM34y"
                  style={{ width: "100%", minHeight: "600px", border: "none", overflow: "hidden" }}
                  scrolling="no"
                  id="H48JJuFcCz6xsVfKM34y"
                ></iframe>
              </div>
            </div>
            {/* HIDDEN FOR A2P REVIEW - unhide after approval */}
            <p className="text-xs text-muted-foreground leading-relaxed mt-3" style={{ display: "none" }}>
              By booking an appointment, you consent to receive text message reminders and project updates from Pine St. Painting. Message &amp; data rates may apply. Message frequency varies. Reply STOP to unsubscribe or HELP for help. View our{" "}
              <Link to="/privacy-policy" className="text-primary hover:text-primary/80 transition-colors">
                Privacy Policy
              </Link>
              .
            </p>
          </motion.div>

          {/* HIDDEN FOR A2P REVIEW - unhide after approval */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border p-8 md:p-12"
            style={{ display: "none" }}
          >
            <h2 className="text-3xl font-serif mb-6">Request a Quote</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                  <Input id="firstName" name="firstName" required placeholder="John" className="bg-background rounded-none border-border focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                  <Input id="lastName" name="lastName" required placeholder="Doe" className="bg-background rounded-none border-border focus-visible:ring-primary" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                <Input id="email" name="email" type="email" required placeholder="john@example.com" className="bg-background rounded-none border-border focus-visible:ring-primary" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" className="bg-background rounded-none border-border focus-visible:ring-primary" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  By providing your phone number, you consent to receive text messages from Pine St. Painting regarding your quote request, appointment reminders, and project updates. Message &amp; data rates may apply. Message frequency varies. Reply STOP to unsubscribe or HELP for help. View our{" "}
                  <Link to="/privacy-policy" className="text-primary hover:text-primary/80 transition-colors">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="project" className="text-sm font-medium">Project Details</label>
                <Textarea 
                  id="project" 
                  name="project"
                  placeholder="Tell us about your painting project (interior, exterior, timeline, etc.)" 
                  className="min-h-[150px] bg-background rounded-none border-border focus-visible:ring-primary" 
                />
              </div>
              
              <Button type="submit" disabled={isSubmitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none py-6 text-lg">
                {isSubmitting ? "Sending..." : "Submit Request"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
