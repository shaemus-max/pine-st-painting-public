import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { X, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const galleryImages = [
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/2cb4fc9b-fbae-432d-88bb-28806ab8201c.jpg",
    title: "Modern Living Room",
    category: "Interior"
  },
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/59dd703c-99be-4712-b9dd-da5b3407a34c.jpg",
    title: "Kitchen Transformation",
    category: "Cabinets"
  },
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/29390593-255b-48f2-8340-941994c96d68.jpg",
    title: "Porch Restoration",
    category: "Decks"
  },
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/9f73274d-ed70-46bc-a5b6-831aa730fa56.jpg",
    title: "Bathroom Refresh",
    category: "Interior"
  },
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/7f0a1d25-5b8c-48d4-9f69-0ba1e4546f17.jpg",
    title: "Deck Staining",
    category: "Decks"
  },
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/63a434db-b2ac-40c5-b723-d90a01c7c0d0.jpg",
    title: "Wall Restoration",
    category: "Interior"
  },
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/39b11a71-0116-4a05-b8e7-4096279bb546.jpg",
    title: "Drywall Repair",
    category: "Interior"
  },
  {
    src: "https://vibe.filesafe.space/1782173157380806648/attachments/420c5eb4-cb9f-4f2f-aaee-8a4d8f6be248.jpg",
    title: "Bathroom Restoration",
    category: "Interior"
  }
];

const projects = [
  {
    id: "oaks-island",
    title: "OAKS ISLAND - COTTAGE RESTORATION",
    category: "Cottage Restoration",
    scope: "Interior, Exterior, Custom Millwork",
    description: "Some projects don't just transform a home.\nThey help bring a vision to life.\nThis project on Oaks Island, Georgian Bay, gave me the opportunity to be part of a remarkable cottage restoration, where every detail mattered—from exposed framing and raw wood to the finished spaces you see here.\n\nThroughout the project we:\n• Sealed and spray-finished knotty pine ceilings and exposed beams.\n• Finished premium custom interior millwork throughout the cottage.\n• Restored weathered cedar and exterior woodwork.\n• Custom colour matched the existing charred timber cladding so the new cedar soffits and screened porch blended seamlessly with the original architecture.\n• Completed extensive masking and surface preparation before every stage of spraying to ensure crisp, clean finishes throughout.\n\nThe finished photos are always the easiest to appreciate.\nWhat they don't show are the countless hours of preparation, coordination, and attention to detail that make a project like this possible.\nBeing part of a project like this was an experience I'll always be grateful for, and watching it evolve from exposed framing to finished craftsmanship made every hour worthwhile.\n\n📍 Oaks Island, Georgian Bay\nProudly serving Southern Georgian Bay, Simcoe County & Muskoka.",
    thumbnail: "https://vibe.filesafe.space/1782173157380806648/attachments/443a4502-1e2d-47c5-bca4-6433a99cede5.jpg",
    media: [
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/443a4502-1e2d-47c5-bca4-6433a99cede5.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/3a7cbbab-0303-4885-9ed6-b12397dece4c.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/36490e77-abc9-4d1c-91ad-5d96d7cda394.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/c33eaa72-9711-457b-a1c4-7f9fe386fb6b.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/f65bafb7-bb69-459c-a946-c245ad61cb60.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/e743aad2-c020-4847-9a91-01155f781cbc.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/d0a25c62-9cda-491c-97cd-1a1ab807a1c3.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/fa7df31a-f5fb-40be-a68d-80ef03afbdc0.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/0672b007-3df9-4db8-bfd2-28b513e80fd8.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/7679fec8-bc96-443f-9b1a-59f250d57f48.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/dee9b14d-5507-4bb9-960f-0300cd5a9e95.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/85396fb2-384a-464e-b775-e665f030e94b.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/f58fdebb-5625-4c98-800d-8f7f9705585c.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/5b740f65-04c3-470f-9714-89d3c9d6493d.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/86363e41-b1a3-49a1-bc76-d719e90fada3.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/910a7a6e-d538-446e-9697-57e128fc022e.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/4e89ba96-e33c-4bcc-96ba-63326b4639ed.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/5a9611a9-8ac3-4da7-91c4-bc6995512672.jpg" },
    ]
  },
  {
    id: "residential-deck-restoration",
    title: "RESIDENTIAL DECK RESTORATION",
    category: "Deck Restoration",
    scope: "Preparation, Sanding, Staining",
    description: "Seven years of Ontario weather, countless summer barbecues, and years of everyday use had left this pressure-treated deck looking tired and dry.\nInstead of covering the wood up, the goal was to restore it properly and protect it for years to come.\n\nEvery deck begins with preparation.\nThis project was cleaned using Activox, a hydrogen peroxide wood cleaner that removes dirt, mildew and weathering without the harsh effects of chlorine bleach or aggressive caustic cleaners. After a thorough pressure wash, every surface was sanded to remove raised wood fibres and create the ideal surface for stain penetration.\n\nPreparation determines the finish.\nFor protection, we chose Cutek Extreme in Espresso.\nUnlike film-forming coatings that sit on top of the wood and eventually peel, Cutek penetrates deep into the timber, allowing it to breathe while helping repel water and protect against UV damage. That means easier maintenance in the future, longer service life, and a finish that continues to highlight the natural character of the wood instead of hiding it.\n\nWhen quality preparation is paired with premium products, the results speak for themselves.\nThis family now has an outdoor space that's ready for many more summers while giving the wood the protection it deserves against the Canadian climate.\n\nProudly serving Southern Georgian Bay, Simcoe County, and Muskoka.\n#DeckRestoration #DeckStaining #Cutek #PressureTreated",
    thumbnail: "https://vibe.filesafe.space/1782173157380806648/attachments/ce1c52e9-48c2-4f24-ab7c-3b0fb630effe.jpg",
    media: [
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/ce1c52e9-48c2-4f24-ab7c-3b0fb630effe.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/c69bf640-adef-4974-9922-77fa83c07f75.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/f89f052c-29cd-4568-8c8b-3bc5bd16c87b.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/7db18b85-3dd9-4565-ac03-319cf1e87cb7.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/6ef96a1b-0e20-4ebf-82d5-ad3268aed4a4.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/e7e27df1-2aee-4910-8e6b-68b5cd96a2b0.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/e9cc3552-1600-4b90-9704-6258799c972b.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/5998c238-24dc-43ad-8ba2-3dd67e7d0e05.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/32fd96bc-0416-41ca-a9fc-79c86ff4b4fd.jpg" },
    ]
  },
  {
    id: "hot-tub-gazebo",
    title: "HOT TUB GAZEBO RESTORATION",
    category: "Exterior Restoration",
    scope: "Preparation, Sanding, Solid Stain",
    description: "Exterior season is officially in full swing.\nThis hot tub gazebo had failing coating across the roof and surrounding woodwork, so this was not just a quick colour refresh.\nAll loose and failed coating was removed, problem areas were sanded back to bare or sound wood, and the structure was cleaned, prepped, and recoated with Cabot solid stain matched closely to the existing brown tone.\nThe goal was to bring the colour back while handling the coating failure properly, so the gazebo looks sharper, cleaner, and ready for the season around the pool.\nIf your deck, gazebo, fence, siding, or exterior wood is peeling, fading, or starting to look tired, now is the time to get it looked after.\n\nPine St. Painting\nPremium interior and exterior painting\nServing Southern Georgian Bay, Simcoe County, and Muskoka",
    thumbnail: "https://vibe.filesafe.space/1782173157380806648/attachments/53ad7f68-ef11-4dcc-b22c-c5f7a6f1595c.jpg",
    media: [
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/53ad7f68-ef11-4dcc-b22c-c5f7a6f1595c.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/0fd2b6b9-fac1-4ccb-a131-a7beddaadff9.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/3bd656f0-8ef4-4cd0-97be-6eef6eb1c6f6.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/6e443725-59ee-48b8-8224-dccde0155cf3.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/de5e17ec-15a3-4044-86ef-3a460fd39dd5.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/8b144097-9540-48e0-b8e9-9dd3beb21f1f.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/a5be7c45-0cc1-4fb9-ba74-763c294b3633.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/a25d5a36-cfa7-4191-9ccd-fb151e42f276.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/6af05759-8237-4d60-bf7f-4998b4f64f3d.jpg" },
    ]
  },
  {
    id: "residential-refresh",
    title: "THE RESIDENTIAL REFRESH!",
    category: "Interior Refresh",
    scope: "Popcorn Ceiling Removal, Drywall Repair, Interior Repaint",
    description: "Not every repaint needs a brand new colour.\nSometimes the biggest transformation comes from making the home feel fresh again.\nFor this project, most of the existing wall colour was matched, with one smaller room changed to a new colour. The main focus was removing the popcorn ceilings, repairing the walls, properly priming, repainting the trim and doors, and bringing the whole space back to a cleaner, brighter finish.\n\nThe difference is in the prep.\nPopcorn ceilings removed.\nDrywall repairs completed.\nWalls properly primed.\nCeilings repainted.\nTrim and doors refreshed.\nExisting colours brought back to life.\n\nThe home still feels familiar, just cleaner, brighter, and more finished.\nPaint system included Sherwin Williams PVA primer, ProMar ceiling paint, Emerald on the walls, and Emerald Urethane Trim Enamel on the trim and doors.\n\nPine St Painting\nInterior repainting, popcorn ceiling removal, drywall repair, and detailed finish work\nServing Southern Georgian Bay, Simcoe County, and Muskoka",
    thumbnail: "https://vibe.filesafe.space/1782173157380806648/attachments/978695aa-1168-46e4-ae27-085bbd891111.jpg",
    media: [
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/978695aa-1168-46e4-ae27-085bbd891111.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/4cf4f07b-d7c8-4804-9d14-b43638ce207c.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/c7979a5a-d8fe-45a8-a300-ad90ed8500e4.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/4d855e20-2e80-4bc4-9577-10e89f5a79be.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/7c8f0196-6750-4998-97c8-329fe31bd74f.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/c5f1be2a-7052-4714-872a-0ea8a2da4369.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/4f86f59b-22a7-448c-8e31-3e0561a1cfce.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/770c0fe6-d408-4e48-85b9-1411ca32725f.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/ec43457d-6ec8-4130-ad24-ddba2561514a.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/8d720ffe-1180-4f2a-b377-8915770db7e5.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/bb82a4c7-c58a-4af6-943a-528d57a74fdc.jpg" },
    ]
  },
  {
    id: "basement-transformation",
    title: "ACCESSIBLE BEIGE - BASEMENT TRANSFORMATION",
    category: "Interior Repaint",
    scope: "Drywall Repair, Sanding, Interior Repaint",
    description: "This full basement repaint was about a lot more than just changing colour.\nA big part of this project was correcting and refining wall surfaces before paint ever started. Multiple areas needed patching, crack correction, sanding, and cleanup to get everything looking clean, cohesive, and ready for finish coats.\n\nFor the colour palette, we used Sherwin Williams Accessible Beige in the main area and Evergreen Fog in the bedroom. Accessible Beige kept the larger spaces warm, grounded, and inviting, while Evergreen Fog added a softer, more elevated contrast in the bedroom without feeling too dark or heavy.\n\nThis is the part of painting that matters most. Clean prep, proper repairs, dust controlled sanding, and a colour direction that actually works with the space.\nThe end result is a basement that feels brighter, more intentional, and properly finished.\n\nPine ST Painting\nServing Southern Georgian Bay, Simcoe County, and Muskoka",
    thumbnail: "https://vibe.filesafe.space/1782173157380806648/attachments/199e2bf6-1ebc-4bf9-a23b-943b54b469be.jpg",
    media: [
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/199e2bf6-1ebc-4bf9-a23b-943b54b469be.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/d698b693-35da-4674-84ee-4a0f87655b55.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/e079ca56-3ec2-44ca-b512-019bf88b7749.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/1be970f1-12f3-44ca-b0d9-50011f6e2756.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/cc8b3779-283c-4a8b-b470-53dc6cd5cf96.jpg" },
      { type: "image", url: "https://vibe.filesafe.space/1782173157380806648/attachments/f2ba0a08-bb2e-4035-9e2a-b8254adf6906.jpg" },
    ]
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  useEffect(() => {
    document.title = "Project Gallery | Pine St. Painting";
  }, []);

  return (
    <div className="pt-32 min-h-screen bg-background">
      <section className="py-20">
        <div className="container mx-auto px-4">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden mb-20 pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/30 mix-blend-multiply z-10" />
          <motion.div 
            className="absolute inset-0 w-full h-[120%] -top-[10%]"
            initial={{ y: "0%" }}
            animate={{ y: "10%" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <img 
              src="https://vibe.filesafe.space/1782173157380806648/assets/953518d7-72c9-4c43-b9fd-db37ec501633.png" 
              alt="Beautifully painted country kitchen" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
        
        <div className="container relative z-20 px-4 sm:px-6 lg:px-8 mx-auto text-center mt-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto bg-black/40 backdrop-blur-md border border-white/10 p-8 md:p-16 shadow-2xl"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6 leading-tight text-white drop-shadow-lg"
            >
              Masterful Transformations & <span className="text-[#c9a84c] italic">Fine Finish Painting</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md"
            >
              Wondering what makes a truly premium paint job last? It starts with uncompromising preparation and ends with flawless execution. Explore our curated portfolio of luxury interior repaints, exterior wood restorations, and fine finish cabinetry across Southern Georgian Bay, Simcoe County, and Muskoka. See firsthand how meticulous craftsmanship, dust-controlled processes, and premium coatings can beautifully transform and protect your home.
            </motion.p>
          </motion.div>
        </div>
      </section>

          {/* Projects Transformations */}
          <div className="mb-32">
            <h2 className="text-4xl md:text-5xl font-serif mb-12 text-center">Projects Transformations</h2>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[autoplayPlugin.current]}
              className="w-full relative"
            >
              <CarouselContent className="-ml-4 md:-ml-6">
                {projects.map((project, index) => (
                  <CarouselItem key={project.id} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/2">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="group relative overflow-hidden rounded-none cursor-pointer aspect-[4/3] md:aspect-[16/10]"
                      onClick={() => setSelectedProject(project)}
                    >
                      <img 
                        src={project.thumbnail} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                      
                      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                        <span className="text-primary text-sm tracking-widest uppercase mb-3 font-medium translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                          {project.category}
                        </span>
                        <h3 className="text-white text-3xl md:text-4xl font-serif mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          {project.title}
                        </h3>
                        
                        <div className="flex items-center gap-2 text-primary font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200">
                          <span>Explore Project</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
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

          {/* SEO Buffer Heading */}
          <div className="py-24 text-center max-w-4xl mx-auto px-4 border-t border-border/50">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight mb-6"
            >
              Elevating Spaces with Masterful Craftsmanship & Premium Finishes
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground font-light"
            >
              From historic restorations to modern luxury homes, our portfolio showcases the meticulous attention to detail and uncompromising quality that defines Pine St. Painting. Explore our curated gallery of residential and commercial painting projects.
            </motion.p>
          </div>

          {/* Grid Presentation */}
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Project Images</h2>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Individual Highlights</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto pb-32 px-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="group relative w-full aspect-square rounded-none overflow-hidden cursor-pointer border border-border/50"
                onClick={() => setSelectedImage(image)}
              >
                <img 
                  src={image.src} 
                  alt={image.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-primary text-xs tracking-widest uppercase mb-2 font-medium translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{image.category}</span>
                  <h3 className="text-white text-2xl font-serif translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox for Slide-Deck */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors z-[110]"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-7xl max-h-[90vh] flex flex-col rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                className="w-full h-full object-contain max-h-[80vh]" 
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 md:p-12">
                <span className="text-primary text-sm tracking-widest uppercase mb-2 block font-medium">{selectedImage.category}</span>
                <h3 className="text-white text-3xl md:text-5xl font-serif">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-background flex flex-col md:flex-row overflow-y-auto md:overflow-hidden"
          >
            <button 
              className="fixed top-4 right-4 md:top-8 md:right-8 text-white hover:text-black bg-black/50 hover:bg-white backdrop-blur-md rounded-full p-3 transition-all z-[110] shadow-lg border border-white/20"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Column (Sticky Editorial Sidebar) */}
            <div className="w-full md:w-[40%] lg:w-[35%] h-auto md:h-full bg-card border-b md:border-b-0 md:border-r border-border p-8 md:p-16 flex flex-col md:overflow-y-auto z-10 relative">
              
              <div className="mt-8 md:mt-4 flex-grow">
                <span className="text-primary text-sm tracking-widest uppercase mb-4 block font-medium">
                  {selectedProject.category}
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 leading-tight">
                  {selectedProject.title}
                </h2>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2 border-b border-border pb-2">Scope of Work</h4>
                    <p className="text-lg">{selectedProject.scope}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2 border-b border-border pb-2">The Project</h4>
                    <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {selectedProject.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Scrollable Media Grid) */}
            <div className="w-full md:w-[60%] lg:w-[65%] h-auto md:h-full md:overflow-y-auto bg-black relative">
              <div className="flex flex-col">
                {selectedProject.media.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="w-full"
                  >
                    <img 
                      src={item.url} 
                      alt={`${selectedProject.title} - Image ${i + 1}`} 
                      className="w-full h-auto object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
