import { motion } from "framer-motion";
import { CategorizedFAQ } from "@/components/CategorizedFAQ";
import { Link } from "react-router-dom";
import { SEO } from "@/seo/SEO";
import { categorizedFaqSchema } from "@/seo/schema";
import { imgAttrs, SIZES } from "@/lib/images";

const PaintTypes = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const baseTypes = [
    {
      title: "Latex Paints",
      subtitle: "The Versatile Standard",
      description: "Water-based latex paints are the most common choice for residential painting. They offer fast drying times, low VOCs (volatile organic compounds), and easy soap-and-water cleanup. Latex remains flexible over time, which prevents cracking.",
      bestFor: ["Interior walls & ceilings", "Exterior siding", "Low-traffic areas"],
      image: "/images/4aa35f9a-8c0b-4fc9-ac10-c4ff7cae14b3.webp",
    },
    {
      title: "Oil Paints",
      subtitle: "The Traditional Standard",
      description: "Oil-based paints are known for their incredibly smooth, glass-like finish and exceptional durability. While they take longer to dry and require mineral spirits for cleanup, their hard, protective shell is legendary in the industry.",
      bestFor: ["High-traffic trim", "Baseboards", "Historical restorations"],
      image: "/images/b9ad0492-e975-4284-af04-885be9caf238.webp",
    },
    {
      title: "Hybrid Paints",
      subtitle: "The Best of Both Worlds",
      description: "Also known as waterborne alkyds, hybrid paints offer the leveling and hard-wearing durability of an oil paint, but with the low VOCs, non-yellowing properties, and easy water cleanup of a latex. They are the modern professional's choice.",
      bestFor: ["Kitchen cabinets", "Doors & Trim", "Built-in millwork"],
      image: "/images/00a2305c-8018-4806-ad94-76b2279f8fbe.webp",
    }
  ];

  const specialtyCoatings = [
    {
      title: "Urethane Paints",
      description: "Urethanes are high-performance coatings that offer extreme durability, chemical resistance, and UV protection. Often used where a tough, scuff-resistant finish is required.",
      applications: "Exterior doors, floors, and heavy-duty trim."
    },
    {
      title: "Alkyds",
      description: "Synthetic oil paints that flow beautifully and level out brush marks. They cure to a very hard finish, making them ideal for areas that get touched or bumped frequently.",
      applications: "Cabinetry, furniture, and intricate millwork."
    },
    {
      title: "Epoxies",
      description: "A two-part system consisting of a resin and a hardener. Once cured, epoxy is rock-hard and incredibly resistant to abrasions, stains, and chemicals.",
      applications: "Garage floors, commercial spaces, and industrial environments."
    },
    {
      title: "Direct to Metal (DTM)",
      description: "Specially formulated to adhere directly to metal surfaces without the need for a separate primer. They contain rust-inhibitive properties to prevent corrosion.",
      applications: "Railings, metal roofs, steel doors, and structural steel."
    },
    {
      title: "Masonry Paints",
      description: "Elastomeric and breathable coatings designed specifically for brick, concrete, and stucco. They expand and contract with the substrate and prevent water intrusion.",
      applications: "Exterior brick, stucco walls, and foundation blocks."
    }
  ];

  const faqs = [
    {
      category: "Comprehensive Guide to Paint Types & Applications",
      questions: [
        {
          q: "What is the primary difference between interior and exterior paint?",
          a: <span>The main difference lies in the resins and additives used. <Link to="/services/exterior" className="text-primary-strong hover:underline">Exterior paints</Link> use softer resins to expand and contract with Ontario's extreme temperature swings, which is especially important for homes in Muskoka and Southern Georgian Bay, preventing cracking. They also contain heavy-duty UV protectants and mildewcides. <Link to="/services/interior" className="text-primary-strong hover:underline">Interior paints</Link> use harder, more rigid resins for scuff resistance and scrubbability, and are formulated with low or zero VOCs to protect indoor air quality.</span>
        },
        {
          q: "Can I use exterior paint inside my house or interior paint outside?",
          a: "No, you should never mix their applications. Using exterior paint indoors can expose you to harmful VOCs, off-gassing, and mildewcides that aren't meant for enclosed spaces. Conversely, using interior paint outside will result in rapid failure—it will quickly fade from UV exposure, crack from temperature changes, and succumb to mold because it lacks the necessary protective additives."
        },
        {
          q: "How do I know if my current trim paint is oil-based or water-based latex?",
          a: "You can perform a simple 'rubbing alcohol test'. Soak a cotton ball or rag in rubbing alcohol and rub it vigorously over a small, inconspicuous area of the painted trim. If the paint transfers onto the rag and softens, it is a water-based latex or acrylic paint. If no paint transfers and the surface remains hard and shiny, it is an oil-based (alkyd) paint."
        },
        {
          q: "Can I paint water-based latex directly over old oil-based paint?",
          a: "Not directly. If you apply latex directly over a glossy oil-based finish, it will not adhere properly and will eventually peel off like a sunburn. You must first degloss the surface by sanding, clean it thoroughly, and apply a high-quality, high-adhesion bonding primer. Once the primer is cured, you can safely apply a modern hybrid or latex topcoat."
        },
        {
          q: "What is the best type of paint for kitchen cabinets and built-ins?",
          a: <span>For <Link to="/services/cabinetry" className="text-primary-strong hover:underline">cabinetry and millwork</Link>, modern waterborne alkyds (hybrid paints) or specialized cabinet urethanes are the gold standard. They provide the hard, durable, self-leveling finish of a traditional oil paint, but without the strong odors, long dry times, or tendency to yellow over time.</span>
        },
        {
          q: "What are low-VOC and zero-VOC paints, and why do they matter?",
          a: "VOCs (Volatile Organic Compounds) are chemical solvents that evaporate into the air as paint dries, causing strong 'new paint' odors and potential respiratory irritation. Low-VOC and zero-VOC paints use water as the primary solvent, drastically reducing off-gassing. This ensures a healthier indoor environment for your family and pets, allowing you to occupy the space immediately after painting."
        },
        {
          q: "Do I really need to use a primer before painting interior walls?",
          a: "It depends on the surface. Primer is absolutely essential when painting over bare drywall (to seal the porous surface), over patched repairs, over bare wood (to block tannins), or when making a drastic color change (like painting white over dark red). If you are simply refreshing a previously painted wall with a similar color, a high-quality 'paint-and-primer-in-one' is usually sufficient."
        },
        {
          q: "What type of paint is best for high-moisture areas like bathrooms and kitchens?",
          a: <span>High-moisture areas require paints formulated with advanced antimicrobial additives to resist mold and mildew. Typically, a premium 100% acrylic latex paint in a <Link to="/insights/paint-finish" className="text-primary-strong hover:underline">Satin or Pearl finish</Link> is recommended, as the tighter resin structure prevents moisture from penetrating the film and makes the walls easier to wipe down.</span>
        },
        {
          q: "What is DTM (Direct to Metal) paint and when should I use it?",
          a: "DTM stands for Direct to Metal. These are specialized architectural coatings formulated to adhere directly to metal substrates like steel doors, aluminum siding, or iron railings without requiring a separate primer. They contain rust-inhibitive properties that seal the metal and prevent oxidation and corrosion from forming."
        },
        {
          q: "Why are hybrid paints replacing traditional oil paints in residential painting?",
          a: <span><Link to="/services/fine-finish" className="text-primary-strong hover:underline">Fine finish painting</Link> has evolved. While traditional oil paints offer great durability, they are high in VOCs, take days to cure, require harsh chemical solvents for cleanup, and inevitably yellow over time (especially in dark rooms). Hybrid paints (waterborne alkyds) solve all these issues—they clean up with water, don't yellow, and dry much faster while still providing an incredibly hard, durable shell.</span>
        }
      ]
    }
  ];

  return (
    <div className="w-full bg-background">
      <SEO
        title="The Ultimate Guide to Paint Types | Pine St. Painting"
        description="Understand interior vs exterior paint, latex vs oil bases, specialty coatings and primers so you can choose the right product for your project."
        image="/images/4aa35f9a-8c0b-4fc9-ac10-c4ff7cae14b3.webp"
        type="article"
        jsonLd={categorizedFaqSchema(faqs, "/insights/paint-types")}
      />
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply z-10" />
          <img loading="eager" fetchPriority="high"
            src="/images/4aa35f9a-8c0b-4fc9-ac10-c4ff7cae14b3.webp"
          {...imgAttrs("/images/4aa35f9a-8c0b-4fc9-ac10-c4ff7cae14b3.webp", SIZES.full)}
            alt="Different types of paint"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-20 px-4 text-center mt-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-4xl mx-auto">
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Expert Advice</span>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
              The Ultimate Guide to Paint Types
            </h1>
            <p className="text-xl text-white/90 font-light drop-shadow-md">
              Not all paint is created equal. Understanding the difference between latex, oil, hybrid, and specialty coatings is the first step to a flawless, long-lasting finish.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interior vs Exterior */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">The Fundamentals</span>
                <h2 className="text-4xl font-serif mb-6">Interior vs. Exterior Paint</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  While they may look similar in the can, interior and exterior paints are engineered for entirely different environments. Using the wrong type can lead to premature failure, peeling, or poor indoor air quality.
                </p>

                <div className="space-y-8 mt-8">
                  <div className="bg-background p-6 border border-border shadow-sm">
                    <h3 className="text-2xl font-serif mb-3 text-foreground">Exterior Paint</h3>
                    <p className="text-muted-foreground mb-4">Formulated to survive the harsh Ontario elements. It contains softer, more flexible resins that allow the paint to expand and contract with temperature swings without cracking. It also includes heavy-duty UV protectants to prevent fading and mildewcides to fight organic growth.</p>
                  </div>
                  <div className="bg-background p-6 border border-border shadow-sm">
                    <h3 className="text-2xl font-serif mb-3 text-foreground">Interior Paint</h3>
                    <p className="text-muted-foreground mb-4">Engineered for the demands of daily living. It utilizes harder, more rigid resins designed to resist scuffs, scratches, and repeated scrubbing. Crucially, modern interior paints are formulated with low or zero VOCs to protect your family's health and indoor air quality.</p>
                  </div>
                </div>
              </div>
              <div className="relative h-[600px] w-full">
                <img loading="lazy"
                  src="/images/f9f6aabd-795a-45c6-8e00-f95caeac5caf.webp"
          {...imgAttrs("/images/f9f6aabd-795a-45c6-8e00-f95caeac5caf.webp", SIZES.full)}
                  alt="Interior and exterior painting differences"
                  className="absolute inset-0 w-full h-full object-cover shadow-2xl"
                />
                <div className="absolute inset-0 border-8 border-background/20 m-4 pointer-events-none"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Core Bases */}
      <section className="py-24 border-y border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-6">The Core Bases</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every architectural coating falls into one of three primary categories. Knowing which base to choose dictates the durability, finish, and maintenance of your project.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {baseTypes.map((base, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-card border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img loading="lazy"
                    src={base.image}
          {...imgAttrs(base.image, SIZES.card)}
                    alt={base.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-serif text-white mb-1">{base.title}</h3>
                    <p className="text-primary text-sm font-medium tracking-wider uppercase">{base.subtitle}</p>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {base.description}
                  </p>
                  <div className="pt-6 border-t border-border">
                    <span className="text-xs font-bold uppercase tracking-wider text-foreground block mb-3">Best Used For:</span>
                    <ul className="space-y-2">
                      {base.bestFor.map((item, i) => (
                        <li key={i} className="flex items-center text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Coatings */}
      <section className="py-24 bg-zinc-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <img loading="lazy" src="/images/8bf14819-4cff-45df-b803-78467aed1e10.webp"
          {...imgAttrs("/images/8bf14819-4cff-45df-b803-78467aed1e10.webp", SIZES.card)} alt="Texture" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-16">
            <h2 className="text-4xl font-serif mb-6 text-white">Specialty Coatings</h2>
            <p className="text-lg text-zinc-400 max-w-2xl">
              When standard latex or oil won't cut it, we turn to high-performance specialty coatings designed to tackle specific, demanding environments.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialtyCoatings.map((coating, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-8 hover:bg-zinc-800 transition-colors"
              >
                <h3 className="text-2xl font-serif text-primary mb-4">{coating.title}</h3>
                <p className="text-zinc-300 mb-6 leading-relaxed text-sm">
                  {coating.description}
                </p>
                <div className="mt-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 block mb-2">Common Applications:</span>
                  <p className="text-sm text-zinc-400">{coating.applications}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Power of Primer */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex flex-col md:flex-row items-center gap-12 bg-card border border-border p-8 md:p-12 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

            <div className="md:w-2/5 shrink-0">
              <img loading="lazy"
                src="/images/3c76d391-66a9-420f-8e62-86c5df339991.webp"
          {...imgAttrs("/images/3c76d391-66a9-420f-8e62-86c5df339991.webp", SIZES.card)}
                alt="Applying primer"
                className="w-full aspect-square object-cover shadow-xl border-4 border-white dark:border-zinc-800"
              />
            </div>

            <div className="md:w-3/5 relative z-10">
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-3 block">The Foundation</span>
              <h2 className="text-4xl font-serif mb-6">The Power of Primer</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Primer isn't just "cheap paint"—it is a specialized coating designed to solve problems. It acts as the critical bridge between your bare substrate and your premium topcoat.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mr-4 mt-1">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Sealers</strong>
                    <span className="text-muted-foreground text-sm">Evens out porosity on new drywall so the finish coat doesn't flash or look uneven.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mr-4 mt-1">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Stain Blockers</strong>
                    <span className="text-muted-foreground text-sm">Locks in water stains, smoke damage, and wood tannins so they don't bleed through the new paint.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mr-4 mt-1">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Bonding Primers</strong>
                    <span className="text-muted-foreground text-sm">Sticks to glossy, tough-to-paint surfaces (like old oil paint, glass, or laminate) to ensure the topcoat holds fast.</span>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <CategorizedFAQ categories={faqs} />
        </div>
      </section>
    </div>
  );
};

export default PaintTypes;
