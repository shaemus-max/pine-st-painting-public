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
import { Shield, Sun, Droplets, Sparkles, DollarSign, Wrench, Leaf, TrendingUp } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { serviceSchema, categorizedFaqSchema } from "@/seo/schema";


export default function Decks() {

  const faqCategories: FAQCategory[] = [
          {
            category: "Comprehensive Deck Restoration FAQs",
            questions: [
              {
                q: "Can you just stain over my old, peeling deck?",
                a: "No, we will not simply paint over a peeling deck. Applying new stain over failing stain guarantees the new coat will also peel. We thoroughly strip, power wash with specialized wood cleaners, and heavily sand the failing coating off to ensure the new product can properly penetrate the bare wood."
              },
              {
                q: "How often do I need to re-stain or maintain my deck in Muskoka and Southern Georgian Bay?",
                a: "It depends on the product used and sun exposure in the Muskoka and Southern Georgian Bay regions. Solid film-forming stains may last 3-5 years before they begin to crack and peel. Premium penetrating oils (like Cutek) never peel, but they do fade. They require a simple wash and a maintenance coat every 1 to 3 years to maintain maximum protection and color."
              },
              {
                q: "How long does the deck restoration process take?",
                a: "Typically, we spend one day chemically cleaning and washing the deck. The wood must then dry for a minimum of 24-48 hours (depending on weather). We then return to sand the surfaces and apply the finish. Expect the entire process to span 3 to 5 days, weather permitting."
              },
              {
                q: "Why do you recommend penetrating oils instead of acrylic solid stains?",
                a: "Acrylic solid stains form a film on top of the wood, much like paint. When moisture inevitably gets trapped in the wood, the sun bakes it, causing the acrylic film to blister and peel. Penetrating oils soak deep into the timber, protecting it from the inside out while allowing the wood to breathe. They will never peel, making future maintenance drastically easier."
              },
              {
                q: "Why shouldn't I just pressure wash and stain the deck myself?",
                a: "DIY deck staining often fails within the first year due to improper prep (like using too much pressure and destroying the wood fibers, or not sanding). Renting heavy sanders, buying specialized wood strippers, and purchasing premium oils quickly adds up. Professional application ensures the wood is properly pH balanced and the finish lasts, saving you money and frustration."
              },
              {
                q: "Do you use solid stain or semi-transparent?",
                a: "If your deck is relatively new or has been fully stripped to bare wood, we highly recommend a semi-transparent penetrating oil to highlight the natural grain. If your deck is older, heavily weathered, or has a stubborn existing coating that cannot be fully removed, a premium solid stain is usually the best option."
              },
              {
                q: "What happens if it rains right after you stain the deck?",
                a: "We monitor local weather radars meticulously. Penetrating oils usually need 24-48 hours of dry weather to soak in and cure properly without spotting. If rain is forecasted within that window, we will delay the application to ensure your investment is protected."
              },
              {
                q: "Do you replace rotten deck boards?",
                a: "Yes, during our initial inspection and prep phase, we identify any boards that are structurally failing or severely rotted. We can replace these individual boards before the staining process begins to ensure your deck is safe and looks uniform."
              },
              {
                q: "What is the difference between deck staining and deck painting?",
                a: <span>Deck painting uses a thick, opaque coating that completely hides the wood grain. While it offers a uniform look, it is highly prone to peeling on horizontal surfaces where water sits. Deck staining (especially penetrating oils) enhances the natural wood grain and sinks into the pores, offering superior protection against peeling. For more on exterior coatings, see our <Link to="/services/exterior" className="text-primary hover:underline">Exterior Painting</Link> page.</span>
              },
              {
                q: "How much does professional deck restoration cost?",
                a: <span>Deck restoration is customized based on square footage, current stain condition, required sanding or stripping, and intricate railings or spindles. Pine St. Painting is recognized across Southern Georgian Bay and Muskoka for delivering lasting wood protection at fair pricing. We offer a <Link to="/contact" className="text-primary hover:underline">free, detailed consultation and quote</Link> to give you a transparent, exact proposal for your outdoor living space.</span>
              }
            ]
          }
        ];

  return (
    <div className="pt-24 min-h-screen bg-background">
      <SEO
        title="Deck Staining &amp; Painting | Pine St. Painting"
        description="Professional deck staining and painting services to protect and enhance your outdoor living spaces."
        image="https://vibe.filesafe.space/1782173157380806648/assets/d96946da-1a5f-4865-9f88-978e7bb53df8.png"
        jsonLd={[
          serviceSchema({
            name: "Deck Staining & Wood Restoration",
            description: "Professional deck staining and painting services to protect and enhance your outdoor living spaces.",
            path: "/services/decks",
          }),
          categorizedFaqSchema(faqCategories, "/services/decks"),
        ]}
      />
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/d96946da-1a5f-4865-9f88-978e7bb53df8.png"
            alt="Professionally restored wooden deck in suburban backyard"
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
            Decks, Staining & Wood Restoration
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto font-light"
          >
            Protect and enhance your outdoor living spaces.
          </motion.p>
        </div>
      </section>

      <TrustBanner />

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6">Outdoor Elegance</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Your deck is an extension of your home. We provide professional staining and painting services that not only elevate the look of your outdoor spaces but also provide crucial protection against moisture, UV rays, and temperature fluctuations.
              </p>
              <ul className="space-y-4 mb-8">
                {["Wood Deck Staining", "Solid Color Painting", "Fence Painting & Staining", "Pergolas & Gazebos", "Power Washing & Stripping"].map((item, i) => (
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
                src="https://vibe.filesafe.space/1782173157380806648/assets/52b54dae-fc0c-4713-acad-fdd31f8c9f6d.png"
                alt="Deck Staining Detail"
                className="w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </div>
      </section>

      <WhyInvestSection
        title="Why Invest in Professional Deck Restoration?"
        image="https://vibe.filesafe.space/1782173157380806648/assets/3b2bdc2a-0665-4e4d-89b6-6c570c2adeb4.png"
        imageAlt="Restored and freshly stained wooden deck"
        reasons={[
          {
            title: "Extend Lifespan",
            description: "Proper staining prevents rot, warping, and splitting of expensive decking materials, saving you thousands in replacement costs."
          },
          {
            title: "Enhanced Safety",
            description: "Thorough cleaning and sanding removes slippery algae, mold, and dangerous splinters, making the deck safe for bare feet."
          },
          {
            title: "Aesthetic Revival",
            description: "Professional restoration strips away years of gray weathering, restoring the rich, natural beauty of the original wood."
          },
          {
            title: "UV Protection",
            description: "Premium pigmented stains block harmful UV rays that degrade wood fibers, keeping your deck structurally sound."
          }
        ]}
      />

      <ProcessSection
        title="Our Deck Restoration Process"
        description="A comprehensive approach to renewing and protecting your outdoor wood surfaces."
        steps={[
          {
            title: "Setup & Cleaning",
            description: "Furniture and planters are lifted clear and the planting around the deck is covered before any water is used. Loose boards and fixings are checked while everything is still dry.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
          },
          {
            title: "Preparation",
            description: "Grey, worn fibre is cleaned off with a wood-safe stripper rather than a harsh caustic. Once the boards are dry they are sanded so the finish can soak in instead of sitting on top.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
          },
          {
            title: "Staining & Sealing",
            description: "Stain is worked along the length of each board and the excess is wiped back before it goes tacky. Cut ends and end grain get an extra pass, since that is where a deck fails first.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
          },
          {
            title: "Clean Up",
            description: "Dust is vacuumed out from between the boards rather than blown around the garden. Furniture goes back once the finish is hard enough not to mark.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
          },
          {
            title: "Inspection",
            description: <>We check the deck underfoot, along the rails and around the posts. Siding and trim are covered under <Link to="/services/exterior" className="text-primary hover:underline">exterior painting</Link> if the whole outside needs doing at once.</>,
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
          }
        ]}
      />

      <ReasonsSection
        title="8 Reasons Why You Should Restore Your Deck"
        description="Your deck is constantly exposed to the harshest elements. Proper restoration is essential for its survival and your enjoyment."
        reasons={[
          {
            icon: Shield,
            title: "1. Prevents Costly Wood Rot",
            description: "Bare, unprotected wood absorbs rain and snow, leading to deep structural rot. Premium stains seal the wood fibers, keeping moisture out and preventing decay."
          },
          {
            icon: Sun,
            title: "2. Blocks Harmful UV Damage",
            description: "Just like your skin, wood burns in the sun. UV rays break down the lignin in wood, turning it gray and brittle. Pigmented stains act as sunscreen for your deck."
          },
          {
            icon: DollarSign,
            title: "3. Saves Thousands on Replacement",
            description: "Lumber is incredibly expensive. Regularly maintaining and staining your deck costs a fraction of what it would cost to tear down and rebuild a neglected, rotting structure."
          },
          {
            icon: Sparkles,
            title: "4. Restores Natural Beauty",
            description: "Professional cleaning and sanding strip away years of gray weathering, black mildew, and dirt, revealing the rich, beautiful natural grain of the wood underneath."
          },
          {
            icon: Wrench,
            title: "5. Eliminates Dangerous Splinters",
            description: "As wood dries out and degrades, it splinters. Our thorough sanding and conditioning process smooths the surface, making it safe for bare feet and pets."
          },
          {
            icon: Droplets,
            title: "6. Stops Mold and Mildew Growth",
            description: "Damp, shaded decks are breeding grounds for slippery green algae and black mold. Our specialized cleaners kill these spores, and our stains prevent them from returning."
          },
          {
            icon: TrendingUp,
            title: "7. Boosts Outdoor Appeal",
            description: "A beautifully restored deck instantly elevates your entire backyard. It transforms an eyesore into a premium outdoor living space you'll actually want to use."
          },
          {
            icon: Leaf,
            title: "8. Protects Against Winter Freeze",
            description: "When water soaks into bare wood and freezes during Canadian winters, it expands, causing the boards to crack and split. Proper staining stops this freeze-thaw damage."
          }
        ]}
      />



      <FactorsToConsider
        title="Factors That Influence Your Deck Quote"
        description="Here is what we look for when assessing your outdoor wood restoration project."
        factors={[
          { title: "Current Coating Status", description: "Stripping off old, peeling solid stain or paint is the most labor-intensive part of deck restoration. Bare, weathered wood is much faster to prep." },
          { title: "Spindles and Railings", description: "While floorboards can be sanded with large floor sanders, every single spindle must be sanded and stained by hand, drastically increasing labor time." },
          { title: "Wood Type and Age", description: "Pressure-treated pine, cedar, and exotic hardwoods all require different prep methods and specific types of stain to ensure proper penetration." },
          { title: "Accessibility", description: "Second-story decks or decks surrounded by delicate landscaping require more time to safely wash, prep, and protect the surrounding area." }
        ]}
      />

      <CategorizedFAQ
        categories={faqCategories}
      />

      <ServiceAreaBlock serviceName="Deck Restoration" />
    </div>
  );
}
