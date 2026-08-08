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
import { DollarSign, Palette, Sparkles, Wrench, TrendingUp, Home, Shield, Recycle } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { serviceSchema, categorizedFaqSchema } from "@/seo/schema";


export default function Cabinets() {

  const faqCategories: FAQCategory[] = [
          {
            category: "Comprehensive Cabinet Refinishing FAQs",
            questions: [
              {
                q: "How much does it cost to paint kitchen cabinets in Barrie or Muskoka?",
                a: <span>Cabinet refinishing investment depends on kitchen size, door and drawer count, layout, oak grain filling requirements, and custom finishes. Cabinet refinishing remains one of the most cost-effective ways to transform your kitchen compared to a full replacement. Pine St. Painting is known for factory-grade quality at fair, transparent pricing. Contact us today for a <Link to="/contact" className="text-primary hover:underline">free, detailed consultation and quote</Link> specific to your kitchen.</span>
              },
              {
                q: "How long does the cabinet refinishing process take?",
                a: <span>A typical kitchen takes about 1.5 to 2 weeks from start to finish. However, we are only in your home for 3-4 days to prep, mask, and spray the fixed cabinet boxes (frames). We take all your doors and drawer fronts to our <Link to="/spray-studio" className="text-primary hover:underline">Fine Finish Spray Studio</Link> to be prepped and sprayed in a controlled environment. This means you have full access to your kitchen for most of the project duration.</span>
              },
              {
                q: "Do I need to empty my cabinets completely?",
                a: "No, you do not need to empty the main cabinet boxes. You only need to empty the drawers (since we remove the drawer faces) and clear off your countertops completely. The items inside the cabinet boxes can remain, as we typically do not paint the interiors and will mask the openings off entirely with plastic."
              },
              {
                q: "Can you change my cabinet hardware to a different size?",
                a: "Absolutely. If you want to upgrade from single-hole knobs to modern 5-inch pulls, we can accommodate that. We fill the old holes with a specialized two-part wood epoxy, sand them perfectly flush, and drill new holes using precise templates. Once primed and painted, the old holes will be completely invisible."
              },
              {
                q: "Why shouldn't I just paint my cabinets myself?",
                a: "While DIY painting might work for walls, DIY cabinet painting usually results in peeling, heavy brush marks, and a finish that chips around the handles within months. Kitchens endure grease, moisture, and constant impact. Professional cabinet refinishing requires commercial-grade spray equipment, meticulous degreasing, bonding primers, and specialized polyurethanes to achieve a durable, factory-grade finish."
              },
              {
                q: "What kind of paint do you use on cabinets?",
                a: <span>We do not use standard wall or trim paint. We utilize specialized 1K and 2K polyurethane enamels and waterborne alkyds that meet or exceed KCMA (Kitchen Cabinet Manufacturers Association) standards. These coatings are engineered specifically for cabinetry to provide extreme chemical, moisture, and scratch resistance. Read more in our <Link to="/insights/paint-types" className="text-primary hover:underline">Guide to Paint Types</Link>.</span>
              },
              {
                q: "How do you handle heavy oak grain texture?",
                a: "If you have 90s heavily grained oak cabinets, simply painting over them will leave the deep grain texture visible. We offer an optional, specialized 'grain-filling' process. We apply multiple coats of a high-build grain filler, sand it perfectly smooth, and then prime. This completely hides the deep oak texture, giving you a sleek, modern, MDF-like appearance."
              },
              {
                q: "Do you spray or brush the cabinet boxes in my home?",
                a: "We exclusively spray the cabinet boxes (frames) in your home, just as we spray the doors in our shop. Brushing or rolling leaves stipple texture and brush marks. By setting up a negative-pressure spray booth right in your kitchen, we deliver a flawless, glass-smooth factory finish on every visible surface."
              },
              {
                q: "Will the new cabinet finish chip or peel?",
                a: "No. Peeling and chipping are the result of poor preparation (failing to remove grease) or using the wrong primer. We utilize a rigorous multi-step degreasing and scuff-sanding process followed by high-adhesion bonding primers. When paired with our premium polyurethane topcoats, the finish chemically bonds to the wood, ensuring it will not peel."
              },
              {
                q: "Can you paint thermofoil or laminate cabinets?",
                a: "Yes, we can successfully refinish thermofoil, melamine, and laminate cabinets. However, the existing coating must be intact and not peeling. We use specialized extreme-bond primers that adhere to glossy, non-porous surfaces, allowing us to apply our premium topcoats with guaranteed adhesion."
              }
            ]
          }
        ];

  return (
    <div className="pt-24 min-h-screen bg-background">
      <SEO
        title="Cabinet Refinishing | Pine St. Painting"
        description="Ultra-premium cabinet refinishing for kitchens and bathrooms. Factory-like finish without the cost of replacement."
        image="https://vibe.filesafe.space/1782173157380806648/assets/91151031-e842-4741-a707-1ff4beae84eb.png"
        jsonLd={[
          serviceSchema({
            name: "Cabinet Refinishing",
            description: "Ultra-premium cabinet refinishing for kitchens and bathrooms. Factory-like finish without the cost of replacement.",
            path: "/services/cabinetry",
          }),
          categorizedFaqSchema(faqCategories, "/services/cabinetry"),
        ]}
      />
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/91151031-e842-4741-a707-1ff4beae84eb.png"
            alt="Cabinet Refinishing"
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
            Cabinetry, Built-Ins & Millwork
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto font-light"
          >
            A factory-like finish that transforms your space.
          </motion.p>
        </div>
      </section>

      <TrustBanner />

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6">Revitalize Your Kitchen</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Why replace when you can refinish? Our cabinet refinishing process utilizes advanced spray techniques and ultra-durable coatings to deliver a flawless, factory-like finish. We breathe new life into outdated kitchens and bathrooms at a fraction of the cost of a full renovation.
              </p>
              <ul className="space-y-4 mb-8">
                {["Kitchen Cabinets", "Bathroom Vanities", "Built-in Units", "Hardware Updating", "Custom Color Matching"].map((item, i) => (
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
                src="https://vibe.filesafe.space/1782173157380806648/assets/91151031-e842-4741-a707-1ff4beae84eb.png"
                alt="Cabinet Refinishing Detail"
                className="w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </div>
      </section>

      <WhyInvestSection
        title="Why Invest in Cabinet Refinishing?"
        image="https://vibe.filesafe.space/1782173157380806648/assets/9f25f511-0927-4c6b-ab6b-00b3518749c8.png"
        imageAlt="Refinished kitchen cabinetry with smooth sprayed finish"
        reasons={[
          {
            title: "Cost-Effective Transformation",
            description: "Save 50-70% compared to a full kitchen replacement while achieving the exact same visual impact and modern feel."
          },
          {
            title: "Factory-Grade Durability",
            description: "We use specialized 2K polyurethanes that rival original factory finishes in chemical and moisture resistance."
          },
          {
            title: "Endless Customization",
            description: "Unlike limited factory options, you can choose any color imaginable to perfectly match your home's unique aesthetic."
          },
          {
            title: "Eco-Friendly Choice",
            description: "Refinishing keeps perfectly good cabinet boxes out of the landfill, making it a highly sustainable renovation option."
          }
        ]}
      />

      <ProcessSection
        title="Our Cabinet Refinishing Process"
        description="A multi-step process delivering a durable, factory-like finish for your cabinetry."
        steps={[
          {
            title: "Setup & Removal",
            description: <>Every door, drawer front and hinge is numbered before it comes off, so the kitchen goes back exactly as it was. Where the schedule allows, the components come to <Link to="/spray-studio" className="text-primary hover:underline">our spray studio</Link> so the dust and smell stay out of your house.</>,
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
          },
          {
            title: "Preparation",
            description: "Cooking grease is cut back with a degreaser before anything is sanded, otherwise sanding drives it in deeper. Faces are then scuffed to an even matte and sealed with a bonding primer.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
          },
          {
            title: "Painting",
            description: "Coats are sprayed with proper flash-off between them to build a hard, washable film. Frames are cut in on site to match, so the whole kitchen reads as one finish.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
          },
          {
            title: "Reassembly",
            description: "Doors go back on their own hinges in their own openings, then each one is adjusted so the gaps sit even. Soft-close mechanisms are reset and tested.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
          },
          {
            title: "Inspection",
            description: "We open and close every door with you and check the edges where fingers actually land. You get the cure times in writing, since a new kitchen finish hardens over a couple of weeks.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
          }
        ]}
      />

      <ReasonsSection
        title="8 Reasons to Refinish Your Cabinets Instead of Replacing"
        description="Cabinet refinishing is the smartest way to achieve a brand-new kitchen look without the massive expense and disruption of a full remodel."
        reasons={[
          {
            icon: DollarSign,
            title: "1. Save 50-70% Over Replacement",
            description: "Why pay for brand new cabinet boxes when your current ones are perfectly structurally sound? Refinishing gives you the exact same visual impact for a fraction of the cost."
          },
          {
            icon: Sparkles,
            title: "2. Flawless, Factory-Grade Finish",
            description: "We don't just 'paint' cabinets. We use advanced spray equipment and 2K polyurethanes to deliver a smooth, hard, factory-like finish that looks and feels brand new."
          },
          {
            icon: Shield,
            title: "3. Extreme Durability",
            description: "Our specialized cabinet coatings are chemically resistant, moisture-resistant, and designed to withstand the daily wear, tear, and scrubbing of a busy kitchen."
          },
          {
            icon: Palette,
            title: "4. Infinite Color Choices",
            description: "When you buy new cabinets, you are limited to the manufacturer's stock colors. With refinishing, we can custom match any color in the world to perfectly fit your design vision."
          },
          {
            icon: Recycle,
            title: "5. The Eco-Friendly Choice",
            description: "Cabinet replacement sends thousands of pounds of perfectly good wood to the landfill. Refinishing is a highly sustainable choice that recycles your existing materials."
          },
          {
            icon: Wrench,
            title: "6. Allows for Hardware Upgrades",
            description: "Want to switch from dated knobs to sleek, modern pulls? We fill all the old holes with wood epoxy and drill new templates so your new hardware looks perfectly placed."
          },
          {
            icon: Home,
            title: "7. Minimal Kitchen Disruption",
            description: "A full kitchen remodel can leave you without a kitchen for months. Our refinishing process takes 1-2 weeks, and you can still use your kitchen for most of that time."
          },
          {
            icon: TrendingUp,
            title: "8. Massive ROI for Home Resale",
            description: "Kitchens sell houses. A modern, freshly refinished kitchen is one of the most attractive features to potential buyers and offers an incredible return on investment."
          }
        ]}
      />



      <FactorsToConsider
        title="Factors That Influence Your Cabinet Quote"
        description="To provide an accurate estimate, we evaluate the specific needs of your cabinetry."
        factors={[
          { title: "Number of Doors & Drawers", description: "Cabinet refinishing is generally priced per opening (each door and drawer front counts as an opening). The more openings, the higher the cost." },
          { title: "Oak Grain Filling", description: "If you have 90s oak cabinets, hiding the heavy wood grain requires applying multiple coats of grain filler and extensive hand-sanding before priming." },
          { title: "Hardware Changes", description: "If you are switching from knobs to handles, or changing the size of your handles, we must fill the old holes with wood epoxy, sand them flat, and drill new templates." },
          { title: "Condition of the Finish", description: "If the cabinets were previously painted by a DIYer with latex paint, the failing coating must be completely stripped or sanded off before we can apply professional enamels." },
          { title: "Two-Tone Designs", description: "Painting the upper cabinets one color and the lower cabinets or island a different color requires additional setup, materials, and spray time." }
        ]}
      />

      <CategorizedFAQ
        categories={faqCategories}
      />

      <ServiceAreaBlock serviceName="Cabinet Refinishing" />
    </div>
  );
}
