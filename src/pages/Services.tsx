import { motion } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { TrustBanner } from "@/components/TrustBanner";
import { SEO } from "@/seo/SEO";

const services = [
  {
    id: "interior",
    title: "Interior Painting",
    description: "Transform your living spaces with our premium interior painting services. We meticulously prepare every surface, ensuring crisp lines and flawless finishes.",
    features: ["Walls & Ceilings", "Trim & Baseboards", "Doors & Frames", "Cabinet Refinishing"],
    image: "https://vibe.filesafe.space/1782173157380806648/assets/047f81f0-a329-44d6-97e0-040d2393fdec.png",
    href: "/services/interior"
  },
  {
    id: "exterior",
    title: "Exterior Painting",
    description: "Protect and beautify your home's exterior against the harsh Canadian elements. We use high-grade, weather-resistant coatings for lasting durability.",
    features: ["Siding & Brick", "Decks & Fences", "Windows & Doors", "Stucco & Masonry"],
    image: "https://vibe.filesafe.space/1782173157380806648/assets/34145292-7a7b-440b-a0b3-5816c43b52ad.png",
    href: "/services/exterior"
  },
  {
    id: "fine-finish",
    title: "Fine Finish Painting",
    description: "It's the little things that make a big difference. Our fine finish services handle the intricate work that requires a master's touch.",
    features: ["Wainscoting", "Crown Molding", "Built-in Cabinetry", "Staircases"],
    image: "https://vibe.filesafe.space/1782173157380806648/assets/577ea2f3-073b-4414-b3cd-1d9b7f5230c6.png",
    href: "/services/fine-finish"
  },
  {
    id: "cabinetry",
    title: "Cabinetry, Built-Ins & Millwork",
    description: "Revitalize your kitchen or bathroom with our ultra-premium cabinet refinishing. We deliver a factory-like finish that breathes new life into your space.",
    features: ["Kitchen Cabinets", "Bathroom Vanities", "Built-ins", "Custom Color Matching"],
    image: "https://vibe.filesafe.space/1782173157380806648/assets/91151031-e842-4741-a707-1ff4beae84eb.png",
    href: "/services/cabinetry"
  },
  {
    id: "decks",
    title: "Decks, Staining & Wood Restoration",
    description: "Preserve and enhance your outdoor living areas. Our professional deck staining and painting services provide long-lasting protection against the elements.",
    features: ["Wood Decks", "Fences", "Pergolas", "Power Washing & Prep"],
    image: "https://vibe.filesafe.space/1782173157380806648/assets/52b54dae-fc0c-4713-acad-fdd31f8c9f6d.png",
    href: "/services/decks"
  },
  {
    id: "commercial",
    title: "Commercial & Specialty Projects",
    description: "Unmatched commercial excellence for luxury boutiques, high-end offices, and specialty projects. We deliver a flawless, durable finish.",
    features: ["Boutique Retail", "High-End Offices", "Hospitality", "After-Hours Scheduling"],
    image: "https://vibe.filesafe.space/1782173157380806648/assets/60c8adf1-8d62-4d65-a70c-033f071996cc.png",
    href: "/services/commercial"
  }
];

export default function Services() {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Painting Services | Interior, Exterior &amp; Fine Finish | Pine St. Painting"
        description="Interior, exterior, fine finish, cabinetry, deck restoration and commercial painting services across Southern Georgian Bay, Simcoe County and Muskoka."
        image="https://vibe.filesafe.space/1782173157380806648/assets/34145292-7a7b-440b-a0b3-5816c43b52ad.png"
      />
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70 z-10" />
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/34145292-7a7b-440b-a0b3-5816c43b52ad.png"
            alt="Premium painting services"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-20 px-4 sm:px-6 lg:px-8 mx-auto text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto bg-black/40 backdrop-blur-md border border-white/10 p-8 md:p-14 shadow-2xl"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg"
            >
              Painting <span className="text-[#c9a84c] italic">Services</span> in Southern Georgian Bay, Simcoe County & Muskoka
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto drop-shadow-md"
            >
              Comprehensive, ultra-premium painting solutions delivered with care, precision, and professionalism — for homes, cottages, and commercial spaces throughout Southern Georgian Bay, Simcoe County & Muskoka.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <TrustBanner />

      {/* Services Carousel */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplayPlugin.current]}
            className="w-full relative"
          >
            <CarouselContent>
              {services.map((service, index) => (
                <CarouselItem key={service.id} className="md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative h-[600px] overflow-hidden bg-muted flex items-end"
                  >
                    <img loading="lazy"
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent transition-opacity duration-500 group-hover:opacity-0" />

                    {/* Hover Overlay - Premium Dark Blur */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center p-10" />

                    {/* Content */}
                    <div className="relative z-10 p-8 w-full h-full flex flex-col justify-end">
                      {/* Default View */}
                      <div className="group-hover:opacity-0 group-hover:pointer-events-none transition-all duration-300 transform group-hover:-translate-y-4">
                        <h2 className="text-3xl font-serif text-white mb-2">{service.title}</h2>
                        <div className="h-1 w-12 bg-primary mb-4" />
                      </div>

                      {/* Revealed Content on Hover */}
                      <div className="absolute inset-0 z-20 p-10 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-8 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto">
                        {/* Visual duplicate of the card's <h2> shown on hover — kept
                            out of the heading outline so each service is announced once. */}
                        <div className="text-4xl font-serif text-white mb-4">{service.title}</div>
                        <div className="h-1 w-16 bg-primary mb-6" />
                        <p className="text-white/80 mb-8 leading-relaxed max-w-xs">{service.description}</p>
                        <ul className="space-y-3 mb-10 text-left">
                          {service.features.map((feature, i) => (
                            <li key={i} className="flex items-center text-white/90">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 shrink-0" />
                              <span className="text-sm uppercase tracking-wider">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Button asChild size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none border-none font-medium uppercase tracking-widest text-xs py-6">
                          <Link to={service.href}>Learn More</Link>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="flex justify-center gap-4 mt-12">
              <CarouselPrevious className="static transform-none bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground h-12 w-12" />
              <CarouselNext className="static transform-none bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground h-12 w-12" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Experience the Pine St. Difference</h2>
          <p className="text-xl text-muted-foreground mb-10">
            From crisp interior walls and fine trim detailing to durable exterior coatings and cabinet refinishing, we deliver a flawless, lasting finish on every surface we paint.
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6 rounded-none">
            <Link to="/contact">Get Your Free Estimate</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
