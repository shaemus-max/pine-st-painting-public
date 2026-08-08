import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, ChevronRight } from "lucide-react";
import { serviceAreas } from "@/data/serviceAreas";
import { TrustBanner } from "@/components/TrustBanner";
import { SEO } from "@/seo/SEO";
import { imgAttrs, SIZES } from "@/lib/images";

const Areas = () => {
  // Group the service areas by region
  const regions = Object.values(serviceAreas).reduce((acc, area) => {
    if (!acc[area.region]) {
      acc[area.region] = [];
    }
    acc[area.region].push(area);
    return acc;
  }, {} as Record<string, typeof serviceAreas[string][]>);

  const regionDescriptions: Record<string, string> = {
    "Southern Georgian Bay": "Serving Collingwood, The Blue Mountains, Wasaga Beach, and surrounding communities with premium painting services tailored to waterfront and resort properties.",
    "Simcoe County": "Providing expert residential painting across Barrie, Orillia, Innisfil, and Springwater. We understand the diverse architectural styles of the region.",
    "Muskoka": "Specialized exterior and interior painting for cottages, boathouses, and luxury retreats in Huntsville, Bracebridge, Gravenhurst, and the lakes.",
    "North Simcoe": "Expert painting services for historic homes, cottages, and waterfront properties across Midland, Penetanguishene, and Waubaushene."
  };

  return (
    <div className="w-full pt-24 bg-background">
      <SEO
        title="Service Areas | Painters in Georgian Bay, Simcoe County &amp; Muskoka"
        description="Pine St. Painting serves Collingwood, Blue Mountains, Wasaga Beach, Barrie, Orillia, Midland, Huntsville, Bracebridge and more across Central Ontario."
      />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif mb-6">Service Areas</h1>
          <p className="text-xl text-muted-foreground">
            Bringing our luxury painting services to the finest homes across Central Ontario.
          </p>
        </motion.div>

        <TrustBanner />

        <div className="space-y-24 mb-20 mt-16">
          {Object.entries(regions).map(([regionName, areas], index) => (
            <motion.div
              key={regionName}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-center max-w-2xl mx-auto mb-12">
                <MapPin className="h-10 w-10 text-primary mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-serif mb-4">{regionName}</h2>
                <p className="text-muted-foreground text-lg">{regionDescriptions[regionName]}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {areas.map((area) => (
                  <Link
                    key={area.id}
                    to={`/areas/${area.id}`}
                    className="group block overflow-hidden border border-border bg-card hover:border-primary/50 transition-colors"
                  >
                    <div className="aspect-[16/9] overflow-hidden relative">
                      <img loading="lazy"
                        src={area.heroImage}
          {...imgAttrs(area.heroImage, SIZES.card)}
                        alt={area.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-serif mb-2 flex items-center justify-between">
                        {area.name}
                        <ChevronRight className="h-5 w-5 text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">{area.overview}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card border border-border p-12 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-serif mb-4">Don't see your area listed?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            We occasionally take on special projects outside our core service areas. Contact us to discuss your specific location and project needs.
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Areas;
