import { motion, Variants, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { ProcessSection } from "@/components/ProcessSection";
import { TrustBanner } from "@/components/TrustBanner";
import { ServiceAreaBlock } from "@/components/ServiceAreaBlock";
import { ColorConsultationBlock } from "@/components/ColorConsultationBlock";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { SEO } from "@/seo/SEO";
import { imgAttrs, SIZES } from "@/lib/images";

const Index = () => {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // Removed review widget script effect

  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="w-full">
      <SEO
        title="Pine St. Painting | Luxury Painters in Georgian Bay, Simcoe &amp; Muskoka"
        description="Fully insured luxury interior and exterior painting across Southern Georgian Bay, Simcoe County and Muskoka. Fine finish, cabinetry, decks and commercial work."
        image="/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp"
      />
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/30 mix-blend-multiply z-10" />
          <motion.div
            className="absolute inset-0 w-full h-[120%] -top-[10%]"
            style={{ y: backgroundY }}
          >
            <img loading="eager" fetchPriority="high"
              src="/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp"
            {...imgAttrs("/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp", SIZES.full)}
              alt="Luxury interior painting"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="container relative z-20 px-4 sm:px-6 lg:px-8 mx-auto text-center mt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto bg-black/40 backdrop-blur-md border border-white/10 p-8 md:p-16 shadow-2xl"
          >
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
              Elevating Spaces with <span className="text-[#c9a84c] italic">Precision</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
              Ultra-premium residential interior & exterior painting serving Southern Georgian Bay, Simcoe County & Muskoka.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-none">
                <Link to="/contact">Request a Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-black text-lg px-8 py-6 rounded-none bg-transparent">
                <Link to="/services">Explore Services</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <TrustBanner />

      {/* Intro Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-6">The Art of <br/>Fine Painting</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                At Pine St. Painting, we believe that a beautifully painted space transforms not just a house, but the way you live in it. Our meticulous attention to detail, premium materials, and unwavering commitment to excellence ensure results that stand the test of time.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fully insured and trusted across Muskoka and Georgian Bay, we treat your home with the utmost respect, delivering a flawless finish with minimal disruption to your daily life.
              </p>
              <Link to="/about" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors uppercase tracking-wider text-sm">
                Our Story <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] max-w-md mx-auto lg:ml-auto"
            >
              <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 -z-10" />
              <img loading="lazy"
                src="/images/ec3931bb-37de-46ca-bac5-067e722d5bd2.webp"
                      {...imgAttrs("/images/ec3931bb-37de-46ca-bac5-067e722d5bd2.webp", SIZES.card)}
                alt="Jacob, Owner of Pine St. Painting"
                className="w-full h-full object-cover object-top shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Reviews Widget */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <iframe
            title="Customer reviews for Pine St. Painting"
            loading="lazy"
            className="lc_reviews_widget"
            src="https://reputationhub.site/reputation/widgets/review_widget/YABGk2rDOh7nDOEG9EYQ?widgetId=6a5ba7372c90db1e4f0aba5d"
            frameBorder="0"
            scrolling="no"
            style={{ minWidth: "100%", width: "100%" }}
          ></iframe>
        </div>
      </section>


      {/* Services Masonry */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Expertise</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Comprehensive painting solutions tailored to luxury residences.</p>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplayPlugin.current]}
            className="w-full relative"
          >
            <CarouselContent>
              <CarouselItem className="md:basis-2/3 lg:basis-3/5">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="group relative overflow-hidden aspect-[16/9] md:aspect-auto md:h-[500px] w-full"
                >
                  <img loading="lazy"
                    src="/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp"
                      {...imgAttrs("/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp", SIZES.card)}
                    alt="Interior Painting"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-serif text-white mb-2">Interior Painting</h3>
                    <p className="text-white/90 mb-4 max-w-md">Walls, ceilings, trim, and doors finished to perfection with premium low-VOC paints.</p>
                    <Link to="/services/interior" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                      Learn more<span className="sr-only"> about Interior Painting</span>{" "}<ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </CarouselItem>

              <CarouselItem className="md:basis-1/3 lg:basis-2/5">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="group relative overflow-hidden aspect-square md:aspect-auto md:h-[500px] w-full"
                >
                  <img loading="lazy"
                    src="/images/34145292-7a7b-440b-a0b3-5816c43b52ad.webp"
                      {...imgAttrs("/images/34145292-7a7b-440b-a0b3-5816c43b52ad.webp", SIZES.card)}
                    alt="Exterior Painting"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-serif text-white mb-2">Exterior Painting</h3>
                    <p className="text-white/90 mb-4">Weather-resistant coatings that protect and beautify your home's exterior.</p>
                    <Link to="/services/exterior" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                      Learn more<span className="sr-only"> about Exterior Painting</span>{" "}<ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </CarouselItem>

              <CarouselItem className="md:basis-1/2 lg:basis-2/5">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="group relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-[500px] w-full"
                >
                  <img loading="lazy"
                    src="/images/803563e4-7ea3-41da-866c-7f0531b3ea65.webp"
                      {...imgAttrs("/images/803563e4-7ea3-41da-866c-7f0531b3ea65.webp", SIZES.card)}
                    alt="Fine Finish Painting"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-serif text-white mb-2">Fine Finish Painting</h3>
                    <p className="text-white/90 mb-4">Flawless, durable finishes for your most touched surfaces and architectural details.</p>
                    <Link to="/services/fine-finish" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                      Learn more<span className="sr-only"> about Fine Finish Painting</span>{" "}<ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </CarouselItem>

              <CarouselItem className="md:basis-1/2 lg:basis-2/5">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="group relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-[500px] w-full"
                >
                  <img loading="lazy"
                    src="/images/91151031-e842-4741-a707-1ff4beae84eb.webp"
                      {...imgAttrs("/images/91151031-e842-4741-a707-1ff4beae84eb.webp", SIZES.card)}
                    alt="Cabinet Refinishing"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-serif text-white mb-2">Cabinetry, Built-Ins & Millwork</h3>
                    <p className="text-white/90 mb-4">Revitalize your kitchen or bathroom with our ultra-premium, factory-like cabinet refinishing.</p>
                    <Link to="/services/cabinetry" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                      Learn more<span className="sr-only"> about Cabinet Refinishing</span>{" "}<ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </CarouselItem>

              <CarouselItem className="md:basis-1/2 lg:basis-2/5">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="group relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-[500px] w-full"
                >
                  <img loading="lazy"
                    src="/images/52b54dae-fc0c-4713-acad-fdd31f8c9f6d.webp"
                      {...imgAttrs("/images/52b54dae-fc0c-4713-acad-fdd31f8c9f6d.webp", SIZES.card)}
                    alt="Deck Staining/Painting"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-serif text-white mb-2">Decks, Staining & Wood Restoration</h3>
                    <p className="text-white/90 mb-4">Preserve and enhance your outdoor living areas with professional staining and painting.</p>
                    <Link to="/services/decks" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                      Learn more<span className="sr-only"> about Deck Staining</span>{" "}<ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </CarouselItem>

              <CarouselItem className="md:basis-1/2 lg:basis-2/5">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="group relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-[500px] w-full"
                >
                  <img loading="lazy"
                    src="/images/b5125b98-579b-4cd1-bbdd-dbccbe16e4f7.webp"
                      {...imgAttrs("/images/b5125b98-579b-4cd1-bbdd-dbccbe16e4f7.webp", SIZES.card)}
                    alt="Commercial & Specialty Projects"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-3xl font-serif text-white mb-2">Commercial & Specialty Projects</h3>
                    <p className="text-white/90 mb-4">Premium commercial painting tailored for luxury boutiques and high-end offices.</p>
                    <Link to="/services/commercial" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                      Learn more<span className="sr-only"> about Commercial & Specialty Projects</span>{" "}<ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </CarouselItem>
            </CarouselContent>

            <div className="flex justify-center gap-4 mt-12">
              <CarouselPrevious className="static transform-none bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground h-12 w-12" />
              <CarouselNext className="static transform-none bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground h-12 w-12" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Process Section */}
      <ProcessSection
        title="Our Painting Process"
        description="At Pine St. Painting, we take pride in our rigorous work ethic and process. Here is a brief overview of the journey we'll take together on your project."
        steps={[
          {
            title: "Setup",
            description: "Furniture is moved back and covered, and floors are protected with drop cloths before anything else begins. Exterior surfaces are washed down and given time to dry.",
            image: "/images/0d7a06f0-6a05-4755-9d52-edbf82907d20.webp"
          },
          {
            title: "Preparation",
            description: "Cracks are filled, stains are sealed so they don't bleed through, and surfaces are scuff-sanded. Outside, loose paint is scraped back and open joints are caulked.",
            image: "/images/e1d1a0fa-8596-431e-9c19-1ef020b5b433.webp"
          },
          {
            title: "Painting",
            description: "Repairs are primed first, then premium paint is applied in even coats. We stick to the conditions each product needs so the finish cures the way it should.",
            image: "/images/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.webp"
          },
          {
            title: "Clean Up",
            description: "The work area is tidied at the end of every day, not just at the end of the job. Furniture and fixtures go back where they started.",
            image: "/images/cbb0d77c-97db-4369-a4ae-40e6abc98177.webp"
          },
          {
            title: "Inspection",
            description: <>We run our own check before you see anything, then walk the finished work with you. It is the same five steps on every job, in every <Link to="/areas" className="text-primary-strong hover:underline">area we serve</Link>.</>,
            image: "/images/21f757f4-672b-4ada-925f-7f65fb650542.webp"
          }
        ]}
      />



      {/* Insights Section */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Insights & Inspiration</h2>
              <p className="text-lg text-muted-foreground">An editorial curation of design trends, expert advice, and the art of fine painting.</p>
            </div>
            <Link to="/insights" className="inline-flex items-center text-primary-strong font-medium hover:text-primary-strong/80 transition-colors uppercase tracking-wider text-sm shrink-0">
              See All Articles <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: false,
            }}
            className="w-full relative"
          >
            <CarouselContent>
              {[
                {
                  id: "psychology-of-color",
                  title: "The Psychology of Color in Luxury Interiors",
                  category: "Design Trends",
                  image: "/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp",
                },
                {
                  id: "exterior-preparation",
                  title: "Preparing Your Home for Exterior Painting: A Masterclass",
                  category: "Expert Advice",
                  image: "/images/34145292-7a7b-440b-a0b3-5816c43b52ad.webp",
                },
                {
                  id: "fine-finish-woodwork",
                  title: "The Resurgence of Fine Finish Woodwork",
                  category: "Architecture",
                  image: "/images/bfb815c4-a415-4691-85e1-83e78e46d169.webp",
                },
                {
                  id: "choosing-sheen",
                  title: "Choosing the Right Sheen for Every Room",
                  category: "Technical Guide",
                  image: "/images/91151031-e842-4741-a707-1ff4beae84eb.webp",
                },
                {
                  id: "cabinet-refinishing",
                  title: "Cabinet Refinishing: The Ultimate Kitchen Transformation",
                  category: "Transformations",
                  image: "/images/52b54dae-fc0c-4713-acad-fdd31f8c9f6d.webp",
                }
              ].map((article, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="group block h-full"
                  >
                    <Link to={`/insights/${article.id}`} className="block h-full border border-border bg-background overflow-hidden hover:border-primary/50 transition-colors">
                      <div className="aspect-[4/3] overflow-hidden relative">
                        <img loading="lazy"
                          src={article.image}
          {...imgAttrs(article.image, SIZES.card)}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                      </div>
                      <div className="p-8">
                        <div className="flex items-center gap-3 mb-4 text-xs tracking-widest uppercase text-primary font-medium">
                          <span>{article.category}</span>
                        </div>
                        <h3 className="text-2xl font-serif leading-snug group-hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                      </div>
                    </Link>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="flex justify-center md:justify-end gap-4 mt-8">
              <CarouselPrevious className="static transform-none bg-background border-border hover:bg-primary hover:text-primary-foreground h-12 w-12" />
              <CarouselNext className="static transform-none bg-background border-border hover:bg-primary hover:text-primary-foreground h-12 w-12" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Color Consultation */}
      <ColorConsultationBlock />

      {/* Service Areas */}
      <ServiceAreaBlock serviceName="painting services" />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 z-0" />
        <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Ready to Transform Your Space?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Contact us today for a complimentary consultation and discover the Pine St. difference.
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6 rounded-none">
            <Link to="/contact">Book Your Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
