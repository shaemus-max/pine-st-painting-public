import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useRef } from "react";
import { SEO } from "@/seo/SEO";
import { faqSchema } from "@/seo/schema";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MapPin, Palette, ShieldCheck, ArrowRight, Building2, Sparkles, Navigation } from "lucide-react";
import { serviceAreas } from "@/data/serviceAreas";
import { ProcessSection } from "@/components/ProcessSection";
import { ServiceAreaBlock } from "@/components/ServiceAreaBlock";
import { TrustBanner } from "@/components/TrustBanner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { imgAttrs, SIZES } from "@/lib/images";

export default function AreaDetail() {
  const { cityId } = useParams<{ cityId: string }>();
  const area = cityId ? serviceAreas[cityId] : null;

  const servicesAutoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  if (!area) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <SEO
          title="Service Area Not Found | Pine St. Painting"
          description="This service area page does not exist. Browse all areas served by Pine St. Painting across Southern Georgian Bay, Simcoe County and Muskoka."
          noindex
        />
        <h1 className="text-4xl font-serif mb-4">Area Not Found</h1>
        <p className="text-muted-foreground mb-8">We couldn't find the specific service area you're looking for.</p>
        <Button asChild className="bg-primary text-primary-foreground rounded-none">
          <Link to="/areas">View All Service Areas</Link>
        </Button>
      </div>
    );
  }

  // Determine layout style based on city name length to ensure consistent but varied layouts
  const layoutStyle = area.name.length % 3;

  const renderHero = () => {
    if (layoutStyle === 0) {
      return (
        <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-24">
          <div className="absolute inset-0 z-0">
            <img loading="eager" fetchPriority="high" src={area.heroImage}
          {...imgAttrs(area.heroImage, SIZES.full)} alt={`Painting services in ${area.name}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="container relative z-10 px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center text-primary mb-4 space-x-2 text-sm uppercase tracking-widest font-medium">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{area.region}</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-white mb-6">
              Painters in {area.name}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-white/90 max-w-2xl mx-auto font-light">
              {area.overview}
            </motion.p>
          </div>
        </section>
      );
    } else if (layoutStyle === 1) {
      return (
        <section className="flex flex-col md:flex-row min-h-[70vh] pt-24 bg-zinc-950">
          <div className="w-full md:w-1/2 flex items-center justify-center p-12 lg:p-24 relative z-10">
            <div className="max-w-xl">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center text-primary mb-6 space-x-2 text-sm uppercase tracking-widest font-medium">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{area.region}</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-white mb-6">
                {area.name} Painting
              </motion.h1>
              <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="text-xl text-white/80 font-light mb-8">
                {area.overview}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none">
                  <Link to="/contact">Get a Quote</Link>
                </Button>
              </motion.div>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative min-h-[40vh]">
            <img loading="lazy" src={area.heroImage}
          {...imgAttrs(area.heroImage, SIZES.full)} alt={`Luxury painting in ${area.name}`} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 to-transparent md:w-1/3" />
          </div>
        </section>
      );
    } else {
      return (
        <section className="relative h-[70vh] min-h-[600px] pt-24 flex items-end">
          <div className="absolute inset-0 z-0">
            <img loading="lazy" src={area.heroImage}
          {...imgAttrs(area.heroImage, SIZES.card)} alt={`${area.name} painters`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="container relative z-10 pb-12 px-4">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-zinc-950/90 backdrop-blur-md p-8 md:p-12 max-w-2xl border-l-4 border-primary shadow-2xl text-white">
              <div className="flex items-center text-primary mb-4 space-x-2 text-sm uppercase tracking-widest font-medium">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{area.region}</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-serif text-white mb-4">
                Expert Painters in {area.name}
              </h1>
              <p className="text-lg text-white/80 mb-8">
                {area.overview}
              </p>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none">
                <Link to="/contact">Request Consultation</Link>
              </Button>
            </motion.div>
          </div>
        </section>
      );
    }
  };

  const renderContent = () => {
    const servicesList = (
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
        {[
          { name: "Interior Painting", href: "/services/interior" },
          { name: "Exterior Painting", href: "/services/exterior" },
          { name: "Fine Finish Painting", href: "/services/fine-finish" },
          { name: "Cabinetry & Millwork", href: "/services/cabinetry" },
          { name: "Decks & Wood Restoration", href: "/services/decks" },
          { name: "Commercial Projects", href: "/services/commercial" }
        ].map((service, i) => (
          <li key={i} className="flex items-center text-foreground text-sm">
            <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />
            <Link to={service.href} className="hover:text-primary transition-colors">{service.name}</Link>
          </li>
        ))}
      </ul>
    );

    if (layoutStyle === 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-serif mb-6">Premium Painting in {area.name}</h2>
            <div className="prose prose-lg prose-zinc max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">{area.localContent}</p>
              <p className="text-muted-foreground leading-relaxed mb-8">At Pine St. Painting, we bring an uncompromising standard of excellence to every project. Fully insured and highly experienced, our team is dedicated to elevating the aesthetic and value of your {area.name} property.</p>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-serif mb-4">Our {area.name} Services Include:</h3>
              {servicesList}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative aspect-square">
            <div className="absolute inset-0 bg-primary/10 translate-x-4 translate-y-4 -z-10" />
            <img loading="lazy" src={area.contentImage || area.heroImage}
          {...imgAttrs(area.contentImage || area.heroImage, SIZES.card)} alt={`${area.name} Luxury Painting`} className="w-full h-full object-cover shadow-2xl" />
          </motion.div>
        </div>
      );
    } else if (layoutStyle === 1) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative aspect-[4/5] order-2 md:order-1">
            <img loading="lazy" src={area.contentImage || area.heroImage}
          {...imgAttrs(area.contentImage || area.heroImage, SIZES.card)} alt={`${area.name} Luxury Painting`} className="w-full h-full object-cover shadow-2xl" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 -z-10 hidden md:block" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Elevating {area.name} Properties</h2>
            <div className="prose prose-lg prose-zinc max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6 text-xl font-light">{area.localContent}</p>
            </div>
            <div className="mt-12 p-8 bg-card border-l-2 border-primary">
              <h3 className="text-2xl font-serif mb-4">Dedicated Local Services</h3>
              {servicesList}
            </div>
          </motion.div>
        </div>
      );
    } else {
      return (
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">The {area.name} Standard of Excellence</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">{area.localContent}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full relative aspect-[21/9] mb-16">
            <img loading="lazy" src={area.contentImage || area.heroImage}
          {...imgAttrs(area.contentImage || area.heroImage, SIZES.card)} alt={`${area.name} Luxury Painting`} className="w-full h-full object-cover shadow-xl" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full text-left bg-card p-8 md:p-12 border border-border">
            <h3 className="text-3xl font-serif mb-6 text-center">Comprehensive Services for {area.name}</h3>
            {servicesList}
          </motion.div>
        </div>
      );
    }
  };

  return (
    <div className="w-full bg-background">
      <SEO
        title={`${area.name} Painters | Luxury Painting in ${area.name} | Pine St. Painting`}
        description={area.metaDescription}
        path={`/areas/${area.id}`}
        image={area.heroImage}
        jsonLd={faqSchema(area.faqs, `/areas/${area.id}`)}
      />
      {renderHero()}
      <TrustBanner />

      {/* Main Overview Content */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {renderContent()}
        </div>
      </section>

      {/* SECTION 1: Local Climate & Architectural Dynamics Bento Grid */}
      {area.climateArchitecturalDynamics && area.climateArchitecturalDynamics.length > 0 && (
        <section className="py-20 bg-zinc-950 text-white relative border-t border-zinc-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary text-xs uppercase tracking-widest font-semibold mb-2 block">
                Local Climate & Architectural Considerations
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">
                Tailored Painting Dynamics for {area.name}
              </h2>
              <p className="text-zinc-400 text-lg font-light">
                Why standard off-the-shelf paint fails in {area.name}. We carefully select specialized coatings and surface preparation techniques specifically suited to local weather conditions, helping to ensure the coating lasts as long as possible.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {area.climateArchitecturalDynamics.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-zinc-900/80 border border-zinc-800/80 p-8 rounded-none hover:border-primary/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-block bg-primary/10 text-primary text-xs uppercase tracking-wider px-3 py-1 font-mono mb-4 border border-primary/20">
                      {item.tag}
                    </div>
                    <h3 className="text-2xl font-serif text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center text-primary text-xs tracking-wider uppercase font-semibold">
                    <ShieldCheck className="w-4 h-4 mr-2" />
                    <span>The Pine St. Climate Strategy</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: Recommended Services Highlight Cards with Deep Links */}
      {area.localServiceHighlights && area.localServiceHighlights.length > 0 && (
        <section className="py-24 bg-card border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary text-xs uppercase tracking-widest font-semibold mb-2 block">
                Localized Painting Solutions
              </span>
              <h2 className="text-3xl md:text-5xl font-serif mb-4">
                Services Frequently Requested in {area.name}
              </h2>
              <p className="text-muted-foreground text-lg">
                Explore our specialized painting disciplines customized for residences in {area.name}.
              </p>
            </div>

            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[servicesAutoplayPlugin.current]}
              className="w-full relative"
            >
              <CarouselContent>
                {area.localServiceHighlights.map((serv, idx) => (
                  <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-background border border-border p-8 flex flex-col justify-between hover:shadow-xl transition-all group h-full"
                    >
                      <div>
                        <span className="inline-block text-[10px] uppercase font-mono tracking-widest bg-primary/10 text-primary px-2.5 py-1 mb-4">
                          {serv.badge}
                        </span>
                        <h3 className="text-2xl font-serif mb-3 group-hover:text-primary transition-colors">
                          {serv.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                          {serv.description}
                        </p>
                      </div>
                      <Link
                        to={serv.link}
                        className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-primary group-hover:translate-x-1 transition-transform"
                      >
                        <span>Explore Service Details</span>
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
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
      )}

      {/* SECTION 3: Regionally Curated Color Palettes */}
      {area.regionalPalettes && area.regionalPalettes.length > 0 && (
        <section className="py-24 bg-background border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary text-xs uppercase tracking-widest font-semibold mb-2 block flex items-center justify-center space-x-2">
                <Palette className="w-4 h-4" />
                <span>Local Color Curation</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-serif mb-4">
                Popular Color Palettes in {area.name}
              </h2>
              <p className="text-muted-foreground text-lg">
                Curated designer palettes tailored to complement {area.name}'s architectural styles and natural surrounding sunlight.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {area.regionalPalettes.map((palette, pIdx) => (
                <div key={pIdx} className="bg-card border border-border p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <h3 className="text-2xl font-serif">{palette.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6 font-light">{palette.description}</p>

                    <div className="grid grid-cols-4 gap-3 mb-6">
                      {palette.colors.map((color, cIdx) => (
                        <div key={cIdx} className="text-center">
                          <div
                            className="h-16 w-full rounded-none border border-border/50 shadow-inner mb-2 transition-transform hover:scale-105"
                            style={{ backgroundColor: color.hex }}
                          />
                          <p className="text-[11px] font-semibold text-foreground truncate">{color.name}</p>
                          <p className="text-[10px] font-mono text-muted-foreground">{color.hex}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Dulux Canada, Benjamin Moore & Sherwin-Williams</span>
                    <Button asChild variant="outline" size="sm" className="rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs">
                      <Link to="/design-studio">Explore Design Studio</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: Neighborhood & Community Breakdown */}
      {area.neighborhoods && area.neighborhoods.length > 0 && (
        <section className="py-20 bg-zinc-950 text-white border-t border-zinc-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-5xl">
            <div className="flex items-center justify-center space-x-2 text-primary mb-3">
              <Navigation className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest font-semibold">Community & District Coverage</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              Neighborhoods We Serve in {area.name}
            </h2>
            <p className="text-zinc-400 text-sm max-w-2xl mx-auto mb-10 font-light">
              Providing localized residential painting crews throughout key subdivisions, lakefront strips, and historic districts across {area.name}.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {area.neighborhoods.map((nh, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-300 flex items-center space-x-2 hover:border-primary/50 hover:text-white transition-colors"
                >
                  <Building2 className="w-3.5 h-3.5 text-primary" />
                  <span>{nh}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Local Process Section */}
      <ProcessSection
        title={`Our Process for ${area.name} Homes`}
        description={area.processDescription || "Our systematic approach ensures flawless results tailored specifically to regional homes."}
        steps={
          area.processSteps && area.processSteps.length > 0
            ? area.processSteps
            : [
                {
                  title: "Setup",
                  description: "Your furniture and décor are carefully protected, and all flooring is covered with premium drop cloths.",
                  image: "/images/0d7a06f0-6a05-4755-9d52-edbf82907d20.webp"
                },
                {
                  title: "Preparation",
                  description: "We fill cracks, seal stains, and scuff-sand surfaces to ensure a smooth, durable foundation.",
                  image: "/images/e1d1a0fa-8596-431e-9c19-1ef020b5b433.webp"
                },
                {
                  title: "Painting",
                  description: "Premium coatings are meticulously applied for a uniform, flawless finish that withstands local climate demands.",
                  image: "/images/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.webp"
                },
                {
                  title: "Clean Up",
                  description: "We treat your home with total respect, leaving your space spotless and completely tidy upon completion.",
                  image: "/images/cbb0d77c-97db-4369-a4ae-40e6abc98177.webp"
                },
                {
                  title: "Inspection",
                  description: "We conduct a thorough final walkthrough with you to verify every detail meets our uncompromising standards.",
                  image: "/images/21f757f4-672b-4ada-925f-7f65fb650542.webp"
                }
              ]
        }
      />

      {/* SECTION 5: Comprehensive Localized FAQ Section (10 Q&As) */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-primary text-xs uppercase tracking-widest font-semibold mb-2 block">
              Expert Insights & Local Intelligence
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Frequently Asked Questions in {area.name}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              In-depth answers to common questions about painting costs, prep work, and climate considerations in {area.name}.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {area.faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`} className="border border-border bg-background px-6 py-2">
                <AccordionTrigger className="text-left font-serif text-lg font-medium hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-4 text-base font-light">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Keywords Cloud for Local SEO */}
      <section className="py-12 bg-zinc-950 text-white/60 text-xs border-t border-zinc-900">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2 font-medium text-white/40 uppercase tracking-widest">Local Painting Services in {area.name}</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 max-w-4xl mx-auto">
            {area.keywords.map((kw, i) => (
              <span key={i}>• {kw}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Block */}
      <ServiceAreaBlock serviceName={`painting in ${area.name}`} />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-primary/10">
        <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Transform Your {area.name} Property</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Get in touch with Pine St. Painting today for a complimentary consultation and personalized estimate.
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6 rounded-none">
            <Link to="/contact">Book Your Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
