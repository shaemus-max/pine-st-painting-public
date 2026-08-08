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
import { Shield, Sun, Home, DollarSign, Leaf, Wrench, Droplets, Sparkles } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { serviceSchema, categorizedFaqSchema } from "@/seo/schema";


export default function Exterior() {

  const faqCategories: FAQCategory[] = [
          {
            category: "Comprehensive Exterior Painting FAQs",
            questions: [
              {
                q: "How much does it cost to paint the exterior of a house in Southern Georgian Bay or Muskoka?",
                a: <span>Because exterior projects vary depending on home size, siding materials, height, accessibility, and the amount of preparation needed (scraping, sanding, caulking), every quote is custom-crafted. Pine St. Painting is known throughout Southern Georgian Bay and Muskoka for exceptional craftsmanship and fair pricing. We provide a <Link to="/contact" className="text-primary hover:underline">free, detailed consultation and quote</Link> tailored specifically to your home's unique requirements.</span>
              },
              {
                q: "When is the best time of year to paint the exterior of a house in Ontario?",
                a: "The ideal exterior painting season in Ontario (including Barrie, Orillia, and Fenelon Falls) runs from late May through mid-October. We monitor weather conditions closely to ensure temperatures remain above the manufacturer's recommended minimums (usually 2°C to 10°C depending on the product) and that surfaces are completely dry from rain or morning dew before applying any coatings."
              },
              {
                q: "How long does exterior paint last in the harsh Canadian climate?",
                a: "A high-quality exterior paint job applied by professionals can last 7 to 10 years on wood siding, and up to 15 years on stucco, brick, or vinyl siding. This depends on the home's exposure to direct UV sunlight and harsh winter conditions. Proper preparation and using ultra-premium paints are the keys to longevity."
              },
              {
                q: "Do you power wash the house before painting?",
                a: "Always. Proper adhesion is impossible on a dirty surface. We perform a soft-wash using specialized cleaning solutions to safely remove mildew, dirt, algae, and chalking without damaging the wood fibers or forcing water behind the siding. We then allow the home to dry completely before any scraping or sanding begins."
              },
              {
                q: "Do you repair damaged or rotting wood before painting?",
                a: "Yes. Identifying and addressing failing wood is a critical part of our prep process. Minor wood rot is treated with specialized hardeners and epoxies. If fascia boards or siding panels are significantly rotted, we will recommend having them replaced by a carpenter before we apply any primer or paint."
              },
              {
                q: "Can you paint vinyl siding, and will it warp?",
                a: "Yes, vinyl siding can absolutely be painted and it provides an incredible transformation! However, it must be painted with premium 100% acrylic paints formulated specifically for vinyl. Crucially, you must choose 'vinyl-safe' colors (usually lighter shades). Painting vinyl with a dark color that isn't vinyl-safe will absorb too much heat from the sun and cause the siding to warp permanently."
              },
              {
                q: "What is the difference between solid stain and exterior paint?",
                a: <span>Solid stain penetrates the wood fibers slightly more and leaves a thinner film, which reduces the risk of peeling on rough-sawn surfaces like fences or <Link to="/services/decks" className="text-primary hover:underline">decks</Link>. Paint sits on top of the surface, creating a thicker, more protective film that provides a smoother finish and is available in higher sheens like Satin or Semi-Gloss.</span>
              },
              {
                q: "What are elastomeric coatings and when are they used?",
                a: "Elastomeric coatings are high-build, extremely flexible paints used primarily for masonry, concrete, and stucco. They are designed to bridge hairline cracks and stretch with temperature fluctuations, creating a waterproof barrier that prevents moisture intrusion while still allowing the building to breathe."
              },
              {
                q: "What happens if it rains during my exterior painting project?",
                a: "We constantly monitor local weather radars. If rain is forecasted, we will not apply paint that won't have sufficient time to cure. If an unexpected shower occurs, we immediately pause work, protect wet areas if possible, and assess any surfaces that may need to be scuff-sanded and recoated once they are completely dry."
              },
              {
                q: "Why should I hire professional exterior painters instead of doing it myself?",
                a: "Exterior painting is physically demanding, time-consuming, and dangerous without proper scaffolding, boom lifts, and ladder experience. Professionals have access to commercial-grade sprayers, premium coatings, and possess the expertise to perform rigorous prep work. We ensure the finish lasts for years, saving you money and protecting your biggest investment."
              }
            ]
          }
        ];

  return (
    <div className="pt-24 min-h-screen bg-background">
      <SEO
        title="Premium Exterior Painting | Pine St. Painting"
        description="Protect and beautify your home's exterior with our premium painting services in Muskoka and Georgian Bay."
        image="https://vibe.filesafe.space/1782173157380806648/assets/34145292-7a7b-440b-a0b3-5816c43b52ad.png"
        jsonLd={[
          serviceSchema({
            name: "Exterior Painting",
            description: "Protect and beautify your home's exterior with our premium painting services in Muskoka and Georgian Bay.",
            path: "/services/exterior",
          }),
          categorizedFaqSchema(faqCategories, "/services/exterior"),
        ]}
      />
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/34145292-7a7b-440b-a0b3-5816c43b52ad.png"
            alt="Luxury Exterior Painting"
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
            Exterior Painting
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto font-light"
          >
            Lasting beauty and protection for your home's facade.
          </motion.p>
        </div>
      </section>

      <TrustBanner />

      {/* Content */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6">Curb Appeal That Lasts</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                The exterior of your home is its first impression and its primary defense against the harsh Canadian elements. We use the highest-grade, weather-resistant coatings combined with rigorous surface preparation to ensure a finish that is as durable as it is beautiful.
              </p>
              <ul className="space-y-4 mb-8">
                {["Wood & Vinyl Siding", "Brick & Stucco", "Windows & Doors", "Fascia & Soffits", "Thorough Power Washing & Prep"].map((item, i) => (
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
                src="https://vibe.filesafe.space/1782173157380806648/assets/34145292-7a7b-440b-a0b3-5816c43b52ad.png"
                alt="Exterior Painting Detail"
                className="w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </div>
      </section>

      <WhyInvestSection
        title="Why Invest in Professional Exterior Painting?"
        image="https://vibe.filesafe.space/1782173157380806648/assets/7c5d9553-01b9-4478-a073-14d07de3ce25.png"
        imageAlt="Freshly painted home exterior with premium weather-resistant finish"
        reasons={[
          {
            title: "Weather Protection",
            description: "Shields your home against snow, rain, and UV damage, preventing wood rot, masonry decay, and costly structural issues."
          },
          {
            title: "Curb Appeal",
            description: "Instantly transforms the look of your home, making a striking first impression and significantly boosting your property's market value."
          },
          {
            title: "Preventative Maintenance",
            description: "Addressing peeling paint and failing caulking early saves thousands in carpentry and siding repairs down the road."
          },
          {
            title: "Pest Deterrence",
            description: "Sealing gaps and applying fresh, durable coatings helps keep insects, woodpeckers, and other pests out of your home's structure."
          }
        ]}
      />

      <ProcessSection
        title="Our Exterior Process"
        description="A thorough approach to protecting and beautifying your home's exterior."
        steps={[
          {
            title: "Setup",
            description: "Work is booked around the forecast, since siding needs dry surfaces and a mild overnight temperature. Gardens are covered and light fixtures are unclipped rather than painted around.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
          },
          {
            title: "Preparation",
            description: "Chalky and failing paint is washed off and scraped back to a sound edge. Bare wood is sanded, and gaps and end grain are caulked before anything is coated.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
          },
          {
            title: "Painting",
            description: "Primer goes on the same day a surface is opened up so nothing sits exposed overnight. We follow the shade around the house to keep a wet edge and avoid lap marks.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
          },
          {
            title: "Clean Up",
            description: "Ladders and drop sheets come down as each side is finished rather than stacking up until the end. Beds are uncovered and fixtures are refitted.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
          },
          {
            title: "Inspection",
            description: <>We walk the outside with you from the street and again up close. Exposed spots like <Link to="/areas/wasaga-beach" className="text-primary hover:underline">Wasaga Beach</Link> take more sun and wind, so the coating is specified to match.</>,
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
          }
        ]}
      />

      <ReasonsSection
        title="8 Reasons Why You Should Paint Your Home's Exterior"
        description="A professional exterior paint job is about much more than just color. It's your home's first line of defense against the elements."
        reasons={[
          {
            icon: Shield,
            title: "1. Ultimate Weather Protection",
            description: "High-quality exterior paint acts as a protective shield against rain, snow, and ice, preventing moisture from penetrating and rotting your home's structural wood."
          },
          {
            icon: Sun,
            title: "2. UV and Sun Damage Defense",
            description: "Premium coatings reflect harmful UV rays, preventing your siding and trim from drying out, cracking, or prematurely aging under the harsh summer sun."
          },
          {
            icon: Home,
            title: "3. Massive Curb Appeal Boost",
            description: "Nothing transforms a home faster than a fresh exterior color scheme. It instantly elevates your property's aesthetic and makes a striking first impression."
          },
          {
            icon: DollarSign,
            title: "4. Increases Property Value",
            description: "Exterior painting is one of the highest ROI investments for homeowners. A beautifully maintained exterior signals to buyers that the entire property is well cared for."
          },
          {
            icon: Wrench,
            title: "5. Identifies Hidden Damage",
            description: "During our rigorous prep process, we often uncover hidden issues like dry rot, failing caulking, or pest damage, allowing you to fix them before they become major structural problems."
          },
          {
            icon: Leaf,
            title: "6. Prevents Pest Intrusions",
            description: "Properly scraping, sanding, and caulking gaps around windows, doors, and fascia boards seals off entry points for insects and rodents."
          },
          {
            icon: Droplets,
            title: "7. Stops Mildew and Algae Growth",
            description: "Modern exterior paints include advanced mildewcides and fungicides that prevent the growth of ugly green algae and black mold on your siding."
          },
          {
            icon: Sparkles,
            title: "8. Extends the Life of Your Siding",
            description: "Whether you have wood, vinyl, or stucco, keeping a fresh, durable coat of paint on the surface extends its lifespan significantly, delaying costly siding replacements."
          }
        ]}
      />



      <FactorsToConsider
        title="Factors That Influence Your Exterior Quote"
        description="The cost of exterior painting isn't just about square footage. Here is what we evaluate during your consultation."
        factors={[
          { title: "Condition of Existing Paint", description: "If paint is heavily peeling or alligatoring, it requires extensive hand scraping, machine sanding, and specialized peel-stop primers before any topcoat is applied." },
          { title: "Height and Accessibility", description: "Homes built on steep grades, three-story peaks, or areas requiring scaffolding and boom lifts add time and specialized safety equipment costs to the project." },
          { title: "Substrate Repairs", description: "Replacing rotten fascia boards, repairing damaged stucco, or re-glazing old wooden windows are critical steps that must be completed prior to painting." },
          { title: "Number of Colors", description: "Using multiple colors for the body, trim, accents, and doors requires more masking, more cut-in time, and increases the overall labor." }
        ]}
      />

      <CategorizedFAQ
        categories={faqCategories}
      />

      <ServiceAreaBlock serviceName="Exterior Painting" />
    </div>
  );
}
