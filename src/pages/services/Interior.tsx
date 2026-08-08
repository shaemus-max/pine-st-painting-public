import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ProcessSection } from "@/components/ProcessSection";
import { TrustBanner } from "@/components/TrustBanner";
import { WhyInvestSection } from "@/components/WhyInvestSection";
import { InspirationGallery } from "@/components/InspirationGallery";
import { CategorizedFAQ, type FAQCategory } from "@/components/CategorizedFAQ";
import { ServiceAreaBlock } from "@/components/ServiceAreaBlock";
import { FactorsToConsider } from "@/components/FactorsToConsider";
import { ReasonsSection } from "@/components/ReasonsSection";
import { DollarSign, Palette, Sparkles, Wrench, TrendingUp, Home, Droplets, Sun } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { serviceSchema, categorizedFaqSchema } from "@/seo/schema";

export default function Interior() {

  const faqCategories: FAQCategory[] = [
          {
            category: "Comprehensive Interior Painting FAQs",
            questions: [
              {
                q: "How much does it cost to paint the interior of a house in Simcoe County or Muskoka?",
                a: <span>Every home has unique circumstances based on layout, square footage, ceiling heights, trim complexity, and required surface preparation. Pine St. Painting is known across Simcoe County and Muskoka for delivering uncompromising quality at fair, transparent pricing. Each project begins with a <Link to="/contact" className="text-primary hover:underline">free detailed consultation and quote</Link> tailored specifically to your project so you receive an exact, no-surprise proposal.</span>
              },
              {
                q: "How long does a typical interior painting project take in areas like Collingwood or Barrie?",
                a: "For a professional crew, painting a standard 1,500 to 2,000 sq ft home typically takes 3 to 5 days, whether you're in Collingwood, Barrie, or Orillia. This timeline can extend if the scope includes extensive drywall repairs, popcorn ceiling removal, or detailed trim and wainscoting work. We pride ourselves on working efficiently while maintaining our ultra-premium standards, minimizing disruption to your daily life."
              },
              {
                q: "Do I need to move my furniture before the painters arrive?",
                a: "We handle the heavy lifting. We ask that you remove small fragile items, electronics, and wall hangings. Our team will carefully move your heavy furniture to the center of the room, wrap it securely in new plastic, and protect all your flooring with premium drop cloths before any prep work begins."
              },
              {
                q: "How often should interior walls be repainted?",
                a: "Generally, high-traffic areas like hallways, kitchens, and living rooms should be repainted every 3-5 years. Bedrooms and dining rooms can last 5-7 years, while baseboards and trim may need touch-ups every 2-4 years to maintain a crisp, clean look. Using premium, washable paints extends the lifespan of your finish."
              },
              {
                q: "Can you paint over dark colors with a lighter paint?",
                a: <span>Yes, absolutely. Going from a dark, heavy color to a light, airy neutral is one of the most impactful transformations. It requires proper technique—typically one coat of a high-hide, premium bonding primer followed by two coats of your chosen finish color. This ensures the dark color doesn't bleed through and you get the true, vibrant color you selected from our <Link to="/design-studio" className="text-primary hover:underline">Design Studio</Link>.</span>
              },
              {
                q: "What is the best paint finish (sheen) for a living room or bedroom?",
                a: <span>For most living rooms and bedrooms, an Eggshell or Matte finish is ideal. It provides a soft, elegant look that hides drywall imperfections while still offering washability. For high-moisture or high-traffic areas like kitchens and bathrooms, a Satin or Pearl finish is recommended for superior durability. Learn more in our <Link to="/insights/paint-finish" className="text-primary hover:underline">Guide to Paint Finishes</Link>.</span>
              },
              {
                q: "Should baseboards and trim be painted the same color as the walls?",
                a: <span>While painting trim the same color as the walls (color drenching) is a stunning modern trend, the most classic and popular approach is using crisp, clean whites (like Chantilly Lace) for baseboards and doors. This provides a sharp architectural contrast. Regardless of color, trim should always be painted in a durable Pearl or Semi-Gloss finish. For factory-like finishes, explore our <Link to="/services/fine-finish" className="text-primary hover:underline">Fine Finish Painting</Link> services.</span>
              },
              {
                q: "Do you repair drywall damage, nail holes, and cracks before painting?",
                a: "Yes, meticulous preparation is the foundation of a premium paint job. We fill all nail holes, repair drywall dings and dents, fix settling cracks, and scuff-sand the walls to ensure perfect adhesion. We also re-caulk trim and baseboards where necessary so the final result is seamless and flawless."
              },
              {
                q: "What is the difference between builder-grade paint and premium paint?",
                a: <span>Builder-grade paint is manufactured to be cheap and fast to apply, but it lacks durability, fades quickly, and is difficult to clean without the paint wiping off. Premium paints from brands like Sherwin Williams or Benjamin Moore contain higher quality resins and pigments. They offer superior coverage, washability, scuff resistance, and a much richer, deeper color profile. We only use ultra-premium materials for our <Link to="/services" className="text-primary hover:underline">painting services</Link>.</span>
              },
              {
                q: "Why should I hire professional painters instead of doing it myself?",
                a: "While DIY can save on upfront labor costs, professional painters bring speed, flawless technique, commercial-grade equipment, and access to premium contractor-grade materials. We eliminate the stress, the mess, and the weekends lost to prep work. Most importantly, we deliver crisp lines and a smooth, long-lasting finish that is very difficult to achieve without years of experience."
              }
            ]
          }
        ];

  return (
    <div className="pt-24 min-h-screen bg-background">
      <SEO
        title="Luxury Interior Painting Services | Pine St. Painting"
        description="Transform your home with our ultra-premium interior painting services. Serving Southern Georgian Bay, Simcoe County, and Muskoka."
        image="https://vibe.filesafe.space/1782173157380806648/assets/047f81f0-a329-44d6-97e0-040d2393fdec.png"
        jsonLd={[
          serviceSchema({
            name: "Interior Painting",
            description: "Transform your home with our ultra-premium interior painting services. Serving Southern Georgian Bay, Simcoe County, and Muskoka.",
            path: "/services/interior",
          }),
          categorizedFaqSchema(faqCategories, "/services/interior"),
        ]}
      />
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/047f81f0-a329-44d6-97e0-040d2393fdec.png"
            alt="Luxury Interior Painting"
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
            Interior Painting
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto font-light"
          >
            Flawless finishes for the most discerning homeowners.
          </motion.p>
        </div>
      </section>

      <TrustBanner />

      <WhyInvestSection
        title="5 Reasons to Hire Professional House Painters"
        image="https://vibe.filesafe.space/1782173157380806648/assets/cc9dedf7-336f-482b-8487-8c7056386e07.png"
        imageAlt="Professionally painted luxury interior living space"
        reasons={[
          { title: "Save Your Valuable Time", description: "If you have a busy schedule, hiring professionals ensures your project is completed cleanly and efficiently, without sacrificing your weekends." },
          { title: "Flawless, High-Quality Results", description: "Professional contractors deliver smooth, high-quality finishes with crisp lines and no drips, ensuring your home looks its absolute best." },
          { title: "Proper Preparation & Labor", description: "We handle the heavy lifting: moving furniture, protecting floors, drywall repair, sanding, and caulking, ensuring the surface is perfect before paint is applied." },
          { title: "Premium Materials & Expertise", description: "We use top-tier paints and have the expertise to choose the right sheen and product for every specific surface in your home." },
          { title: "Guaranteed Satisfaction & Warranties", description: "Hiring reputable painting services brings specialized warranties. If any details need attention, our team will return to make it right." }
        ]}
      />

      {/* Content */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6">Elevate Your Living Space</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Your home is your sanctuary. Our interior painting services are designed to enhance your living environment with meticulous attention to detail and ultra-premium materials. From soaring ceilings to intricate trim, we deliver a flawless finish that transforms the feel of your home.
              </p>
              <ul className="space-y-4 mb-8">
                {["Walls & Ceilings", "Trim & Baseboards", "Doors & Frames", "Wainscoting & Paneling", "Color Consultation"].map((item, i) => (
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
                src="https://vibe.filesafe.space/1782173157380806648/assets/b82c9867-8c8e-41a2-bff9-41dcce229265.png"
                alt="Modern Interior Painting Detail"
                className="w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </div>
      </section>

      <ProcessSection
        title="Our Interior Process"
        description="A meticulous approach to transforming your indoor spaces with minimal disruption."
        steps={[
          {
            title: "Setup",
            description: "We agree which rooms come out of use and in what order, so you still have a working house. Beds and bookcases are moved to the centre and sheeted, and floors are covered.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
          },
          {
            title: "Preparation",
            description: "Nail pops are refastened and filler is sanded flat. Any patch or bare spot is spot-primed so it doesn't flash through the topcoat.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
          },
          {
            title: "Painting",
            description: "Ceilings are done first, then walls, then trim, which keeps the cut lines clean. Two coats are standard unless the colour change calls for more.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
          },
          {
            title: "Clean Up",
            description: "Switch plates and hardware go back on once the last coat has set. Tape, liner and empty tins leave with us the same day.",
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
          },
          {
            title: "Inspection",
            description: <>We check the cut lines and corners ourselves, then go through each room with you. Trim and built-ins can be taken further with <Link to="/services/fine-finish" className="text-primary hover:underline">fine finish work</Link> if you want that level of detail.</>,
            image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
          }
        ]}
      />

      <ReasonsSection
        title="8 Reasons Why You Should Paint Inside Your Home"
        description="Beyond just aesthetics, a professional interior repaint offers incredible benefits for your home's value, hygiene, and your overall well-being."
        reasons={[
          {
            icon: DollarSign,
            title: "1. The Most Cost-Effective Home Transformation",
            description: (
              <>
                Compared to full-scale remodels, <Link to="/contact" className="text-primary hover:underline font-medium">professional interior painting</Link> is the most affordable way to completely revitalize your living space. It delivers an immediate, high-impact upgrade without the extensive costs of a renovation.
              </>
            )
          },
          {
            icon: Palette,
            title: "2. Adds Personality & Uniqueness to Your Space",
            description: (
              <>
                Tired of builder-basic beige? Unique interior house painting allows you to inject your personal style into every room. From a moody, dramatic dining room to a serene, airy bedroom, custom color palettes make your home truly yours.
              </>
            )
          },
          {
            icon: Sparkles,
            title: "3. Modernizes Your Living Environment",
            description: (
              <>
                Color trends evolve, and an outdated color scheme can make your entire home feel stuck in the past. Updating your walls with contemporary, modern paint colors instantly refreshes the aesthetic and brings your interior design into the present.
              </>
            )
          },
          {
            icon: Wrench,
            title: "4. Repairs & Restores Damaged Walls",
            description: (
              <>
                Over the years, walls endure dings, dents, nail holes, and scuffs. A crucial part of our <Link to="/services/interior" className="text-primary hover:underline font-medium">interior painting process</Link> is meticulous drywall repair and preparation, ensuring your walls look brand new before the finish coat is even applied.
              </>
            )
          },
          {
            icon: TrendingUp,
            title: "5. Maximizes Your Property Value",
            description: (
              <>
                If you are preparing to sell, fresh interior painting is one of the highest ROI home improvements you can make. A clean, neutral, and professionally painted interior helps potential buyers easily picture themselves living in the space.
              </>
            )
          },
          {
            icon: Home,
            title: "6. Elevates Your Entire Home's Style",
            description: (
              <>
                You'd be surprised how a fresh, flawless finish on your walls and ceilings can make your existing furniture, artwork, and flooring look better. High-quality interior painting ties your entire interior design scheme together cohesively.
              </>
            )
          },
          {
            icon: Droplets,
            title: "7. Cleans & Refreshes Your Environment",
            description: (
              <>
                Walls absorb dust, odors, and grime over time. The process of prepping and painting—especially when using modern, low-VOC premium paints—literally seals away old odors and leaves your home feeling incredibly clean and sanitized.
              </>
            )
          },
          {
            icon: Sun,
            title: "8. Enhances Mood & Positive Energy",
            description: (
              <>
                The psychology of color is real. The colors surrounding you affect your daily mood and energy levels. Coming home to a beautifully painted, flawlessly finished space that features colors you love naturally promotes positive energy and relaxation.
              </>
            )
          }
        ]}
      />



      <FactorsToConsider
        title="Factors That Influence Your Painting Quote"
        description="Every home is unique. Here are the key variables we assess when providing your detailed project estimate."
        factors={[
          { title: "Condition of the Walls", description: "Extensive drywall repair, sanding, filling, caulking, or plaster restoration will increase the labor required before the first coat of paint is even applied." },
          { title: "Going from Dark to Light", description: "Covering a deep, dark color with a lighter shade often requires specialized high-hide primers and additional coats to achieve a flawless, solid finish." },
          { title: "Number of Colors", description: "Choosing a single color for the entire home is more efficient. Selecting 4-5 different colors requires more materials, more cut-in time, and careful transitions." },
          { title: "Ceilings & Water Damage", description: "Painting ceilings, especially if they have water stains, smoke damage, or require popcorn ceiling removal, adds significant prep and painting time." },
          { title: "Wallpaper Removal", description: "Removing old wallpaper is a meticulous process. The residue must be cleaned, and the underlying drywall usually requires skim coating and sealing before painting." },
          { title: "Trim & Millwork Complexity", description: "Intricate wainscoting, crown molding, and French doors require detailed brushwork and premium enamels, which take more time than rolling flat walls." }
        ]}
      />

      <CategorizedFAQ
        categories={faqCategories}
      />

      <ServiceAreaBlock serviceName="Interior Painting" />
    </div>
  );
}
