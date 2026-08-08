import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { ProcessSection } from "@/components/ProcessSection";
import { TrustBanner } from "@/components/TrustBanner";
import { WhyInvestSection } from "@/components/WhyInvestSection";
import { InspirationGallery } from "@/components/InspirationGallery";
import { CategorizedFAQ, type FAQCategory } from "@/components/CategorizedFAQ";
import { ServiceAreaBlock } from "@/components/ServiceAreaBlock";
import { FactorsToConsider } from "@/components/FactorsToConsider";
import { ReasonsSection } from "@/components/ReasonsSection";
import { Sparkles, Brush, Home, TrendingUp, Shield, Wrench, Eye, Palette } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { serviceSchema, categorizedFaqSchema } from "@/seo/schema";


export default function Detailing() {

  const faqCategories: FAQCategory[] = [
          {
            category: "Comprehensive Fine Finish Painting FAQs",
            questions: [
              {
                q: "How much do painters charge for trim and fine finish work in Collingwood and Simcoe County?",
                a: <span>Fine finish painting is customized to the linear footage of trim, architectural complexity, door counts, surface prep, and whether off-site spray booth finishing is required. Pine St. Painting is renowned in Collingwood and Simcoe County for delivering glass-smooth, factory-grade finishes at fair, honest pricing. Contact us for a <Link to="/contact" className="text-primary hover:underline">free, detailed consultation and quote</Link> tailored specifically to your home.</span>
              },
              {
                q: "Do you spray or brush the trim and doors?",
                a: <span>Whenever possible, we prefer to spray interior doors, wainscoting, and intricate woodwork using our <Link to="/spray-studio" className="text-primary hover:underline">Fine Finish Spray Studio</Link> techniques. Spraying allows us to achieve a flawless, factory-like finish without any brush marks. When spraying isn't feasible, we use premium leveling enamels and ultra-fine brushes to mimic a sprayed look.</span>
              },
              {
                q: "Can you paint my 90s oak staircase to look modern?",
                a: "Yes. Updating heavy, honey-oak staircases is one of our specialties. The process involves extensive deglossing, applying specialized wood grain fillers to hide the deep oak texture, sanding it perfectly smooth, and applying high-adhesion bonding primers followed by ultra-durable urethane enamels."
              },
              {
                q: "How do you control dust during the extensive sanding process?",
                a: "We utilize advanced HEPA-filtered, dust-extracting sanding systems. These vacuums capture up to 99% of the fine dust at the source before it ever enters your home's air, keeping your environment clean and safe while allowing us to achieve a perfectly smooth surface."
              },
              {
                q: "What is a 'leveling enamel' and why do you use it?",
                a: <span>We use premium urethane and waterborne alkyd enamels (hybrid paints). These coatings are formulated with special resins that 'level out' as they dry. This self-leveling property naturally eliminates brush marks and roller stipple, creating a hard, durable, glass-like shell. Learn more in our <Link to="/insights/paint-types" className="text-primary hover:underline">Guide to Paint Types</Link>.</span>
              },
              {
                q: "How long does the enamel paint take to cure?",
                a: "While modern hybrid enamels dry to the touch within a few hours (allowing you to use the room), they undergo a chemical curing process that takes up to 14-30 days to reach their maximum hardness and scuff-resistance. We advise treating newly painted doors and trim with extra care during this curing period."
              },
              {
                q: "Should baseboards and trim be painted in a satin or gloss finish?",
                a: <span>Baseboards, doors, and architectural trim should be painted in a Pearl, Satin, or Semi-Gloss finish. These sheens create a tight, non-porous film that is highly durable, scuff-resistant, and easy to wipe clean. It also provides a beautiful architectural contrast against flat or eggshell walls. Check out our <Link to="/insights/paint-finish" className="text-primary hover:underline">Sheen Guide</Link> for visual examples.</span>
              },
              {
                q: "Should interior doors be the exact same color as the trim?",
                a: "In most traditional and modern designs, interior doors are painted the exact same color and sheen as the baseboards and casings for a seamless, unified look. However, painting interior doors a contrasting dark color (like charcoal, navy, or black) while keeping the trim white is a stunning, highly requested modern design trend."
              },
              {
                q: "Can you paint over old oil-based trim paint with new water-based paint?",
                a: "Not directly. If you apply water-based paint directly over a glossy oil finish, it will peel off easily. We must first thoroughly degloss the surface by sanding, clean it with a degreaser, and apply a specialized high-adhesion bonding primer. Once primed, we can safely apply modern, non-yellowing waterborne enamels."
              },
              {
                q: "Do you fix cracked caulking before painting trim?",
                a: "Absolutely. Cracked or separating caulking along baseboards, door casings, and wainscoting ruins the look of fine millwork. We cut out failing caulking and re-caulk all seams with premium, highly flexible acrylic-urethane sealants to ensure crisp, seamless architectural lines before any paint is applied."
              }
            ]
          }
        ];

  return (
    <div className="pt-24 min-h-screen bg-background">
      <SEO
        title="Fine Detailing &amp; Trim Painting | Pine St. Painting"
        description="Expert fine detailing, trim, and built-in cabinetry painting services for luxury homes."
        image="https://vibe.filesafe.space/1782173157380806648/assets/2bcddac2-8539-4ba4-b941-ae2b998561e4.png"
        jsonLd={[
          serviceSchema({
            name: "Fine Finish & Trim Painting",
            description: "Expert fine detailing, trim, and built-in cabinetry painting services for luxury homes.",
            path: "/services/fine-finish",
          }),
          categorizedFaqSchema(faqCategories, "/services/fine-finish"),
        ]}
      />
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/2bcddac2-8539-4ba4-b941-ae2b998561e4.png"
            alt="Fine Finish Painting Trim and Molding"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6"
          >
            Fine Finish Painting
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto font-light"
          >
            The master's touch for architectural elements.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6">Perfection in the Details</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                It's the intricate work that truly defines a luxury space. Our fine detailing services focus on the architectural elements that require a steady hand and an uncompromising eye for perfection. We deliver crisp lines and ultra-smooth finishes on your home's most delicate features.
              </p>
              <ul className="space-y-4 mb-8">
                {["Crown Molding & Baseboards", "Wainscoting & Beadboard", "Staircases & Railings", "Custom Built-ins", "Heritage Restoration"].map((item, i) => (
                  <li key={i} className="flex items-center text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8">
                <Link to="/contact">Request a Quote</Link>
              </Button>
            </div>
            <div className="aspect-[4/5] relative">
              <img loading="lazy"
                src="https://vibe.filesafe.space/1782173157380806648/assets/089da56f-549b-49ce-9d26-0f0204d43d97.png"
                alt="Fine Finish Staircase and Millwork Detail"
                className="w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </div>
      </section>

      <WhyInvestSection
        title="Why Invest in Fine Finish Painting?"
        image="https://vibe.filesafe.space/1782173157380806648/assets/e45a5e33-711c-4bd6-a253-c56f2db7ad37.png"
        imageAlt="Fine finish painted trim and millwork detail"
        reasons={[
          {
            title: "Architectural Enhancement",
            description: "Highlights wainscoting, crown molding, and custom millwork, elevating standard rooms into luxurious spaces."
          },
          {
            title: "Unmatched Durability",
            description: "We use specialized urethane enamels that resist chipping and scuffing on high-touch surfaces like doors and railings."
          },
          {
            title: "Factory-Like Smoothness",
            description: "Advanced sprayed finishes eliminate brush marks, delivering a flawless, mirror-like result on your most delicate features."
          },
          {
            title: "Instant Modernization",
            description: "Updating dark or dated oak trim to crisp, bright white instantly modernizes a space without costly renovations."
          }
        ]}
      />

      <ProcessSection
        title="Our Detailing Process"
        description="A specialized approach to architectural elements requiring the utmost precision."
        steps={[
          {
            title: "Setup",
            description: "Rooms are cleared further than a normal repaint needs, because dust is what ruins a smooth finish. Doorways are sealed off and extraction is set up before any coating starts.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
          },
          {
            title: "Preparation",
            description: "Old build-up is sanded flat and dents are filled with a hard-setting compound. Profiles are worked by hand so the mouldings read crisp again.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
          },
          {
            title: "Painting",
            description: "Material is sprayed or laid off with a fine brush depending on the profile, in thin coats. Between coats the whole run is denibbed so the surface stays flat to the touch.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
          },
          {
            title: "Clean Up",
            description: "Masking is pulled while the paint is still at the right stage to part cleanly. Sheeting and equipment go out the same day the last coat is applied.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
          },
          {
            title: "Inspection",
            description: <>We check the work at a low angle under a strong light, which shows anything head-on daylight hides. Kitchen doors and drawer fronts are handled the same way under <Link to="/services/cabinetry" className="text-primary hover:underline">cabinet refinishing</Link>.</>,
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
          }
        ]}
      />

      <ReasonsSection
        title="8 Reasons to Invest in Fine Finish Detailing"
        description="Your home's trim, doors, and built-ins are the architectural backbone of your interior design. Here is why finishing them perfectly matters."
        reasons={[
          {
            icon: Sparkles,
            title: "1. Creates a Flawless, Factory-Like Finish",
            description: "Unlike standard wall painting, fine finish spraying eliminates brush marks and roller stipple, delivering a mirror-smooth surface on your woodwork."
          },
          {
            icon: Eye,
            title: "2. Highlights Architectural Details",
            description: "Crisp, perfectly painted crown molding, wainscoting, and baseboards draw the eye and elevate the overall elegance of any room."
          },
          {
            icon: Shield,
            title: "3. Superior Durability for High-Touch Areas",
            description: "Doors, cabinets, and handrails endure constant use. Our specialized urethane enamels cure to a hard, scuff-resistant shell that stands up to daily wear and tear."
          },
          {
            icon: Brush,
            title: "4. Instantly Modernizes Dated Woodwork",
            description: "Transforming heavy, dark 90s oak trim or honey-toned doors into crisp white or bold, modern colors instantly brings your home into the present decade."
          },
          {
            icon: Palette,
            title: "5. Enables Color Drenching",
            description: "Painting your trim, doors, and walls the same color (color drenching) is a massive design trend that makes spaces feel larger, cozier, and highly curated."
          },
          {
            icon: TrendingUp,
            title: "6. Enhances Perceived Home Value",
            description: "When potential buyers see flawless, high-end millwork finishes, they immediately perceive the home as a luxury, well-maintained property."
          },
          {
            icon: Wrench,
            title: "7. Repairs Years of Wear and Damage",
            description: "Our meticulous prep process involves filling deep gouges, sanding out old drips from previous painters, and restoring the wood to a perfectly smooth state."
          },
          {
            icon: Home,
            title: "8. Ties the Entire Room Together",
            description: "Freshly painted trim acts as the perfect frame for your newly painted walls. It provides the crisp contrast needed to make your wall colors truly pop."
          }
        ]}
      />



      <FactorsToConsider
        title="Factors That Influence Your Fine Finish Quote"
        description="Achieving a mirror-like finish requires perfect preparation. Here is what we evaluate."
        factors={[
          { title: "Existing Paint Type", description: "If the trim was previously painted in oil-based paint, it must be thoroughly deglossed and coated with a specialized bonding primer before applying modern waterborne enamels." },
          { title: "Oak Grain Filling", description: "If you want to completely hide the heavy texture of 90s oak trim, we must apply multiple coats of grain filler and sand it perfectly smooth before painting." },
          { title: "Spraying vs. Brushing", description: "Spraying yields a flawless finish but requires extensive masking of the surrounding floors and walls, which increases preparation time." },
          { title: "Condition of Caulking", description: "Old, cracked, or separating caulking along baseboards and wainscoting must be removed and re-caulked to ensure seamless architectural lines." }
        ]}
      />

      <CategorizedFAQ
        categories={faqCategories}
      />

      <ServiceAreaBlock serviceName="Fine Finish Painting" />
    </div>
  );
}
