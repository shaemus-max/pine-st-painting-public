import { motion } from "framer-motion";
import { CategorizedFAQ } from "@/components/CategorizedFAQ";
import { SEO } from "@/seo/SEO";
import { categorizedFaqSchema } from "@/seo/schema";

const PaintFinish = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const sheens = [
    { name: "GLOSS", shine: "high", description: "Highlights Texture", style: "bg-primary bg-gradient-to-tr from-[#c9a84c] via-[#f0d78c] to-[#ffffff] shadow-[inset_0_10px_20px_rgba(255,255,255,0.8),0_10px_20px_rgba(0,0,0,0.3)] text-zinc-900" },
    { name: "SEMI-GLOSS", shine: "medium-high", description: "", style: "bg-primary bg-gradient-to-tr from-[#a68630] via-[#c9a84c] to-[#f0d78c] shadow-[inset_0_5px_15px_rgba(255,255,255,0.5),0_10px_20px_rgba(0,0,0,0.3)] text-zinc-900" },
    { name: "EG-SHEL/\nSATIN", shine: "medium", description: "", style: "bg-primary bg-gradient-to-tr from-[#8f7122] via-[#a68630] to-[#c9a84c] shadow-[inset_0_2px_10px_rgba(255,255,255,0.3),0_10px_20px_rgba(0,0,0,0.3)] text-white" },
    { name: "MATTE", shine: "low", description: "", style: "bg-[#8f7122] bg-gradient-to-tr from-[#755b16] to-[#8f7122] shadow-[0_10px_20px_rgba(0,0,0,0.3)] text-white" },
    { name: "FLAT", shine: "none", description: "Hides Wall Imperfections", style: "bg-[#755b16] shadow-[0_10px_20px_rgba(0,0,0,0.3)] text-white" }
  ];

  const paintTypes = [
    {
      title: "Gloss",
      description: "The shiniest option, high-gloss paint is perfect for surfaces that need a striking appearance and durability, such as cabinets and doors. Use a gloss sheen to highlight room elements like:",
      list: ["Wood trim", "Cabinets", "Doors", "Furniture"],
      image: "https://vibe.filesafe.space/1782173157380806648/assets/083307de-ab9e-4d13-8025-0bd7b644fe5d.png",
      splotStyle: "bg-gradient-to-br from-[#ffffff] via-[#d4b455] to-[#8f7122] shadow-[inset_10px_10px_20px_rgba(255,255,255,0.9),inset_-10px_-10px_20px_rgba(0,0,0,0.3),0_15px_30px_rgba(0,0,0,0.4)] text-zinc-900 border-none",
      blobShape: "40% 60% 70% 30% / 40% 50% 60% 50%"
    },
    {
      title: "Semi-Gloss",
      description: "Great for trim and moldings, semi-gloss paint is easy to clean and adds a subtle shine. Use a semi-gloss finish in:",
      list: ["Kitchens", "Bathrooms", "Utility area", "Closet doors", "Trim"],
      image: "https://vibe.filesafe.space/1782173157380806648/assets/5b1d4a9d-ad06-4b74-8909-4ecad3546e6a.png",
      splotStyle: "bg-gradient-to-br from-[#f0d78c] via-[#c9a84c] to-[#755b16] shadow-[inset_5px_5px_15px_rgba(255,255,255,0.7),inset_-5px_-5px_15px_rgba(0,0,0,0.4),0_15px_25px_rgba(0,0,0,0.3)] text-zinc-900 border-none",
      blobShape: "50% 50% 30% 70% / 60% 40% 60% 40%"
    },
    {
      title: "Satin / Eg-Shel",
      description: "Satin offers a smoother finish and is ideal for high-traffic rooms, balancing durability and elegance. These finishes are easily washable and work well in areas that are prone to nicks and scuffs such as:",
      list: ["Hallways", "Woodwork", "Children's bedrooms", "Family rooms", "Exterior surfaces"],
      image: "https://vibe.filesafe.space/1782173157380806648/assets/b9031157-c76f-4123-88cd-e1d256826ee0.png",
      splotStyle: "bg-gradient-to-br from-[#c9a84c] via-[#a68630] to-[#594411] shadow-[inset_2px_2px_10px_rgba(255,255,255,0.4),inset_-5px_-5px_15px_rgba(0,0,0,0.5),0_10px_20px_rgba(0,0,0,0.3)] text-white border-none",
      splotText: "SATIN /\nEG-SHEL",
      blobShape: "60% 40% 50% 50% / 40% 60% 40% 60%"
    },
    {
      title: "Matte",
      description: "This flat finish is great for hiding surface imperfections, while its angular shine helps make walls smooth and washable. Use this sheen for:",
      list: ["Living rooms", "Dining rooms", "Exterior siding"],
      image: "https://vibe.filesafe.space/1782173157380806648/assets/248b6d07-b6df-4466-8865-ee4a0a522aba.png",
      splotStyle: "bg-gradient-to-br from-[#a68630] to-[#755b16] shadow-[inset_-5px_-5px_20px_rgba(0,0,0,0.6),0_10px_20px_rgba(0,0,0,0.3)] text-white border-none",
      blobShape: "45% 55% 60% 40% / 55% 45% 50% 50%"
    },
    {
      title: "Flat",
      description: "Flat paint is similar to matte in that it offers a completely non-reflective surface. While it provides excellent coverage and a rich color, flat paint can be more challenging to maintain, as it is prone to scuffs and stains. Use it in areas like:",
      list: ["Adult bedrooms", "Formal Living Rooms", "Ceilings", "Uneven or textured walls"],
      image: "https://vibe.filesafe.space/1782173157380806648/assets/5e8b535f-fea2-479a-8e38-f0157ebee521.png",
      splotStyle: "bg-[#755b16] shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.7),0_8px_15px_rgba(0,0,0,0.3)] text-white border-none",
      blobShape: "50% 50% 50% 50% / 50% 50% 50% 50%"
    }
  ];

  const sheenChart = [
    { room: "LIVING/GREAT ROOM", flat: true, matte: true, velvet: true, egshel: true, lowlustre: true, pearl: false, semigloss: false, mediumlustre: false, gloss: false, highgloss: false },
    { room: "DINING ROOM", flat: true, matte: true, velvet: true, egshel: true, lowlustre: true, pearl: false, semigloss: false, mediumlustre: false, gloss: false, highgloss: false },
    { room: "OFFICE", flat: true, matte: true, velvet: true, egshel: true, lowlustre: true, pearl: false, semigloss: false, mediumlustre: false, gloss: false, highgloss: false },
    { room: "BEDROOM", flat: true, matte: true, velvet: true, egshel: true, lowlustre: true, pearl: false, semigloss: false, mediumlustre: false, gloss: false, highgloss: false },
    { room: "KIDS' ROOM", flat: false, matte: true, velvet: true, egshel: true, lowlustre: true, pearl: false, semigloss: false, mediumlustre: false, gloss: false, highgloss: false },
    { room: "KITCHEN & BATH (WALLS)", flat: false, matte: true, velvet: false, egshel: true, lowlustre: true, pearl: true, semigloss: true, mediumlustre: false, gloss: false, highgloss: false },
    { room: "HALLWAYS", flat: true, matte: true, velvet: true, egshel: true, lowlustre: true, pearl: false, semigloss: false, mediumlustre: false, gloss: false, highgloss: false },
    { room: "CEILING", flat: true, matte: false, velvet: false, egshel: false, lowlustre: false, pearl: false, semigloss: false, mediumlustre: false, gloss: false, highgloss: false },
    { room: "TRIM & MILLWORK", flat: false, matte: false, velvet: false, egshel: true, lowlustre: false, pearl: false, semigloss: true, mediumlustre: true, gloss: true, highgloss: true },
    { room: "CABINETS", flat: false, matte: false, velvet: false, egshel: true, lowlustre: false, pearl: false, semigloss: true, mediumlustre: true, gloss: true, highgloss: true },
    { room: "DOORS & WINDOWS", flat: false, matte: false, velvet: false, egshel: true, lowlustre: false, pearl: false, semigloss: true, mediumlustre: true, gloss: true, highgloss: true },
    { room: "EXTERIORS", flat: true, matte: false, velvet: false, egshel: true, lowlustre: true, pearl: false, semigloss: true, mediumlustre: false, gloss: true, highgloss: false }
  ];

  const columns = ["FLAT", "MATTE", "VELVET", "EG-SHEL/SATIN", "LOW LUSTRE", "PEARL", "SEMI-GLOSS", "MEDIUM LUSTRE", "GLOSS", "HIGH GLOSS"];

  const faqs = [
    {
      category: "Paint Sheen FAQs",
      questions: [
        {
          q: "Does Paint Sheen Dull Over Time?",
          a: "Yes, over time, paint sheen can dull due to wear and tear, cleaning, and exposure to elements. Regular maintenance can help retain the original sheen."
        },
        {
          q: "Can You Change the Sheen of Paint?",
          a: "You can modify the sheen of paint by adding gloss agents or using a different finish over the existing one."
        },
        {
          q: "How to Fix Uneven Paint Sheen",
          a: "If you notice uneven sheen, repainting the affected area with the same finish can help achieve consistency."
        },
        {
          q: "How Does Sheen Affect Paint Color?",
          a: "The sheen of paint can slightly alter the perception of color, making it appear lighter or darker depending on the light."
        }
      ]
    }
  ];

  return (
    <div className="w-full bg-background">
      <SEO
        title="How to Choose a Paint Finish | Sheen Guide | Pine St. Painting"
        description="A complete guide to paint sheen — matte, eggshell, satin, semi-gloss and high gloss — and which finish suits each room in your home."
        image="https://vibe.filesafe.space/1782173157380806648/assets/fd1698de-a131-4b7a-89b6-8f6eebbd60bf.png"
        type="article"
        jsonLd={categorizedFaqSchema(faqs, "/insights/paint-finish")}
      />
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 mix-blend-multiply z-10" />
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/fd1698de-a131-4b7a-89b6-8f6eebbd60bf.png"
            alt="Beautifully painted interior"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-20 px-4 text-center mt-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl mx-auto">
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Expert Advice</span>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
              How to Choose a Paint Finish
            </h1>
            <p className="text-xl text-white/90 font-light drop-shadow-md">
              Choosing the right paint sheen is important for achieving the look and functionality you want in your space. This guide will help you understand paint finishes, their differences, and how to select the right one for your home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is Paint Sheen */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-16 text-center">
            <h2 className="text-4xl font-serif mb-6">What is Paint Sheen?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Sheen</strong> refers to the level of gloss or shine in a paint finish. It impacts not just the appearance but also the performance of the paint. Different <strong className="text-foreground">paint gloss levels</strong> can enhance or detract from a room's ambiance.
            </p>
          </motion.div>

          {/* The Sheen Spectrum */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-24">
            <h3 className="text-3xl font-serif mb-12 text-center">The Sheen Spectrum</h3>
            <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden mix-blend-multiply dark:mix-blend-normal dark:bg-white/5 p-4">
              <img loading="lazy"
                src="https://vibe.filesafe.space/1782173157380806648/attachments/dee57509-e743-4423-8044-dff48c283ce8.jpg"
                alt="The Sheen Spectrum"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Types of Paint Sheens */}
          <div className="space-y-24">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif mb-4">Types of Paint Sheens</h2>
              <p className="text-lg text-muted-foreground">Here's a quick overview of popular paint sheens:</p>
            </div>

            {paintTypes.map((type, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="grid md:grid-cols-2 gap-12 items-center">
                <div className={"order-2 " + (i % 2 === 0 ? 'md:order-1' : 'md:order-2')}>
                  <div className="flex items-center gap-6 mb-6">
                    <div
                      className={"w-24 h-24 flex flex-col items-center justify-center text-xs font-medium tracking-wider text-center shrink-0 " + type.splotStyle}
                      style={{ borderRadius: type.blobShape }}
                    >
                      {(type.splotText || type.title.toUpperCase()).split('\n').map((line, idx) => (
                        <span key={idx}>{line}</span>
                      ))}
                    </div>
                    <h3 className="text-3xl font-serif">{type.title}</h3>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{type.description}</p>
                  <ul className="space-y-2 mb-8">
                    {type.list.map((item, j) => (
                      <li key={j} className="flex items-center text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={"order-1 " + (i % 2 === 0 ? 'md:order-2' : 'md:order-1')}>
                  <img loading="lazy" src={type.image} alt={type.title} className="w-full aspect-[4/3] object-cover shadow-2xl" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Sheens */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="text-4xl font-serif mb-12 text-center">Additional Sheens</h2>

            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-serif mb-4">High Gloss</h3>
                <p className="text-muted-foreground mb-4">High gloss paint is the most reflective option, offering a shiny, lustrous finish. This durable sheen can create a high glare, making it perfect for surfaces that need to stand out. Use high gloss for:</p>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Trim</li>
                  <li>Doors</li>
                  <li>Windows</li>
                  <li>Cabinets</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-serif mb-4">Medium Lustre</h3>
                <p className="text-muted-foreground mb-4">Medium lustre paint provides a higher-gloss finish, making it an excellent choice for areas that require durability and elegance. This sheen works well for:</p>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Doors</li>
                  <li>Trim</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-serif mb-4">Pearl</h3>
                <p className="text-muted-foreground mb-4">Pearl finish offers a subtle shimmer that falls between eggshell and semi-gloss, adding a lustrous touch to any room. This sheen is ideal for:</p>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Kitchen</li>
                  <li>Bathroom</li>
                  <li>Hallways</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-serif mb-4">Low-Lustre</h3>
                <p className="text-muted-foreground mb-4">Low-lustre paint features a smooth, subtle sheen that is both durable and easy to clean. It's perfect for high-traffic areas like:</p>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Office</li>
                  <li>Kitchen</li>
                  <li>Bathroom</li>
                  <li>Hallways</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-serif mb-4">Velvet</h3>
                <p className="text-muted-foreground mb-4">Velvet paint is a flat finish with a hint of sheen, providing a smooth surface that adds sophistication to your rooms. This finish works best in:</p>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Entryways</li>
                  <li>Hallways</li>
                  <li>Ceilings</li>
                  <li>Bedrooms</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How to Choose & Which to use */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-16">
            <h2 className="text-4xl font-serif mb-6">How to Choose a Paint Sheen</h2>
            <p className="text-lg text-muted-foreground mb-6">When considering how to choose paint sheen, think about the following factors:</p>
            <ol className="space-y-4 text-muted-foreground list-decimal list-inside">
              <li><strong className="text-foreground">Room Functionality:</strong> Different rooms serve different purposes. For example, what paint sheen for bathroom areas? A satin or semi-gloss sheen is ideal, as it can withstand moisture.</li>
              <li><strong className="text-foreground">Imperfections:</strong> If you're looking to cover or hide imperfections, flat or eggshell finishes are best.</li>
              <li><strong className="text-foreground">Durability:</strong> Areas with high traffic or exposure to moisture require more durable finishes, such as semi-gloss or satin.</li>
            </ol>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="text-4xl font-serif mb-6">What Paint Finish Should I Use for Every Room?</h2>
            <ul className="space-y-4 text-muted-foreground list-disc list-inside">
              <li><strong className="text-foreground">Bedroom Paint Finish:</strong> A soft, calming feel can be achieved with eggshell or satin.</li>
              <li><strong className="text-foreground">Living Room:</strong> Satin or eggshell works well to balance elegance and practicality.</li>
              <li><strong className="text-foreground">Kitchen:</strong> Choose semi-gloss for easy cleaning.</li>
              <li><strong className="text-foreground">Trim and Cabinets:</strong> High-gloss for a striking finish.</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Find the Best Sheens for Each Room Chart */}
      <section className="py-24 bg-card border-y border-border overflow-x-auto">
        <div className="container mx-auto px-4 min-w-[1000px]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="text-4xl font-serif mb-12 text-center">Find the Best Sheens for Each Room</h2>

            <div className="bg-background border border-border">
              <table className="w-full text-sm text-center">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-4 text-left font-serif text-lg bg-card"></th>
                    {columns.map(col => (
                      <th key={col} className="p-4 font-medium text-xs tracking-wider uppercase border-l border-border">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sheenChart.map((row, i) => (
                    <tr key={i} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="p-4 text-left font-medium text-xs tracking-wider uppercase border-r border-border">{row.room}</td>
                      <td className="p-4 border-r border-border">{row.flat ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.matte ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.velvet ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.egshel ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.lowlustre ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.pearl ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.semigloss ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.mediumlustre ? "●" : "○"}</td>
                      <td className="p-4 border-r border-border">{row.gloss ? "●" : "○"}</td>
                      <td className="p-4">{row.highgloss ? "●" : "○"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-8 text-muted-foreground text-center max-w-3xl mx-auto">
              Choosing the right interior wall paint finish is essential for both aesthetics and durability. Whether you are painting a bedroom, kitchen, or bathroom, understanding the differences in paint finishes will help you achieve the perfect look.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <CategorizedFAQ categories={faqs} />
        </div>
      </section>
    </div>
  );
};

export default PaintFinish;
