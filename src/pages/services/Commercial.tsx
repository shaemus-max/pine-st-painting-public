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
import { Building, Briefcase, Shield, Clock, TrendingUp, Sparkles, Wrench, DollarSign } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { serviceSchema, categorizedFaqSchema } from "@/seo/schema";


export default function Commercial() {

  const faqCategories: FAQCategory[] = [
          {
            category: "Comprehensive Commercial Painting FAQs",
            questions: [
              {
                q: "Can you paint our retail store or office overnight?",
                a: "Absolutely. We offer flexible, after-hours, weekend, and overnight scheduling to ensure zero disruption to your daily operations or retail hours. We use fast-drying, low-VOC and zero-VOC products so the space is completely ready, clean, and odor-free for your customers and staff the very next morning."
              },
              {
                q: "Are you fully insured and WSIB compliant?",
                a: "Yes. Pine St. Painting is fully insured with extensive $5M+ commercial liability coverage, and all of our workers are fully covered and in good standing under WSIB. We provide all necessary clearance certificates and insurance documentation to your property managers prior to starting any project."
              },
              {
                q: "Do you handle new commercial builds or just repaints?",
                a: "We handle both. We work closely with general contractors, architects, and designers on new luxury commercial build-outs, and we work directly with business owners or property managers for premium repaints, rebranding rollouts, and tenant improvements."
              },
              {
                q: "How much do commercial painters charge in Orillia, Barrie, or Collingwood?",
                a: <span>Commercial painting investment depends entirely on the building size, operational hours, safety requirements, and specialized coatings needed. Pine St. Painting is known throughout Orillia, Barrie, Collingwood, and surrounding regions for delivering high-durability commercial work at fair, competitive rates. We provide a comprehensive <Link to="/contact" className="text-primary hover:underline">free consultation and itemized proposal</Link> specific to your commercial property.</span>
              },
              {
                q: "What kind of paint do you use for high-traffic commercial spaces?",
                a: "Standard residential paint will not survive in a commercial environment. We specify commercial-grade coatings tailored to the space. This includes advanced scuff-resistant acrylics for retail walls, pre-catalyzed waterborne epoxies for high-durability areas, and specialized industrial enamels for high-touch surfaces."
              },
              {
                q: "Do you apply fire-retardant or specialty coatings?",
                a: "Yes. Depending on your building code requirements and specific industry needs, we can apply certified fire-retardant intumescent coatings, anti-graffiti paints for exterior surfaces, and specialized industrial epoxies for floors or demanding environments."
              },
              {
                q: "What is a DTM coating and when is it used?",
                a: <span>Direct-To-Metal (DTM) coatings are specialized industrial paints formulated to adhere directly to steel and aluminum without requiring a separate primer. They contain rust-inhibitive properties and are perfect for commercial metal doors, window frames, and exposed structural beams. Learn more in our <Link to="/insights/paint-types" className="text-primary hover:underline">Paint Types Guide</Link>.</span>
              },
              {
                q: "Can you match our brand's specific corporate colors?",
                a: "Yes. Brand consistency is critical for commercial spaces. We can perfectly color-match any corporate hex code, Pantone color, or physical sample you provide using advanced spectrophotometer technology to ensure your physical space exactly matches your brand guidelines."
              },
              {
                q: "How do you protect our inventory and office equipment during painting?",
                a: "We treat your commercial space with the same care as a luxury residence. All inventory, desks, computers, and retail displays are carefully moved or covered with new, pristine plastic sheeting. Floors are protected with heavy-duty commercial drop cloths and Ram Board where necessary."
              },
              {
                q: "Do you offer maintenance painting contracts?",
                a: "Yes. For property managers and high-traffic retail brands, we offer ongoing maintenance contracts. This ensures that high-wear areas, scuffed walls, and damaged trim are regularly touched up on a scheduled basis, keeping your commercial space looking pristine year-round."
              }
            ]
          }
        ];

  return (
    <div className="pt-24 min-h-screen bg-background">
      <SEO
        title="Commercial &amp; Specialty Projects | Pine St. Painting"
        description="Premium commercial and specialty painting services tailored for high-end businesses, boutiques, and large-scale luxury projects."
        image="https://vibe.filesafe.space/1782173157380806648/assets/8ef372fb-0453-444e-aba8-fc4b2b9a804d.png"
        jsonLd={[
          serviceSchema({
            name: "Commercial & Specialty Painting",
            description: "Premium commercial and specialty painting services tailored for high-end businesses, boutiques, and large-scale luxury projects.",
            path: "/services/commercial",
          }),
          categorizedFaqSchema(faqCategories, "/services/commercial"),
        ]}
      />
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/8ef372fb-0453-444e-aba8-fc4b2b9a804d.png"
            alt="Bright modern luxury commercial boutique interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6"
          >
            Commercial & Specialty Projects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto font-light"
          >
            Elevating your business environment with uncompromising quality.
          </motion.p>
        </div>
      </section>

      <TrustBanner />

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6">Unmatched Commercial Excellence</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Your business space is a reflection of your brand's commitment to quality. We provide ultra-premium commercial painting services tailored to luxury boutiques, high-end offices, and specialty projects. Our team works efficiently to minimize downtime while delivering a flawless, durable finish that leaves a lasting impression on your clients.
              </p>
              <ul className="space-y-4 mb-8">
                {["Boutique Retail Spaces", "High-End Office Interiors", "Restaurants & Hospitality", "Specialty Finishes", "After-Hours Scheduling"].map((item, i) => (
                  <li key={i} className="flex items-center text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8">
                <Link to="/contact">Request a Consultation</Link>
              </Button>
            </div>
            <div className="aspect-[4/5] relative">
              <img loading="lazy"
                src="https://vibe.filesafe.space/1782173157380806648/assets/0986b57c-25ac-4c52-878b-8317453e5cfa.png"
                alt="Bright commercial retail space painting detail"
                className="w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </div>
      </section>

      <WhyInvestSection
        title="Why Invest in Premium Commercial Painting?"
        image="https://vibe.filesafe.space/1782173157380806648/assets/60c8adf1-8d62-4d65-a70c-033f071996cc.png"
        imageAlt="Modern commercial interior with professionally painted walls"
        reasons={[
          {
            title: "Brand Perception",
            description: "A pristine, expertly finished environment directly reflects the quality of your business to high-end clients and customers."
          },
          {
            title: "Employee Morale",
            description: "Bright, clean, and thoughtfully colored workspaces improve productivity, focus, and overall staff satisfaction."
          },
          {
            title: "Minimal Downtime",
            description: "We offer after-hours and weekend scheduling to keep your business running smoothly while we transform the space."
          },
          {
            title: "Compliance & Safety",
            description: "Using appropriate industrial coatings for specific commercial environments ensures you meet safety and durability standards."
          }
        ]}
      />

      <ProcessSection
        title="Our Commercial Process"
        description="A streamlined approach designed to deliver premium results with minimal impact on your business operations."
        steps={[
          {
            title: "Consultation & Planning",
            description: <>We meet on site and agree the phasing, so you know which areas close and when. Most of this work runs evenings or weekends, and either can be quoted at <Link to="/contact" className="text-primary hover:underline">a site visit</Link>.</>,
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
          },
          {
            title: "Setup & Protection",
            description: "Stock and equipment are sheeted and the work zone is closed off with its own access route. Signage, exits and fire equipment stay visible throughout.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
          },
          {
            title: "Execution",
            description: "Coatings are chosen for the environment, whether that means scrubbable, low odour or a fast return to service. Crews work section by section so each area is finished and usable before the next opens.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
          },
          {
            title: "Site Restoration",
            description: "Protection is taken down overnight rather than left up through trading hours. Floors are left clean enough that your staff can open without touching anything.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
          },
          {
            title: "Final Walkthrough",
            description: "We sign off area by area with your manager and note anything outstanding with a date against it. Leftover paint is labelled with the batch numbers for future touch-ups.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
          }
        ]}
      />

      <ReasonsSection
        title="8 Reasons Why You Should Paint Your Commercial Space"
        description="Your physical business environment is one of your most powerful marketing tools. Here is why keeping it pristine matters."
        reasons={[
          {
            icon: Building,
            title: "1. Elevates Brand Perception",
            description: "Clients judge your business the moment they walk in. A clean, modern, and professionally painted space instantly communicates quality, trust, and success."
          },
          {
            icon: Briefcase,
            title: "2. Boosts Employee Morale",
            description: "Nobody wants to work in a dingy, outdated office. Bright, thoughtfully chosen colors improve employee mood, productivity, and overall job satisfaction."
          },
          {
            icon: Shield,
            title: "3. Protects High-Traffic Areas",
            description: "Commercial spaces endure heavy wear and tear. We apply specialized scuff-resistant and highly washable coatings that protect your walls from daily abuse."
          },
          {
            icon: TrendingUp,
            title: "4. Attracts Better Clients",
            description: "If you want to charge premium prices, your space must look premium. An ultra-premium finish helps justify higher rates and attracts a higher-end clientele."
          },
          {
            icon: Sparkles,
            title: "5. Improves Cleanliness and Hygiene",
            description: "Old, porous paint holds onto dirt and odors. Fresh, commercial-grade coatings create a sealed, easily sanitizable surface that keeps your business smelling and looking clean."
          },
          {
            icon: Clock,
            title: "6. Zero Business Disruption",
            description: "We offer flexible after-hours and weekend scheduling. You can leave a tired office on Friday and walk into a brand-new space on Monday morning without losing a single hour of business."
          },
          {
            icon: Wrench,
            title: "7. Ensures Code Compliance",
            description: "Depending on your industry, you may require specific coatings like fire-retardant intumescent paints or specialized epoxies to meet local building and safety codes."
          },
          {
            icon: DollarSign,
            title: "8. Increases Lease Value",
            description: "For property managers and landlords, a freshly painted commercial unit leases much faster and commands a significantly higher price per square foot."
          }
        ]}
      />



      <FactorsToConsider
        title="Factors That Influence Your Commercial Quote"
        description="Commercial projects require careful logistical planning. Here is what we assess."
        factors={[
          { title: "Scheduling & Hours", description: "Completing a project overnight or on weekends to avoid disrupting your business operations requires specialized scheduling and fast-drying products." },
          { title: "Surface Durability Needs", description: "A high-traffic restaurant corridor requires significantly more durable (and expensive) scuff-resistant coatings compared to a low-traffic private office." },
          { title: "Equipment & Access", description: "Painting exposed warehouse ceilings or high exterior facades requires renting scissor lifts, boom lifts, and implementing specific safety protocols." },
          { title: "Inventory Protection", description: "Painting a fully stocked retail store requires extensive masking and protection of inventory, which increases preparation time." }
        ]}
      />

      <CategorizedFAQ
        categories={faqCategories}
      />

      <ServiceAreaBlock serviceName="Commercial Painting" />
    </div>
  );
}
