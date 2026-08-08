import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export interface ServiceArea {
  id: string;
  name: string;
  region: string;
  heroImage: string;
  contentImage?: string;
  metaDescription: string;
  overview: string;
  localContent: string;
  keywords: string[];
  faqs: { question: string; answer: string }[];
  processDescription?: string;
  /** description is ReactNode so city process copy can link to service pages. */
  processSteps?: { title: string; description: ReactNode; image: string }[];
  climateArchitecturalDynamics?: {
    title: string;
    description: string;
    tag: string;
  }[];
  regionalPalettes?: {
    name: string;
    colors: { name: string; hex: string }[];
    description: string;
  }[];
  neighborhoods?: string[];
  localServiceHighlights?: {
    title: string;
    description: string;
    link: string;
    badge: string;
  }[];
}

export const serviceAreas: Record<string, ServiceArea> = {
  "collingwood": {
    id: "collingwood",
    name: "Collingwood",
    region: "Southern Georgian Bay",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/4f2c62f6-8697-4c92-8730-187733209cf4.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/077facfe-5eff-4c32-99bc-e6039750d49a.png",
    metaDescription: "Premium residential and commercial painting services in Collingwood, Ontario. Specializing in luxury interiors, exteriors, and historic home restorations.",
    overview: "Elevating Collingwood homes with ultra-premium painting services. From historic downtown century homes to modern waterfront properties, our meticulous craftsmanship ensures a flawless finish that withstands the Georgian Bay climate.",
    localContent: "Collingwood's unique mix of historic architecture, ski chalets, and waterfront estates requires specialized painting knowledge. We understand the local climate challenges—from harsh winter winds off Georgian Bay to intense summer sun. Our team uses premium, weather-resistant coatings for exteriors and low-VOC, durable finishes for interiors, ensuring your Collingwood property looks immaculate year-round.",
    keywords: ["Collingwood painters", "luxury painting Collingwood", "historic home restoration", "interior painters Collingwood", "exterior painting Georgian Bay", "cabinet refinishing Collingwood", "deck staining Collingwood"],
    processDescription: "Our bespoke painting process for Collingwood properties is designed to respect historic architecture while providing modern durability.",
    processSteps: [
      {
        title: "Setup",
        description: "Furniture and décor are covered and floors are protected before the first tin is opened. Exterior walls are washed down and left to dry properly, which the damp air off the bay can slow.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Cracks are filled and surfaces are scuff-sanded ready for paint. Older plaster in Collingwood's downtown heritage homes is repaired to match rather than skimmed flat.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Repaired areas are primed, then the topcoat is applied in even passes. Sheen is chosen for how the room is used rather than picked off a chart.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Tools and materials are packed away each evening so the house stays liveable. Masking comes off cleanly once the paint has set.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We check the work ourselves and then walk it through with you. Trim, doors and mouldings can be taken further with <Link to="/services/fine-finish" className="text-primary hover:underline">fine finish work</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Georgian Bay Microclimate Protection",
        description: "Collingwood experiences intense lakefront dampness, high wind gusts off Nottawasaga Bay, and rapid freeze-thaw cycles. Exterior paints require high elasticity to prevent cracking.",
        tag: "Exterior Durability"
      },
      {
        title: "Century Home Plaster & Moulding Restoration",
        description: "Historic homes in Downtown Collingwood feature original lath-and-plaster and intricate casing requiring specialized skim coating and non-shrinking primers.",
        tag: "Heritage Craftsmanship"
      },
      {
        title: "Chalet High-Ceiling & Timber Refinishing",
        description: "Expansive resort residences in Collingwood demand specialized spray equipment and low-sheen washable paints for 20ft vaulted great rooms.",
        tag: "Volume & Scale"
      },
      {
        title: "UV Resistance for Waterfront Decks",
        description: "Reflective solar radiation from Georgian Bay degrades exterior stains quickly. We apply hybrid alkyd-acrylic penetrating oils to maximize finish durability and weather defense.",
        tag: "UV Defense"
      }
    ],
    regionalPalettes: [
      {
        name: "Collingwood Alpine Luxe",
        colors: [
          { name: "Georgian Fog", hex: "#D4D2C9" },
          { name: "Blue Mountain Slate", hex: "#3C4856" },
          { name: "Chalet Charcoal", hex: "#2B2D2F" },
          { name: "Alpine Gold Accent", hex: "#C9A84C" }
        ],
        description: "Inspired by snowy ski slopes and natural stone hearths of Collingwood luxury chalets."
      },
      {
        name: "Heritage Downtown Restoration",
        colors: [
          { name: "Historic Linen", hex: "#EAE5D9" },
          { name: "Pine Street Green", hex: "#2C4035" },
          { name: "Warm Cedar", hex: "#8C5A3C" },
          { name: "Crisp Trim White", hex: "#F7F7F5" }
        ],
        description: "A timeless palette crafted for Victorian century homes and traditional trimwork in Collingwood."
      },
      {
        name: "Georgian Bay Coastal Chalet",
        colors: [
          { name: "Delicate White (Dulux)", hex: "#F2F3EE" },
          { name: "Coastal Pebble", hex: "#C4C0B6" },
          { name: "Georgian Navy", hex: "#233342" },
          { name: "Natural Spruce", hex: "#3E4E42" }
        ],
        description: "Fresh coastal tones balanced with rich forest greens and deep water blues."
      },
      {
        name: "Sunset Point Warm Neutral",
        colors: [
          { name: "Ancestral (Dulux)", hex: "#E3DFD5" },
          { name: "Warm Sandstone", hex: "#D3C6B5" },
          { name: "Ember Copper", hex: "#A36B4C" },
          { name: "Soft Alabaster", hex: "#F5F3EC" }
        ],
        description: "Welcoming warm undertones designed to maximize natural afternoon sunlight."
      }
    ],
    neighborhoods: ["Heritage Downtown District", "Cranberry Trail", "Windfields Estate", "Rupert's Landing", "Silver Glen Community", "Georgian Meadows", "Blue Shores Waterfront", "Osler Bluff Corridor"],
    localServiceHighlights: [
      {
        title: "Interior Wall & Ceiling Painting",
        description: "Ultra-smooth washable eggshell and matte finishes for Collingwood living spaces and open-concept chalets.",
        link: "/services/interior",
        badge: "Most Popular"
      },
      {
        title: "Fine Finish Trim & Crown Moulding",
        description: "HVLP spray finishes for baseboards, casings, and wainscoting with zero brush marks.",
        link: "/services/fine-finish",
        badge: "Precision"
      },
      {
        title: "Kitchen Cabinet Spray Refinishing",
        description: "Factory-grade polyurethane conversion coatings that transform dated Collingwood kitchens in 5 days.",
        link: "/services/cabinetry",
        badge: "High ROI"
      },
      {
        title: "Deck & Timber Frame Restoration",
        description: "Deep power washing, wood sanding, and UV-stabilized staining for outdoor cedar and pressure-treated decks.",
        link: "/services/decks",
        badge: "Exterior"
      },
      {
        title: "Spray Studio On-Site Finishes",
        description: "Controlled off-site and on-site spray painting for doors, shutters, and custom millwork.",
        link: "/spray-studio",
        badge: "Specialized"
      }
    ],
    faqs: [
      { question: "How much does it cost to paint an average house in Collingwood?", answer: "Every Collingwood project has unique circumstances based on home size, layout, ceiling height, trim complexity, and surface preparation. Pine St. Painting is known across Collingwood for quality work at fair, transparent pricing. Each customer project receives a free consultation and personalized quote." },
      { question: "How do you protect historic century homes in Downtown Collingwood during painting?", answer: "Historic Collingwood homes require non-destructive surface preparation. We use HEPA vacuum dust-extracted sanding, breathable elastomeric primers for plaster repair, and historical color matching from Benjamin Moore and Sherwin-Williams." },
      { question: "How does Georgian Bay weather impact exterior paint longevity in Collingwood?", answer: "High humidity, lake winds, and extreme winter temperatures degrade low-quality paint within 2-3 years. Pine St. Painting applies 100% acrylic latex or urethane-modified coatings engineered specifically for freeze-thaw cycles, providing 8 to 12 years of vibrant protection." },
      { question: "Do you offer cabinet spray refinishing for Collingwood chalets?", answer: "Yes! Our specialized spray studio process removes your cabinet doors to a dust-free spraying environment where we apply factory-cured urethane coatings. We then spray the face frames in your home with full dust containment." },
      { question: "What is the best time of year to paint exteriors in Collingwood?", answer: "Exterior painting season in Collingwood runs from May 1st through late October when ambient temperatures consistently stay above 7°C (45°F) night and day. Interior painting and cabinet spray refinishing are performed year-round." },
      { question: "Are your painters fully insured and WSIB compliant in Collingwood?", answer: "Yes, Pine St. Painting carries $5,000,000 in commercial general liability insurance, full WSIB coverage for all crew members, and active height-safety certifications." },
      { question: "How long does a typical 3-bedroom Collingwood interior painting job take?", answer: "A standard 3-bedroom, 2-bathroom Collingwood interior (walls, doors, and trim) is completed in 3 to 5 business days with a full professional crew." },
      { question: "Can you match existing exterior stain colors on timber frame homes in Collingwood?", answer: "Yes, we perform precise digital color and sheen matching for natural cedar, pine, and pressure-treated timber siding to match existing exterior structures." },
      { question: "Do you offer low-VOC or eco-friendly paints for Collingwood residences?", answer: "All our standard interior paints are zero-VOC or low-VOC (such as Benjamin Moore Regal Select and Scuff-X), ensuring zero chemical odor and safe air quality for your family and pets." },
      { question: "What steps do you take to keep my Collingwood home clean during painting?", answer: "We mask all floors with heavy builder paper and canvas drop cloths, wrap furniture in plastic sheeting, isolate rooms with zip-wall dust barriers, and vacuum daily with HEPA filters." }
    ]
  },
  "blue-mountains": {
    id: "blue-mountains",
    name: "The Blue Mountains",
    region: "Southern Georgian Bay",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/1ba15e40-9c1d-4d51-9ba7-89478a4a87f3.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/c8e10eff-5944-460a-94e0-9badbf47f79b.png",
    metaDescription: "Luxury painting services for chalets and estates in The Blue Mountains. Expert interior and exterior painting tailored to resort properties.",
    overview: "Bespoke painting solutions for luxury chalets and estates in The Blue Mountains. We deliver factory-like finishes for cabinetry and flawless interior transformations tailored to premium resort living.",
    localContent: "Properties in The Blue Mountains are exposed to extreme winter conditions and require robust exterior protection. Inside, high-end chalets demand perfect finishes on expansive timber frames, vaulted ceilings, and custom millwork. Our team is highly experienced in delivering ultra-premium results that complement the luxury lifestyle of the Blue Mountains.",
    keywords: ["Blue Mountains painters", "chalet painting", "luxury home painters Blue Mountains", "cabinet refinishing Blue Mountains", "resort property painting", "interior painting Blue Mountains", "exterior painting Craigleith"],
    processDescription: "Our approach for Blue Mountains chalets and estates focuses on high-end finishes and robust protection against mountain weather.",
    processSteps: [
      {
        title: "Setup",
        description: "Dates are set around your rental calendar so the property is free when it needs to be. Access and snow clearing up in the Blue Mountains are sorted before materials arrive.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Open joints are cut out and resealed rather than painted over, since freeze-thaw at this elevation opens them up quickly. Interior timber that has dried out over winter is left to settle first.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "High ceilings are reached from proper staging rather than ladders, so the finish is laid off evenly. Exposed beams and tongue-and-groove are coated with the grain in continuous passes.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Staging is struck between stages so the chalet is never left mid-job over a changeover. Driveways are cleared for arriving guests.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We go over the finished work with you, including the high-level detail nobody usually gets close to. Exposed timber and decking are covered under <Link to="/services/decks" className="text-primary hover:underline">deck restoration</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "High-Altitude Snow & Ice Shearing",
        description: "Heavy snow accumulation on slopes causes intense moisture runoff along cedar siding and trim. We apply breathable, water-shedding elastomeric coatings.",
        tag: "Mountain Weather"
      },
      {
        title: "Vaulted Great Room Scaffolding",
        description: "Blue Mountains chalets feature 25ft open-timber ceilings. We deploy rubber-padded interior scaffolding systems to paint high peaks safely without wall marks.",
        tag: "Resort Architecture"
      },
      {
        title: "Exposed Beam & Post Staining",
        description: "Natural Douglas fir and pine structural timbers require deep-penetrating oil stains to preserve rich wood grain without peeling.",
        tag: "Timber Refinishing"
      },
      {
        title: "Short Rental Turnaround Coordination",
        description: "We work directly with Blue Mountains resort rental managers to schedule seamless repaints between guest bookings.",
        tag: "Turnkey Execution"
      }
    ],
    regionalPalettes: [
      {
        name: "Luxe Chalet Earth & Stone",
        colors: [
          { name: "Niagara Escarpment Greige", hex: "#C7C2B8" },
          { name: "Peaks Charcoal", hex: "#323538" },
          { name: "Warm Cedar Timber", hex: "#7E5136" },
          { name: "Soft Cashmere White", hex: "#F3F0EA" }
        ],
        description: "Harmonizes with natural stone fireplaces and timber architecture throughout Blue Mountain Village."
      },
      {
        name: "Craigleith Modern Minimalist",
        colors: [
          { name: "Chalet Cloud", hex: "#ECEBE4" },
          { name: "Georgian Bay Deep Blue", hex: "#1C2D3D" },
          { name: "Blackened Bronze Trim", hex: "#22211F" },
          { name: "Warm Birch Accent", hex: "#D6B896" }
        ],
        description: "Sleek, contemporary contrasts designed for modern luxury chalets in Craigleith and Thornbury."
      },
      {
        name: "Lora Bay Organic Luxe",
        colors: [
          { name: "Universal Gray (Dulux)", hex: "#C8C8C0" },
          { name: "Sage Mountain", hex: "#8A9482" },
          { name: "Pure White Trim", hex: "#F9F9F7" },
          { name: "Rich Espresso Timber", hex: "#3B2D26" }
        ],
        description: "Organic neutrals designed for luxury fairway homes and golf community estates."
      },
      {
        name: "Thornbury Heritage & Timber",
        colors: [
          { name: "Olysio Linen (Dulux)", hex: "#E9E5DA" },
          { name: "Beaver Valley Slate", hex: "#4A525D" },
          { name: "Warm Chestnut", hex: "#7D5238" },
          { name: "Chantilly White", hex: "#F5F6F2" }
        ],
        description: "Refined heritage tones ideal for historic properties along the Beaver River."
      }
    ],
    neighborhoods: ["Craigleith", "Thornbury", "Blue Mountain Village", "Peaks Ridge", "Lora Bay", "Clarksburg", "Windfall at Blue", "Castle Glen Estates"],
    localServiceHighlights: [
      {
        title: "Chalet Vaulted Ceiling & Beam Painting",
        description: "High-reach interior painting using dustless sanding and non-reflective matte coatings for 20+ ft great rooms.",
        link: "/services/interior",
        badge: "Specialized"
      },
      {
        title: "Resort Kitchen Cabinet Refinishing",
        description: "Transform dark or dated chalet cabinets into modern factory-smooth masterpieces with conversion varnish.",
        link: "/services/cabinetry",
        badge: "High Value"
      },
      {
        title: "Cedar & Wood Siding Staining",
        description: "Hand-brushed penetrating stains for exterior board-and-batten, cedar shake, and timber siding.",
        link: "/services/exterior",
        badge: "Protection"
      },
      {
        title: "Decks & Hot Tub Surround Sealing",
        description: "Deep wood stripping, pressure washing, and premium acrylic oil staining for mountain decks.",
        link: "/services/decks",
        badge: "Outdoor Living"
      },
      {
        title: "Fine Finish Millwork & Doors",
        description: "Airless & HVLP spray application on solid wood interior doors, window casings, and feature walls.",
        link: "/services/fine-finish",
        badge: "Luxury Detail"
      }
    ],
    faqs: [
      { question: "Can you paint high 25-foot vaulted ceilings in ski chalets safely?", answer: "Yes, our team is equipped with specialized interior scaffolding, aerial lifts, and padded extension ladders to safely reach and paint high ceilings, exposed beams, and stone-surround walls without damaging floors or furniture." },
      { question: "How do you handle painting projects for luxury rental chalets in The Blue Mountains?", answer: "We coordinate flexible timelines between booking calendars, offer quick-drying zero-VOC paints, and complete comprehensive post-job cleans so your chalet is guest-ready immediately." },
      { question: "What exterior stain is best for cedar siding in Craigleith and Thornbury?", answer: "We recommend translucent or semi-solid alkyd-resin stains (like PPG ProLuxe or Benjamin Moore ARBORCOAT) that absorb deeply into cedar fiber to prevent peeling under winter snow buildup." },
      { question: "How much does it cost to refinish kitchen cabinets in a Blue Mountains chalet?", answer: "Cabinet spray refinishing costs vary depending on the number of doors and drawers, layout, and grain filling requirements. Pine St. Painting provides fair pricing for exceptional quality, giving you a factory-new finish at a fraction of full cabinet replacement. We offer a free consultation and customized quote for every project." },
      { question: "Can you paint exposed interior Douglas fir or pine timber beams?", answer: "Yes! We can either apply a clear matte protective sealer to preserve natural timber or apply specialized stain-blocking primers followed by premium low-sheen paint to modernize the space." },
      { question: "Do you offer exterior painting services during spring or autumn in Thornbury?", answer: "Yes, we monitor daily dew points and substrate temperature using digital thermal guns to ensure ideal curing conditions between May and October." },
      { question: "Are your painting products safe for families with allergies or pets in resort homes?", answer: "We exclusively use low-VOC and zero-VOC interior paints that contain no harsh off-gassing, keeping air inside your home clean and odor-free." },
      { question: "How do I maintain my exterior stained deck in Lora Bay or Windfall?", answer: "We recommend a quick yearly wash to remove dirt and pollen, with a thin maintenance coat applied every 2 to 3 years to preserve wood grain and prevent graying." },
      { question: "Do you offer free written estimates in The Blue Mountains?", answer: "Yes, we provide detailed, zero-obligation estimates outlining exact prep steps, material specifications, and fixed labor costs." },
      { question: "Are your painters trained in height safety and fall protection?", answer: "All Pine St. Painting team members hold certified Working at Heights credentials and adhere to rigorous safety standards on all residential properties." }
    ]
  },
  "wasaga-beach": {
    id: "wasaga-beach",
    name: "Wasaga Beach",
    region: "Southern Georgian Bay",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/12be88b2-5190-46f9-b13c-765b40b8b33e.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/6b9b846f-2228-4e0a-92ec-5f2d4fe9bced.png",
    metaDescription: "Expert residential painting in Wasaga Beach. Protecting and beautifying waterfront homes and cottages with premium, durable finishes.",
    overview: "Professional painting services for Wasaga Beach homes and cottages. We focus on durable, beautiful finishes that protect your property from sand, sun, and moisture.",
    localContent: "Waterfront and beachfront properties in Wasaga Beach face unique challenges, including windblown sand and high humidity. We utilize specialized primers and ultra-durable topcoats to ensure your exterior paint job lasts. Inside, we create bright, inviting spaces that reflect the relaxed, coastal vibe of the longest freshwater beach in the world.",
    keywords: ["Wasaga Beach painters", "cottage painting Wasaga", "beachfront home painting", "exterior painters Wasaga Beach", "deck staining Wasaga", "interior painters Wasaga Beach", "residential painting"],
    processDescription: "Our Wasaga Beach painting process is tailored to combat beachfront elements while delivering a beautiful, coastal aesthetic.",
    processSteps: [
      {
        title: "Setup",
        description: "Windows and tracks are sealed before work starts, since the fine sand in Wasaga Beach gets into anything left open. Furniture is drawn back and floors are covered.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "The sun-facing walls are usually the worst, so those are scraped back harder and primed for a chalky surface. Everything else is filled, sanded and made good in the normal way.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Coatings are picked for fade resistance, because the light coming off the open water is strong through the summer. Interiors are finished in a washable film that copes with sand walked indoors.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Sand and spent masking are bagged and taken away rather than swept into the dune grass. Walkways are left clear.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We look at the weather side first, since that wall always tells the truth. Rooms inside are brought up to the same standard with <Link to="/services/interior" className="text-primary hover:underline">interior painting</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Windblown Sand Abrasion",
        description: "Beachfront homes along Nottawasaga Bay encounter continuous micro-abrasion from fine sand particles carried by shore winds. We use impact-resistant urethane-modified acrylics.",
        tag: "Coastal Protection"
      },
      {
        title: "High Atmospheric Humidity & Mildew Control",
        description: "Proximity to the lake creates elevated moisture levels that encourage exterior mold growth. We apply anti-microbial primers and self-cleaning exterior topcoats.",
        tag: "Mildew Resistance"
      },
      {
        title: "Sun Reflectance & Color Fading",
        description: "Direct sunlight reflecting off sand and water doubles solar UV exposure on siding. We utilize inorganic oxide pigments engineered to resist color fading.",
        tag: "UV Defense"
      },
      {
        title: "Cottage Interior Modernization",
        description: "Converting dark paneling and dated drywall in Wasaga Beach summer cottages into bright, airy open-concept living rooms.",
        tag: "Coastal Transformation"
      }
    ],
    regionalPalettes: [
      {
        name: "Wasaga Coastal Breeze",
        colors: [
          { name: "Driftwood Sand", hex: "#E3DCCB" },
          { name: "Nottawasaga Blue", hex: "#5B7C8D" },
          { name: "Pure Beach Linen", hex: "#F7F6F0" },
          { name: "Warm Cedar Deck", hex: "#A8764B" }
        ],
        description: "Evokes the relaxing, sunlit atmosphere of Wasaga's sandy shores and pine trees."
      },
      {
        name: "Modern Beachfront Estate",
        colors: [
          { name: "Sea Salt Grey", hex: "#D6D8D2" },
          { name: "Deep Navy Siding", hex: "#1E2B37" },
          { name: "Crisp Architectural White", hex: "#FAFAFA" },
          { name: "Coastal Oak Accent", hex: "#C5A880" }
        ],
        description: "Sleek nautical neutrals perfect for new custom builds along Shore Lane and River Road."
      },
      {
        name: "Nottawasaga River Sunset",
        colors: [
          { name: "Natural Birch (Dulux)", hex: "#E8E2D5" },
          { name: "River Driftwood", hex: "#A89F91" },
          { name: "Sunset Ochre", hex: "#C98A5B" },
          { name: "Beach House White", hex: "#F8F7F2" }
        ],
        description: "Warm riverfront neutrals echoing sunset tones along the Nottawasaga River banks."
      },
      {
        name: "Allenwood Beach Cottage",
        colors: [
          { name: "Crisp Linen (Dulux)", hex: "#EFECE1" },
          { name: "Pine Needle Green", hex: "#354A3B" },
          { name: "Soft Dune Greige", hex: "#CEC8B8" },
          { name: "Charcoal Shutter", hex: "#2E3033" }
        ],
        description: "Classic cottage exterior and interior pairing for coastal living near Allenwood."
      }
    ],
    neighborhoods: ["Beach Area 1 & 2", "Shore Lane Waterfront", "Marlwood Golf Estates", "Wasaga Sands", "Newport Beach", "River Road East & West", "Sunnidale Trails", "Parkbridge Estates"],
    localServiceHighlights: [
      {
        title: "Exterior Siding & Trim Painting",
        description: "Anti-fading 100% acrylic paints formulated for harsh coastal sun, wind, and sand.",
        link: "/services/exterior",
        badge: "Weatherproof"
      },
      {
        title: "Deck & Boardwalk Staining",
        description: "Deep penetrating oil-based stains to prevent wood cracking and grey weathering along the beach.",
        link: "/services/decks",
        badge: "Essential"
      },
      {
        title: "Bright Coastal Interior Painting",
        description: "Scuff-resistant matte and eggshell paints designed for high-traffic beach homes and rental cottages.",
        link: "/services/interior",
        badge: "Bright & Open"
      },
      {
        title: "Kitchen Cabinet Spray Refinishing",
        description: "Modernize your cottage kitchen with crisp white or navy spray-applied polyurethane finish.",
        link: "/services/cabinetry",
        badge: "Modernize"
      },
      {
        title: "Fine Finish Doors & Windows",
        description: "Flawless spray painting for exterior entrance doors and trim frames.",
        link: "/services/fine-finish",
        badge: "Precision"
      }
    ],
    faqs: [
      { question: "How do you protect exterior paint from fading in Wasaga Beach's intense sun?", answer: "Direct sun reflected off the sand accelerates UV degradation. We apply top-tier 100% acrylic paints infused with UV absorbers and fade-resistant pigments to ensure colors remain vibrant for 10+ years." },
      { question: "What is the best exterior stain for beachfront decks in Wasaga Beach?", answer: "We recommend penetrating alkyd or hybrid stains that bond deep into wood pores rather than forming a surface film. This prevents peeling when exposed to windblown sand and wet lake air." },
      { question: "Can you brighten up dark wood knotty pine walls in my Wasaga cottage?", answer: "Yes! We apply specialized shellac or stain-blocking oil primers to lock in wood knots before applying two coats of durable low-VOC interior paint, turning dark cottages into bright coastal sanctuaries." },
      { question: "How long does exterior paint last on homes near Nottawasaga Bay?", answer: "With our comprehensive preparation (power washing, scraping, sanding, and priming), high-grade exterior paints last between 8 and 12 years before requiring a touch-up." },
      { question: "Do you paint vinyl or aluminum siding on Wasaga Beach residences?", answer: "Yes! We spray or roll vinyl-formulated exterior paints with vinyl-safe color technology that flexes with summer temperature shifts without warping or peeling." },
      { question: "How quickly can you paint the interior of a Wasaga home before summer season?", answer: "Our efficient professional crews can complete full interior painting (walls, ceilings, trim) in 3 to 4 days, ensuring your cottage is pristine for summer guests." },
      { question: "Are your painting estimates in Wasaga Beach completely free?", answer: "Yes, we provide free, comprehensive on-site estimates with clear breakdown of prep, materials, and labor with zero hidden fees." },
      { question: "Do you offer eco-friendly paints that won't leave strong odors in beachfront homes?", answer: "Yes, we use zero-VOC interior paints from Benjamin Moore and Sherwin-Williams that cure rapidly with practically zero chemical smell." },
      { question: "How do you handle mold or mildew on exterior siding near the beach?", answer: "We treat exterior surfaces with a biocidal soft-wash solution before painting to kill mold spores down to the root, ensuring new paint bonds directly to clean substrate." },
      { question: "Can you refinish kitchen cabinets in Wasaga Beach homes?", answer: "Our fine finish cabinetry team sprays doors in our dedicated shop and face-frames on-site, delivering factory-durable results in under a week." }
    ]
  },
  "barrie": {
    id: "barrie",
    name: "Barrie",
    region: "Simcoe County",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/8c9b9f00-4642-4905-8efa-110913314a40.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/706b5358-0e6f-41bc-aa29-15b4ad90b5d8.png",
    metaDescription: "Top-rated luxury painters in Barrie, Ontario. Providing flawless interior, exterior, and fine finish painting for residential and commercial properties.",
    overview: "Barrie's premier choice for luxury painting. From modern waterfront condos on Kempenfelt Bay to expansive family homes, we deliver uncompromising quality and precision.",
    localContent: "As Barrie continues to grow, so does the demand for high-end, reliable home improvement. We serve the entire Barrie area, providing meticulous interior repaints, flawless cabinet refinishing, and durable exterior coatings. Whether you're updating a historic home in the city center or a new build in the south end, Pine St. Painting delivers the gold standard.",
    keywords: ["Barrie painters", "luxury painting Barrie", "cabinet painters Barrie", "interior house painting Barrie", "commercial painters Barrie", "exterior painters Barrie", "deck staining Barrie"],
    processDescription: "Our comprehensive painting process for Barrie homes ensures minimal disruption and maximum quality, from Kempenfelt Bay to the south end.",
    processSteps: [
      {
        title: "Setup",
        description: "Rooms are taken out of use in an order that suits the household, and floors and furniture are covered. Barrie exteriors are washed clean of road dust before anything else.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Drywall repair, crack filling and scuff-sanding are done properly so seams don't show later. Outside, loose paint is scraped and gaps are caulked.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Bare filler is primed, then paint is applied in smooth, even coats. Larger open-plan walls are cut and rolled in one go to keep the sheen consistent.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "The site is cleaned at the end of each working day so family life carries on around it. Bins and materials are kept off shared driveways.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We do a quality check, then take you round the finished rooms. Shops and offices are handled the same way through <Link to="/services/commercial" className="text-primary hover:underline">commercial painting</Link>, usually outside opening hours.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "High-Traffic Family Home Durability",
        description: "Barrie's active suburban neighborhoods require scuff-resistant, washable interior wall finishes (such as Benjamin Moore Scuff-X) that withstand children and pets.",
        tag: "Interior Resilience"
      },
      {
        title: "Waterfront Kempenfelt Bay Moisture Protection",
        description: "Condos and luxury homes along Lakeshore Drive encounter elevated humidity and freeze cycles that require specialized flexible exterior primers.",
        tag: "Waterfront Siding"
      },
      {
        title: "Suburban Subdivision Open-Concept Scale",
        description: "Modern south Barrie developments feature continuous open-concept main floors. We ensure seamless color transitions and crisp trim lines across large areas.",
        tag: "Suburban Architecture"
      },
      {
        title: "Commercial & Office Space Refinishing",
        description: "Fast-turnaround off-hours painting for Barrie professional offices, medical suites, and retail storefronts with zero business downtime.",
        tag: "Commercial Excellence"
      }
    ],
    regionalPalettes: [
      {
        name: "Kempenfelt Bay Contemporary",
        colors: [
          { name: "Lakeshore Mist", hex: "#E5E4DC" },
          { name: "Barrie Steel Blue", hex: "#4A5A6A" },
          { name: "Soft Alabaster Trim", hex: "#F5F3EB" },
          { name: "Modern Charcoal Accent", hex: "#2C2D30" }
        ],
        description: "Sleek, sophisticated palette suited for Barrie waterfront residences and executive south end homes."
      },
      {
        name: "Allandale Heritage Warmth",
        colors: [
          { name: "Classic Taupe", hex: "#D2C9BD" },
          { name: "Heritage Warm Bronze", hex: "#63564A" },
          { name: "Warm Cream Ceiling", hex: "#FAF8F2" },
          { name: "Deep Espresso Trim", hex: "#302621" }
        ],
        description: "Warm, welcoming tones that complement established neighborhoods in Allandale and Downtown Barrie."
      }
    ],
    neighborhoods: ["Ardagh Bluffs", "Tollendal Waterfront", "Painswick", "Holly & Mapleview", "Allandale Historic District", "Innis-Shore", "Downtown Barrie Waterfront", "Midhurst & Springwater"],
    localServiceHighlights: [
      {
        title: "Interior Wall & Ceiling Painting",
        description: "Scuff-resistant, washable low-VOC paints for Barrie busy family residences and open-concept layouts.",
        link: "/services/interior",
        badge: "Top Choice"
      },
      {
        title: "Kitchen Cabinet Spray Painting",
        description: "Durable factory polyurethane coating that updates dark oak or thermofoil cabinets in 5 days.",
        link: "/services/cabinetry",
        badge: "Popular"
      },
      {
        title: "Exterior Siding & Brick Painting",
        description: "Masonry breathable coatings and vinyl-safe paint for Barrie brick, stucco, and board siding.",
        link: "/services/exterior",
        badge: "Curb Appeal"
      },
      {
        title: "Commercial & Office Space Repaints",
        description: "Overnight and weekend painting for Barrie retail, dental, and corporate offices.",
        link: "/services/commercial",
        badge: "Zero Downtime"
      },
      {
        title: "Fine Finish Trim & Wainscoting",
        description: "Airless spray finishing for crown molding, baseboards, and accent feature walls.",
        link: "/services/fine-finish",
        badge: "Precision"
      }
    ],
    faqs: [
      { question: "How much does it cost to paint an interior house in Barrie?", answer: "Interior house painting in Barrie depends on square footage, room layout, drywall condition, and trim scope. Pine St. Painting is known for premium craftsmanship at fair, transparent pricing. We provide a detailed free consultation and itemized quote for every project." },
      { question: "How long does kitchen cabinet spray painting take in Barrie?", answer: "Our cabinet refinishing process takes 5 business days total. We remove doors to our spray studio on Monday and reinstall them in your Barrie home on Friday, with minimal kitchen interruption." },
      { question: "Do you paint brick and exterior masonry on Barrie homes?", answer: "Yes! We use specialized mineral silicate and breathable elastomeric masonry coatings (like Romabio and Sherwin-Williams Loxon) that bond permanently to brick without trapping moisture inside." },
      { question: "Can you complete commercial painting during weekends in Barrie?", answer: "Yes, Pine St. Painting offers flexible evening and weekend scheduling for Barrie businesses, medical clinics, and retail stores to eliminate disruption to your customers." },
      { question: "How do you prepare interior drywall before painting in Barrie homes?", answer: "We repair all nail pops, settling cracks, and gouges with high-strength spackle, scuff-sand all walls with dust-extracted sanders, and apply stain-blocking primer over water marks before painting." },
      { question: "Are your painters fully insured with WSIB in Barrie?", answer: "Yes, we carry $5 million in commercial general liability insurance and current WSIB clearance certificates for all staff working in Barrie." },
      { question: "What paint brands do you use for Barrie residential painting?", answer: "We exclusively specify top-tier lines from Benjamin Moore (Regal Select, Scuff-X, Advance) and Sherwin-Williams (Emerald, Duration) for maximum washability and color retention." },
      { question: "How do I receive a quote for my Barrie house painting project?", answer: "You can request a free consultation online or call us directly. We perform a detailed in-person walkthrough in Barrie and deliver a comprehensive written quote within 24 hours." },
      { question: "Do you offer deck staining services in Barrie and Springwater?", answer: "Yes, we power wash, sand, and apply penetrating oil or acrylic solid stains to decks and wooden fences throughout Barrie." },
      { question: "Can you help me choose paint colors that complement my furniture in Barrie?", answer: "Yes, every booked project includes an optional color consultation where we test paint swatches under your actual home lighting conditions." }
    ]
  },
  "orillia": {
    id: "orillia",
    name: "Orillia",
    region: "Simcoe County",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/9dc291af-3cf6-45d6-925c-ae68e0e9b1f7.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/aadc1b40-8d12-417b-a4df-7ee3a7a7278d.png",
    metaDescription: "Professional residential painting in Orillia. Enhancing the beauty of Sunshine City homes with premium paints and expert craftsmanship.",
    overview: "Elevating homes in Orillia with precision painting. We bring luxury finishes and meticulous attention to detail to every project in the Sunshine City.",
    localContent: "Orillia's charming neighborhoods and lakefront properties deserve the highest level of care. We specialize in both interior transformations and exterior protection, ensuring your home looks beautiful while standing up to the elements of Lake Couchiching and Lake Simcoe.",
    keywords: ["Orillia painters", "house painting Orillia", "interior painters Orillia", "exterior painting Orillia", "cottage painters Orillia", "cabinet painting Orillia", "residential painters"],
    processDescription: "Our Orillia painting process is crafted to preserve the charm of Sunshine City homes while providing modern, long-lasting finishes.",
    processSteps: [
      {
        title: "Setup",
        description: "Décor is packed away and floors are covered before work begins. Exterior surfaces are washed and given a full day to dry.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Older homes near the water often have oil paint under later coats, so that is identified and bonded properly instead of painted straight over. Filling and sanding follow as normal.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Coats are spaced out to suit the humidity coming off Lake Couchiching rather than rushed to a schedule. Ceilings and long hallways are laid off in one continuous pass.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Equipment is stored inside overnight rather than left out in the damp. The work area is swept and left clear each evening.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We check our own work first, then walk it with you room by room. Docks, rails and outdoor timber come under <Link to="/services/decks" className="text-primary hover:underline">deck and wood restoration</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Dual-Lake Humidity & Temperature Swings",
        description: "Positioned between Lake Simcoe and Lake Couchiching, Orillia homes experience high summertime moisture and winter dampness requiring mold-resistant coatings.",
        tag: "Lakefront Climate"
      },
      {
        title: "Sunshine City Historic Trim Preservation",
        description: "Victorian homes in Downtown Orillia feature intricate wooden gingerbread trim and casing that require delicate hand scraping and oil primers.",
        tag: "Heritage Preservation"
      },
      {
        title: "Cottage & Residential Deck Restoration",
        description: "Waterfront docks and cedar decks along Couchiching Point need deep cleaning and UV penetrating stains to prevent rot.",
        tag: "Outdoor Woodcare"
      },
      {
        title: "Suburban Interior Modernization",
        description: "Transforming North Ward and West Ridge family homes with durable, low-sheen washable paints.",
        tag: "Modern Living"
      }
    ],
    regionalPalettes: [
      {
        name: "Sunshine City Classic",
        colors: [
          { name: "Couchiching Blue", hex: "#4C6B7B" },
          { name: "Sunshine Warm Beige", hex: "#E6DFC8" },
          { name: "Soft Ivory Trim", hex: "#F9F6ED" },
          { name: "Deep Cedar Accent", hex: "#6D4C38" }
        ],
        description: "Nods to Orillia's scenic waterfront and historic residential architecture."
      },
      {
        name: "West Ridge Contemporary",
        colors: [
          { name: "Urban Slate", hex: "#3A3F47" },
          { name: "Neutral Pebble", hex: "#DCD8CD" },
          { name: "Pure Bright White", hex: "#FFFFFF" },
          { name: "Warm Oak Accent", hex: "#C2A382" }
        ],
        description: "Crisp modern colors for newer developments in Orillia's west end."
      }
    ],
    neighborhoods: ["Couchiching Point", "Downtown Heritage District", "North Ward", "West Ridge", "Marchmont", "Ramara Shoreline", "Atherly", "Orillia South"],
    localServiceHighlights: [
      {
        title: "Interior Home Painting",
        description: "Flawless wall, ceiling, and trim painting with low-VOC, scrubbable finishes.",
        link: "/services/interior",
        badge: "Interior Excellence"
      },
      {
        title: "Heritage Exterior Painting",
        description: "Hand scraping, priming, and weather-resistant painting for Orillia historic homes.",
        link: "/services/exterior",
        badge: "Heritage Care"
      },
      {
        title: "Deck & Dock Wood Restoration",
        description: "Pressure washing, sanding, and oil staining for Lake Couchiching docks and decks.",
        link: "/services/decks",
        badge: "Waterfront"
      },
      {
        title: "Cabinet Spray Painting",
        description: "Factory-like polyurethane finish for kitchen and bathroom cabinets.",
        link: "/services/cabinetry",
        badge: "High Value"
      },
      {
        title: "Fine Finish Trim Spraying",
        description: "Ultra-smooth spraying for interior doors, baseboards, and window frames.",
        link: "/services/fine-finish",
        badge: "Smooth Finish"
      }
    ],
    faqs: [
      { question: "How do you protect Lake Couchiching waterfront homes from exterior paint peeling in Orillia?", answer: "Waterfront humidity causes inferior paint to bubble and lift. We apply high-adhesion masonry and wood primers followed by 100% acrylic breathable topcoats that allow trapped wood moisture to escape without blistering." },
      { question: "What is the cost of interior painting for a typical Orillia home?", answer: "Every Orillia property has unique requirements based on square footage, wall condition, ceiling heights, and trim scope. Pine St. Painting delivers premium quality at fair, transparent pricing, offering free consultations and customized written proposals." },
      { question: "Do you offer painting services in Ramara and surrounding Orillia townships?", answer: "Yes, Pine St. Painting services all of Orillia as well as Ramara, Severn, Marchmont, and Oro-Medonte." },
      { question: "Can you match original historic paint colors in Downtown Orillia heritage homes?", answer: "Yes, we use digital color spectrometers to take precise readings of original trim paint or historical paint chips to recreate exact historical shades." },
      { question: "How long does deck and dock staining take in Orillia?", answer: "Deck restoration takes 2 to 3 days: Day 1 involves deep chemical cleaning and power washing; Day 2 involves wood sanding; Day 3 involves applying penetrating oil or acrylic stain." },
      { question: "Do you repair cracked plaster inside older Orillia homes?", answer: "Yes! Our painters are skilled in skim coating, plaster crack repair, mesh reinforcement, and sanding to make 100-year-old walls look perfectly smooth." },
      { question: "Are your interior paints safe for children and pets in Orillia homes?", answer: "We strictly apply zero-VOC and low-VOC paints from premium manufacturers like Benjamin Moore and Sherwin-Williams, ensuring safe indoor air quality." },
      { question: "Do you offer free written estimates in Orillia?", answer: "Yes, we provide free, comprehensive written estimates with fixed pricing, clear material specifications, and scope of work." },
      { question: "Can cabinet spray painting be done without taking my kitchen apart in Orillia?", answer: "We take door and drawer fronts off-site to spray in our controlled spray facility, masking your kitchen framework so your kitchen remains usable for basic needs during the week." },
      { question: "How frequently should exterior siding be painted in Orillia?", answer: "When properly prepared and painted with premium 100% acrylic coatings, exterior siding in Orillia requires repainting only once every 8 to 12 years." }
    ]
  },
  "huntsville": {
    id: "huntsville",
    name: "Huntsville",
    region: "Muskoka",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/a24c82ae-7c35-4a20-94f7-b913a3bfecd1.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/2080b0a4-f600-431d-abb3-8453616379da.png",
    metaDescription: "Luxury cottage and home painting in Huntsville, Muskoka. Expert wood restoration, exterior painting, and interior fine finishes.",
    overview: "Unmatched painting excellence for Huntsville's luxury properties. We specialize in preserving and beautifying Muskoka's finest homes and cottages.",
    localContent: "Huntsville's stunning natural environment requires exterior coatings that can withstand intense UV exposure, deep freezes, and high humidity. We are experts in Muskoka wood restoration, solid stains, and premium acrylics that protect your investment. Indoors, we deliver the flawless, high-end finishes expected in luxury cottage country.",
    keywords: ["Huntsville painters", "Muskoka cottage painting", "wood restoration Huntsville", "luxury painters Huntsville", "deck staining Muskoka", "interior painting Huntsville", "exterior house painters"],
    processDescription: "Our Huntsville painting process is rigorously designed to combat the harsh Muskoka elements while delivering breathtaking luxury finishes.",
    processSteps: [
      {
        title: "Setup",
        description: "Access, keys and water are arranged ahead of time, since a lot of Huntsville properties sit empty between visits. Furniture is covered and floors are protected on arrival.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Timber is checked for moisture before anything is applied, because coating damp wood traps the problem underneath. Failed clear finishes are taken back to bare wood rather than patched.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Exterior coats are timed to finish well before the temperature drops in the evening. Inside, panelled rooms are lifted with a warm white that suits the dark wood.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Solvent, rags and waste leave the property rather than sitting in an outbuilding. Shorelines are left exactly as we found them.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We look closely at the timber joints and end grain, which go long before a flat surface does. Interior joinery is finished under <Link to="/services/fine-finish" className="text-primary hover:underline">fine finish work</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Muskoka Winter Freeze-Thaw Resistance",
        description: "Huntsville cottages endure sub-zero temperatures and heavy snow pack. Exterior wood siding needs flexible alkyd-oil penetrating stains.",
        tag: "Muskoka Climate"
      },
      {
        title: "Timber Frame & Log Home Refinishing",
        description: "Hand-sanding and corn-cob/walnut blast cleaning for log homes and heavy timber structures on Peninsula and Fairy Lakes.",
        tag: "Log & Timber Care"
      },
      {
        title: "Pine Paneling Modernization",
        description: "Transforming dated interior amber pine walls into crisp, modern white cottage sanctuaries with shellac stain-blocking primers.",
        tag: "Interior Brightening"
      },
      {
        title: "Waterfront Boathouse & Dock Protection",
        description: "Applying marine-grade elastomeric paints and UV deck oils to structures directly over Lake Vernon and Mary Lake.",
        tag: "Marine Environment"
      }
    ],
    regionalPalettes: [
      {
        name: "Muskoka Timber & Granite",
        colors: [
          { name: "Muskoka Granite Grey", hex: "#5C6368" },
          { name: "Warm Pine Siding", hex: "#946A42" },
          { name: "Soft Lake Mist", hex: "#E8ECE9" },
          { name: "Deep Forest Pine", hex: "#223528" }
        ],
        description: "Echoes the natural rock, pine forests, and clear waters of Huntsville and Fairy Lake."
      },
      {
        name: "Deerhurst Resort Modern",
        colors: [
          { name: "Chalet Birch White", hex: "#F3EFE6" },
          { name: "Warm Sandstone", hex: "#D6C3B1" },
          { name: "Midnight Charcoal", hex: "#232528" },
          { name: "Warm Copper Accent", hex: "#B87042" }
        ],
        description: "Warm, sophisticated luxury palette for custom homes near Deerhurst and Hidden Valley."
      }
    ],
    neighborhoods: ["Fairy Lake Waterfront", "Peninsula Lake", "Lake Vernon Shoreline", "Mary Lake", "Deerhurst Resort Estates", "Hidden Valley", "Downtown Huntsville Historic District", "Port Sydney"],
    localServiceHighlights: [
      {
        title: "Muskoka Cottage Siding Staining",
        description: "Penetrating oil and hybrid stains for cedar shake, board-and-batten, and wood siding.",
        link: "/services/exterior",
        badge: "Muskoka Specialty"
      },
      {
        title: "Interior Pine Modernization",
        description: "Shellac primer and low-VOC painting to modernize dark pine ceilings and walls.",
        link: "/services/interior",
        badge: "Transformation"
      },
      {
        title: "Boathouse & Dock Refinishing",
        description: "Marine-durable elastomeric coatings for boathouses, docks, and lakeside decks.",
        link: "/services/decks",
        badge: "Waterfront"
      },
      {
        title: "Kitchen Cabinet Spray Refinishing",
        description: "Factory-grade polyurethane spray coating for cottage kitchens.",
        link: "/services/cabinetry",
        badge: "High Value"
      },
      {
        title: "Fine Finish Trim & Beams",
        description: "Spray finishing for timber beams, crown moulding, and interior doors.",
        link: "/services/fine-finish",
        badge: "Luxury Detail"
      }
    ],
    faqs: [
      { question: "How do you restore peeling or weathered cedar siding on Huntsville cottages?", answer: "We chemically wash the wood to kill mildew, pressure wash away dead fibers, power sand with 60-80 grit pads, and apply 2 coats of penetrating oil-alkyd or hybrid resin stain that won't peel." },
      { question: "Can you paint over dark knotty pine walls in Huntsville cottages?", answer: "Yes! Knotty pine bleeds yellow tannin resins if painted improperly. We apply 2 coats of B-I-N shellac stain-blocking primer before applying 2 topcoats of durable low-VOC interior paint." },
      { question: "What is the price range for painting a luxury cottage exterior in Huntsville?", answer: "Exterior staining and painting in Huntsville varies based on elevation, timber prep requirements, accessibility, and deck scope. Pine St. Painting is known for quality work and fair pricing tailored to each customer project." },
      { question: "Do you paint boathouses directly over water in Huntsville?", answer: "Yes, our team uses environmental containment barriers, floating staging, and marine-safe coatings specifically engineered for boathouses on Fairy Lake, Lake Vernon, and Mary Lake." },
      { question: "When is exterior cottage painting season in Huntsville?", answer: "Exterior staining and painting in Huntsville runs from mid-May through early October when night temperatures remain above freezing." },
      { question: "How long does deck staining last in Muskoka weather?", answer: "Because horizontal deck surfaces catch snow and ice, penetrating stains last 2 to 3 years before requiring a quick maintenance coat; vertical siding lasts 8 to 12 years." },
      { question: "Are your painters fully insured for working on steep Huntsville cottage roofs?", answer: "Yes, Pine St. Painting maintains $5M in liability insurance, full WSIB coverage, and certified Working at Heights credentials for all steep-slope and high-elevation work." },
      { question: "Can you work around our family's cottage rental schedule in Huntsville?", answer: "Yes! We frequently schedule work during spring/fall shoulder seasons or during open rental weeks to ensure zero impact on your summer vacation plans." },
      { question: "Do you provide free color samples on-site in Huntsville?", answer: "Yes, during our color consultation we brush actual paint/stain test patches on your exterior wood to see how the natural sunlight interacts with the pigment." },
      { question: "Do you offer cabinet spray refinishing for Huntsville cottage kitchens?", answer: "Yes, we remove doors to our dedicated spray shop and spray frames on-site, giving your cottage kitchen a factory-smooth finish in 5 days." }
    ]
  },
  "bracebridge": {
    id: "bracebridge",
    name: "Bracebridge",
    region: "Muskoka",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/87749d1a-43c9-4a0e-ba5b-a0f48c0d19b7.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/ff8d9326-dc20-4419-ad7f-41786fb99f5f.png",
    metaDescription: "Premium painting services in Bracebridge. Transforming Muskoka properties with expert interior, exterior, and cabinetry painting.",
    overview: "Bringing ultra-premium painting to the heart of Muskoka. Bracebridge homes and cottages trust Pine St. Painting for flawless, long-lasting results.",
    localContent: "From historic homes near the Bracebridge Falls to expansive lakefront estates on Lake Muskoka, we provide tailored painting solutions. Our rigorous preparation process and use of ultra-premium materials ensure that your property not only looks stunning but is fully protected against the demanding Muskoka climate.",
    keywords: ["Bracebridge painters", "house painting Bracebridge", "Muskoka painters", "cabinet refinishing Bracebridge", "exterior painters Bracebridge", "interior painting Bracebridge", "deck staining"],
    processDescription: "Our Bracebridge process focuses on meticulous detail and premium materials to ensure your property shines in the heart of Muskoka.",
    processSteps: [
      {
        title: "Setup",
        description: "Floors and furnishings are covered and a clear working route is set up through the house. Outside walls are washed and left to dry.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Damp at the base of the walls is dried out and treated before any decorating starts. Interior millwork is stripped where old paint has filled in the detail.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Paint is applied allowing for the cooler air in the Bracebridge river valley, which slows drying. Built-ins and trim are finished in a harder-wearing product than the walls.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Protection is lifted a section at a time so the house is never fully sheeted for long. Turning areas are kept clear for other trades.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We check every mitre and reveal, since good millwork is judged close up. Kitchen doors and fronts are brought up to match with <Link to="/services/cabinetry" className="text-primary hover:underline">cabinet refinishing</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Lake Muskoka Moisture & Winter Humidity",
        description: "Properties along the Muskoka River and Lake Muskoka face constant mist and heavy winter snowpacks requiring high-flexibility exterior sealants.",
        tag: "River & Lake Climate"
      },
      {
        title: "Craftsman & Timber Frame Fine Finishing",
        description: "Bracebridge residences feature extensive solid oak, cedar, and pine millwork that demands expert hand sanding and clear or stained varnish coatings.",
        tag: "Millwork Excellence"
      },
      {
        title: "Historic Downtown Plaster & Wood Casing",
        description: "Restoring 100-year-old homes near Bracebridge Falls with historical color palette matching and breathable elastomeric finishes.",
        tag: "Heritage Craft"
      },
      {
        title: "Custom Kitchen Cabinet Refinishing",
        description: "Spray refinishing for dark solid wood cottage cabinets into crisp, contemporary white or sage green polyurethane finishes.",
        tag: "Kitchen Refinishing"
      }
    ],
    regionalPalettes: [
      {
        name: "Bracebridge Falls Heritage",
        colors: [
          { name: "Muskoka River Stone", hex: "#626B66" },
          { name: "Warm Maple Sand", hex: "#E2D8C6" },
          { name: "Classic Deep Pine", hex: "#293A2C" },
          { name: "Vintage Cream Trim", hex: "#FAF6EE" }
        ],
        description: "Rich traditional shades celebrating Bracebridge's historic riverfront heritage."
      },
      {
        name: "Lake Muskoka Estate",
        colors: [
          { name: "Slate Waterfront", hex: "#3B4752" },
          { name: "Lakeside Sandstone", hex: "#D8CFBE" },
          { name: "Crisp Architectural White", hex: "#FFFFFF" },
          { name: "Smoked Bronze Accent", hex: "#2A2521" }
        ],
        description: "Sophisticated luxury tones for custom waterfront cottages on Lake Muskoka."
      }
    ],
    neighborhoods: ["Lake Muskoka Shoreline", "Downtown Historic District", "Muskoka River Corridor", "Milford Bay", "Beaumaris", "Falkenburg", "Clear Lake", "Bracebridge North"],
    localServiceHighlights: [
      {
        title: "Interior Home Painting",
        description: "Scuff-resistant, zero-VOC interior wall and ceiling painting for Bracebridge residences.",
        link: "/services/interior",
        badge: "Flawless Walls"
      },
      {
        title: "Wood Siding & Cedar Staining",
        description: "UV-blocking penetrating stains for Lake Muskoka timber siding and cedar shingles.",
        link: "/services/exterior",
        badge: "Wood Protection"
      },
      {
        title: "Cabinet Spray Painting",
        description: "Turn dark wood cabinets into modern factory-smooth masterpieces in 5 days.",
        link: "/services/cabinetry",
        badge: "Kitchen Transform"
      },
      {
        title: "Deck & Dock Restoration",
        description: "Deep wood stripping, pressure washing, and premium oil staining.",
        link: "/services/decks",
        badge: "Outdoor Living"
      },
      {
        title: "Fine Finish Trim & Doors",
        description: "HVLP spray finishing for interior doors, baseboards, and window casings.",
        link: "/services/fine-finish",
        badge: "Luxury Detail"
      }
    ],
    faqs: [
      { question: "How much does it cost to paint a home interior in Bracebridge?", answer: "Interior painting investment depends on your home's square footage, wall condition, and architectural detail. Pine St. Painting provides free consultations and transparent, fair pricing tailored to each customer project." },
      { question: "How do you protect exterior cedar siding from black mold and algae in Bracebridge?", answer: "We treat cedar siding with an eco-friendly anti-microbial soft-wash to kill mold spores in the wood pores, followed by power sanding and 2 coats of mildew-resistant penetrating stain." },
      { question: "Do you offer cabinet spray refinishing in Bracebridge?", answer: "Yes! We transport door and drawer fronts to our spray facility for polyurethane application, spraying cabinet frames in your home with full dust containment." },
      { question: "What is the best paint for historic century homes near Bracebridge Falls?", answer: "We use 100% acrylic breathable paints (like Benjamin Moore Aura and Regal Select) that adhere tightly while allowing older timber and plaster to breathe." },
      { question: "How long does a deck staining job last on Lake Muskoka?", answer: "With proper power washing, sanding, and 2 coats of penetrating oil stain, a deck on Lake Muskoka stays protected for 2 to 3 years on floor boards and 6+ years on vertical railings." },
      { question: "Are your painters licensed and insured in Bracebridge?", answer: "Yes, Pine St. Painting maintains $5M general liability insurance, active WSIB coverage, and certified height-safety training." },
      { question: "Can you match existing exterior stain colors on wood siding in Milford Bay?", answer: "Yes, we brush custom-blended stain swatches directly onto sample timber to ensure 100% color and sheen accuracy before full application." },
      { question: "How do you ensure zero paint fumes during interior painting in Bracebridge?", answer: "We exclusively specify zero-VOC interior paints that emit zero toxic off-gassing, leaving indoor air fresh and safe immediately." },
      { question: "Do you provide free written quotes in Bracebridge?", answer: "Yes, we visit your property in person, evaluate scope, and deliver a detailed fixed-price proposal within 24 hours." },
      { question: "Can you paint boathouses along the Muskoka River?", answer: "Yes, we specialize in boathouse and dock refinishing using water-resistant, marine-grade protective coatings." }
    ]
  },
  "gravenhurst": {
    id: "gravenhurst",
    name: "Gravenhurst",
    region: "Muskoka",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/8c18df47-1e02-4a66-87cd-6a82e0dabd68.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/78d28bc1-59cb-4ffd-8a74-a07a85d8c730.png",
    metaDescription: "Expert residential and cottage painting in Gravenhurst. Protecting the Gateway to Muskoka with premium, durable paint finishes.",
    overview: "Flawless painting services for Gravenhurst properties. We enhance the beauty and value of homes and boathouses at the Gateway to Muskoka.",
    localContent: "Gravenhurst's waterfront properties, including boathouses and historic cottages, require specialized coatings to resist moisture and sun damage. We are experts in marine-grade finishes and high-durability exterior paints. For interiors, we deliver the smooth, elegant finishes that define luxury Muskoka living.",
    keywords: ["Gravenhurst painters", "boathouse painting Muskoka", "cottage painters Gravenhurst", "exterior painting Gravenhurst", "deck staining Gravenhurst", "interior painting", "cabinet painting"],
    processDescription: "Our Gravenhurst painting process is engineered to protect waterfront properties while delivering an ultra-premium aesthetic.",
    processSteps: [
      {
        title: "Setup",
        description: "Work in Gravenhurst is booked for the open-water season when access and drying conditions are both better. Materials are staged where they won't block a shared lane.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Boathouse and dock timber is checked for rot at the waterline before any coating is quoted. Sound wood is sanded back to a clean, open surface.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Lakefront walls take constant spray and reflected light, so the finish is specified for that rather than a sheltered wall. Rooms in seasonal properties get a moisture-tolerant coating.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Nothing is rinsed or sanded into the lake, and all waste goes out by road. The site is left tidy at the end of each day.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We check the lake elevation last, since that is the one everybody actually sees. Docks and rails are covered under <Link to="/services/decks" className="text-primary hover:underline">deck restoration</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Gateway to Muskoka Waterfront Humidity",
        description: "Lake Kahshe and Lake Muskoka properties endure high summer moisture levels and ice accumulation. Requires water-repellent exterior primers.",
        tag: "Lakefront Defense"
      },
      {
        title: "Boathouse & Marine Structure Painting",
        description: "Boathouses directly over water need specialized marine-grade elastomeric paints and eco-friendly containment barriers.",
        tag: "Marine Painting"
      },
      {
        title: "Historic Steamship Era Architecture",
        description: "Preserving Victorian and Edwardian timber trim in Gravenhurst's historic core with hand prep and historical oil-alkyd primers.",
        tag: "Heritage Preservation"
      },
      {
        title: "Cottage Interior Pine Modernization",
        description: "Transforming dark pine paneling into light, airy coastal spaces with shellac stain-blocking technology.",
        tag: "Interior Brightening"
      }
    ],
    regionalPalettes: [
      {
        name: "Gateway Steamship Heritage",
        colors: [
          { name: "Segwun Mahogany", hex: "#5E3223" },
          { name: "Lake Kahshe Slate", hex: "#4A525A" },
          { name: "Warm Linen Siding", hex: "#ECE6D8" },
          { name: "Ivory Trim", hex: "#FAF8EE" }
        ],
        description: "Nods to Gravenhurst's rich steamship history on Lake Muskoka."
      },
      {
        name: "Lakeside Cottage Modern",
        colors: [
          { name: "Muskoka Granite", hex: "#6E7275" },
          { name: "Sandstone Beige", hex: "#DED6C4" },
          { name: "Pure White Casing", hex: "#FFFFFF" },
          { name: "Deep Navy Accent", hex: "#1B2A38" }
        ],
        description: "Clean, elegant coastal palette for modern cottage renovations."
      }
    ],
    neighborhoods: ["Lake Kahshe Waterfront", "Muskoka Bay Estates", "Downtown Gravenhurst Historic Core", "Gull Lake", "Kahshe Lake Road", "Severn River Shoreline", "Kilworthy", "Morinus"],
    localServiceHighlights: [
      {
        title: "Boathouse & Dock Spray Refinishing",
        description: "Marine-grade protective coatings for boathouses, docks, and waterfront decks.",
        link: "/services/decks",
        badge: "Marine Grade"
      },
      {
        title: "Exterior Cedar & Wood Staining",
        description: "Penetrating oil stains for board-and-batten and cedar cottage siding.",
        link: "/services/exterior",
        badge: "Essential"
      },
      {
        title: "Interior Cottage Repainting",
        description: "Zero-VOC, scuff-resistant interior wall and ceiling painting.",
        link: "/services/interior",
        badge: "Zero-VOC"
      },
      {
        title: "Kitchen Cabinet Spraying",
        description: "Factory-smooth spray refinishing for kitchen and bathroom cabinets.",
        link: "/services/cabinetry",
        badge: "Modernize"
      },
      {
        title: "Fine Finish Doors & Trim",
        description: "HVLP spray painting for solid wood interior doors and wainscoting.",
        link: "/services/fine-finish",
        badge: "Smooth Finish"
      }
    ],
    faqs: [
      { question: "How do you paint boathouses safely over Lake Muskoka or Kahshe Lake?", answer: "We deploy floating containment boom systems, tarps, and specialized low-spray marine coatings to ensure zero paint drips enter the water while providing maximum weatherproofing." },
      { question: "How much does it cost to paint a cottage in Gravenhurst?", answer: "Cottage painting and staining costs depend on surface condition, elevation, wood preparation, and deck scope. Pine St. Painting provides fair pricing for high-end work with a personalized quote for every project." },
      { question: "Can you paint over dark knotty pine inside Gravenhurst cottages?", answer: "Yes! We apply 2 coats of B-I-N shellac primer to seal in pine pitch and resin, followed by 2 coats of durable low-VOC interior paint for a bright white finish." },
      { question: "What exterior stain is best for cedar siding in Muskoka Bay Estates?", answer: "We recommend penetrating oil-alkyd or hybrid resin stains that soak deep into wood grain without forming a brittle surface film that can peel in winter." },
      { question: "How long does deck staining last in Gravenhurst?", answer: "Penetrating deck stains last 2 to 3 years on horizontal deck floors and 6+ years on vertical railings and spindles before needing a quick refresher coat." },
      { question: "Are your painters insured with WSIB in Gravenhurst?", answer: "Yes, Pine St. Painting maintains $5M in commercial liability coverage, active WSIB clearance, and height safety certifications for all team members." },
      { question: "Do you offer free written estimates in Gravenhurst?", answer: "Yes! We visit your property, evaluate surfaces, and deliver an itemized written quote with fixed pricing within 24 hours." },
      { question: "How long does cabinet spray refinishing take in Gravenhurst?", answer: "The complete cabinet refinishing process takes 5 days: doors are sprayed off-site in our studio and frames are sprayed on-site with full dust containment." },
      { question: "Can you match existing exterior stain colors on historic Gravenhurst cottages?", answer: "Yes, we brush custom stain samples directly onto your exterior timber to ensure a 100% match before full application." },
      { question: "Are your interior paints eco-friendly for Gravenhurst homes?", answer: "We exclusively specify zero-VOC and low-VOC paints from Benjamin Moore and Sherwin-Williams that contain zero toxic chemical odor." }
    ]
  },
  "waubaushene": {
    id: "waubaushene",
    name: "Waubaushene",
    region: "North Simcoe",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/13a26179-e47e-4bad-b3f9-874a4fb647ad.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/c09907e4-c942-48a9-a53a-fdd99f9be2ac.png",
    metaDescription: "Expert luxury painting in Waubaushene. Specializing in cottage, waterfront, and residential painting with premium finishes.",
    overview: "Premium painting services for Waubaushene properties. We deliver flawless, durable finishes tailored for waterfront homes and cottages.",
    localContent: "Situated on the shores of Georgian Bay, Waubaushene properties require specialized exterior coatings to withstand moisture and weather. Our team provides meticulous preparation and applies ultra-premium, marine-grade paints to protect your investment. Indoors, we create elegant spaces that reflect the beauty of the surrounding landscape.",
    keywords: ["Waubaushene painters", "cottage painting Waubaushene", "exterior painting Tay Township", "residential painters Waubaushene", "luxury painting", "deck staining", "interior painters"],
    processDescription: "Our Waubaushene painting process is specifically adapted to protect Georgian Bay waterfront properties with premium, lasting finishes.",
    processSteps: [
      {
        title: "Setup",
        description: "Furniture is moved clear and floors are covered before a brush is picked up. Exteriors are washed and given time to dry out fully.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Damp near ground level lifts paint first, so those lower courses are cut back further than they look like they need. On the Waubaushene shoreline the fascia and soffit are made good before the walls are touched.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Coats go on during the settled spells rather than being pushed through marginal weather. Interiors are finished in a durable paint suited to a place used hard in summer.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Materials leave by road and the shoreline approach is left clear. Window protection comes off the same day so the place looks lived in again.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We start our check at ground level, where shoreline problems show up first. Decking and outdoor timber are handled under <Link to="/services/decks" className="text-primary hover:underline">deck staining</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Georgian Bay Moisture & Moisture Vapor",
        description: "Direct exposure to Matchedash Bay brings fog, high wind, and humidity. Exterior wood requires breathable, water-shedding acrylic coatings.",
        tag: "Shoreline Defense"
      },
      {
        title: "Cottage Deck & Dock Restoration",
        description: "Outdoor decks in Waubaushene endure heavy ice accumulation in winter. We apply penetrating oil stains to prevent cracking and rot.",
        tag: "Deck Care"
      },
      {
        title: "Year-Round Home & Cottage Interior Repaints",
        description: "Brightening interior spaces with washable, zero-VOC low-sheen paints.",
        tag: "Interior Care"
      },
      {
        title: "Fine Finish Cabinet Spraying",
        description: "Refinishing tired cottage kitchen cabinets into smooth, factory-grade polyurethane finishes.",
        tag: "Cabinetry"
      }
    ],
    regionalPalettes: [
      {
        name: "Matchedash Bay Coastal",
        colors: [
          { name: "Bay Shore Grey", hex: "#525E62" },
          { name: "Sandstone Neutral", hex: "#E4DCB8" },
          { name: "Crisp Linen White", hex: "#F8F6EF" },
          { name: "Deep Pine Accent", hex: "#22352B" }
        ],
        description: "Coastal hues inspired by the tranquil waters of Matchedash Bay."
      },
      {
        name: "Tay Township Rustic Luxe",
        colors: [
          { name: "Warm Cedar", hex: "#8A5A3D" },
          { name: "Slate Rock", hex: "#42484D" },
          { name: "Soft Cashmere", hex: "#EFECE4" },
          { name: "Espresso Trim", hex: "#2B231E" }
        ],
        description: "Earthy tones for rustic cottages and contemporary waterfront homes."
      }
    ],
    neighborhoods: ["Matchedash Bay Shoreline", "Waubaushene Beach", "Tay Township Shore", "Victoria Harbour Corridor", "Fesserton", "Coldwater Road", "St. Sturgeon Bay"],
    localServiceHighlights: [
      {
        title: "Waterfront Exterior Siding Painting",
        description: "High-flexibility 100% acrylic exterior paints that withstand shoreline wind and humidity.",
        link: "/services/exterior",
        badge: "Weatherproof"
      },
      {
        title: "Deck & Dock Staining",
        description: "Deep oil-penetrating stains for decks, docks, and wooden staircases.",
        link: "/services/decks",
        badge: "Protection"
      },
      {
        title: "Interior Cottage Repainting",
        description: "Zero-VOC scuff-resistant wall and ceiling paints for cottage homes.",
        link: "/services/interior",
        badge: "Zero-VOC"
      },
      {
        title: "Kitchen Cabinet Spray Refinishing",
        description: "Transform cottage kitchen cabinets with factory polyurethane spray finish.",
        link: "/services/cabinetry",
        badge: "Refinish"
      },
      {
        title: "Fine Finish Doors & Trim",
        description: "HVLP spray painting for interior doors, window frames, and baseboards.",
        link: "/services/fine-finish",
        badge: "Precision"
      }
    ],
    faqs: [
      { question: "How do you protect exterior paint from peeling near Matchedash Bay in Waubaushene?", answer: "We power wash, sand, apply moisture-sealing primers, and finish with 100% acrylic latex or urethane-modified coatings that expand and contract without peeling." },
      { question: "What is the cost of painting a cottage exterior in Waubaushene?", answer: "Exterior cottage painting and staining depend on siding type, surface prep, and deck scope. Pine St. Painting delivers exceptional craftsmanship at fair pricing, backed by a free detailed consultation and quote." },
      { question: "Do you offer deck staining for shoreline properties in Tay Township?", answer: "Yes! We specialize in deep wood cleaning, power sanding, and penetrating stain application for decks, docks, and boardwalks." },
      { question: "Can you modernize dark wood interior paneling in Waubaushene cottages?", answer: "Yes, we seal wood knots with shellac primer before applying 2 coats of durable low-VOC interior paint for a bright, open feel." },
      { question: "How long does interior painting take for a 3-bedroom Waubaushene home?", answer: "Our professional painters complete standard 3-bedroom interiors (walls, ceilings, and trim) in 3 to 4 business days." },
      { question: "Are your painters fully insured in Waubaushene?", answer: "Yes, Pine St. Painting holds $5M general liability insurance and current WSIB coverage for all staff." },
      { question: "Do you provide free estimates in Waubaushene and Tay Township?", answer: "Yes, we offer zero-cost, no-obligation written quotes detailing prep steps, paint specifications, and fixed pricing." },
      { question: "What paint brands do you use for Waubaushene waterfront homes?", answer: "We specify top-tier paints from Benjamin Moore (Regal Select, Aura, Element Guard) and Sherwin-Williams (Emerald, Duration)." },
      { question: "Can cabinet spray refinishing be done on cottage kitchens?", answer: "Yes! We spray doors in our shop and frames on-site, delivering a brand-new factory look in 5 days." },
      { question: "How do I maintain exterior stained wood near Georgian Bay?", answer: "An annual soft-wash removes dirt and pollen; a thin maintenance topcoat every 2-3 years keeps wood protected from rot." }
    ]
  },
  "midland": {
    id: "midland",
    name: "Midland",
    region: "North Simcoe",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/b85f8fd3-b128-4969-9c68-f058b073537b.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/d93ce7d1-49e1-421c-b612-afc4e328de45.png",
    metaDescription: "Top-rated residential and commercial painting in Midland, Ontario. Providing flawless interior, exterior, and fine finish painting.",
    overview: "Midland's premier choice for luxury painting. From historic downtown homes to modern waterfront properties, we deliver uncompromising quality.",
    localContent: "Midland's unique blend of heritage homes and new developments demands versatile painting expertise. We offer specialized services ranging from delicate historic restorations to modern cabinet refinishing. Our use of premium materials ensures your Midland property looks immaculate and is protected against the elements.",
    keywords: ["Midland Ontario painters", "residential painting Midland", "cabinet refinishing Midland", "historic home painters", "commercial painting Midland", "exterior painting", "interior painters"],
    processDescription: "Our Midland painting process marries traditional craftsmanship with modern, ultra-premium coatings for flawless results.",
    processSteps: [
      {
        title: "Setup",
        description: "Work on Midland's main street is scheduled around opening hours so trading carries on. In homes, rooms are phased so part of the house always stays usable.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Older masonry and timber near the harbour hold damp, so those areas are dried and stabilised first. Heritage detail is repaired in profile rather than filled flat.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Coats are timed against the wind, which carries damp air a fair way inland here. Long walls are cut and rolled in a single pass to keep the sheen even.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Frontages are swept and cleared before the working day ends. Equipment is stored off the street overnight.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We sign off with you one elevation at a time, checking the detail at eye level. Retail and office work is quoted through <Link to="/services/commercial" className="text-primary hover:underline">commercial painting</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Georgian Bay Lakefront Weatherproofing",
        description: "Midland's harbour exposure brings high humidity and winter frost. Exterior wood and brick need breathable, high-adhesion coatings.",
        tag: "Weatherproofing"
      },
      {
        title: "Heritage Home Plaster & Casing Restoration",
        description: "Historic Victorian residences in Downtown Midland feature original lath-and-plaster requiring specialized skim coating and historical primers.",
        tag: "Heritage Craft"
      },
      {
        title: "Suburban Home Interior Repainting",
        description: "Durable, scuff-resistant low-VOC paints for busy family homes in Midland's residential subdivisions.",
        tag: "Interior Care"
      },
      {
        title: "Commercial & Retail Space Refinishing",
        description: "Flexible off-hours painting for Midland downtown boutiques, offices, and commercial properties.",
        tag: "Commercial"
      }
    ],
    regionalPalettes: [
      {
        name: "Midland Harbour Heritage",
        colors: [
          { name: "Harbour Slate Blue", hex: "#3C4B59" },
          { name: "Heritage Warm Sand", hex: "#E5DDD0" },
          { name: "Ivory Linen Trim", hex: "#FAF8EE" },
          { name: "Deep Cedar Accent", hex: "#7A503B" }
        ],
        description: "Classic coastal shades celebrating Midland's historic waterfront and downtown core."
      },
      {
        name: "Georgian Bay Contemporary",
        colors: [
          { name: "Modern Pewter", hex: "#63696E" },
          { name: "Warm Cashmere", hex: "#EFECE3" },
          { name: "Pure Bright White", hex: "#FFFFFF" },
          { name: "Charcoal Trim", hex: "#282A2E" }
        ],
        description: "Sleek, modern contrasts for contemporary family homes and custom builds."
      }
    ],
    neighborhoods: ["Downtown Midland Historic District", "Midland Point", "Mundars Bay", "Sunnyside", "Little Lake Corridor", "Midland Harbour Front", "Yonge Street Residential", "Dominion Park"],
    localServiceHighlights: [
      {
        title: "Interior Home Painting",
        description: "Scuff-resistant, zero-VOC interior wall and ceiling painting for Midland residences.",
        link: "/services/interior",
        badge: "Popular"
      },
      {
        title: "Kitchen Cabinet Spray Refinishing",
        description: "Turn dark wood cabinets into factory-smooth white or custom colored units.",
        link: "/services/cabinetry",
        badge: "High ROI"
      },
      {
        title: "Heritage Exterior Painting",
        description: "Hand scraping, priming, and weather-proof painting for historic Midland homes.",
        link: "/services/exterior",
        badge: "Heritage"
      },
      {
        title: "Commercial Office & Retail Painting",
        description: "Off-hours painting for Midland storefronts, medical offices, and corporate spaces.",
        link: "/services/commercial",
        badge: "Commercial"
      },
      {
        title: "Fine Finish Doors & Trim",
        description: "HVLP spray painting for baseboards, crown moulding, and interior doors.",
        link: "/services/fine-finish",
        badge: "Smooth"
      }
    ],
    faqs: [
      { question: "How much does it cost to paint an interior home in Midland?", answer: "Every interior project in Midland is unique based on layout, wall condition, and trim detail. Pine St. Painting is known for quality work and fair pricing, providing free itemized proposals for every customer." },
      { question: "How do you restore plaster walls in historic Downtown Midland homes?", answer: "We repair plaster cracks using mesh tape, apply skim coats of lightweight joint compound, sand with HEPA dust extraction, and prime with breathable alkali-resistant primer." },
      { question: "Can you paint vinyl or aluminum siding on Midland homes?", answer: "Yes! We spray or roll vinyl-safe exterior acrylic paints formulated to expand and contract without warping or peeling under intense summer sun." },
      { question: "How long does kitchen cabinet spray painting take in Midland?", answer: "Our process takes 5 business days: doors are removed on Monday to spray in our controlled spray shop and reinstalled on Friday in your Midland home." },
      { question: "Do you offer commercial painting in Midland?", answer: "Yes, Pine St. Painting provides flexible evening and weekend commercial painting for retail shops, offices, and medical clinics across Midland." },
      { question: "Are your painters fully insured in Midland?", answer: "Yes, we carry $5M in general liability insurance and current WSIB clearance certificates for all team members." },
      { question: "What exterior paint brand do you recommend for Midland homes?", answer: "We specify top-tier 100% acrylic exterior paints like Benjamin Moore Regal Select Exterior or Sherwin-Williams Duration for maximum weather resistance." },
      { question: "Do you offer free written estimates in Midland?", answer: "Yes, we visit your home in person, inspect all surfaces, and email a detailed written proposal within 24 hours." },
      { question: "How do you keep my Midland home clean during interior painting?", answer: "We mask floors with heavy builder paper and drop cloths, wrap furniture in plastic, seal off doorways with zip-walls, and vacuum daily." },
      { question: "Can you match historical paint colors in Midland?", answer: "Yes, we use digital color scanners to precisely match existing historic trim, siding, and plaster paint colors." }
    ]
  },
  "penetanguishene": {
    id: "penetanguishene",
    name: "Penetanguishene",
    region: "North Simcoe",
    heroImage: "https://vibe.filesafe.space/1782173157380806648/assets/fbf100d6-92d4-438a-b3a8-3d7a9ca2a096.png",
    contentImage: "https://vibe.filesafe.space/1782173157380806648/assets/e6b0945c-1307-4a9d-a1d9-bdccbbec8938.png",
    metaDescription: "Expert painting services in Penetanguishene. Enhancing the beauty of historic and waterfront homes with premium paints and craftsmanship.",
    overview: "Elevating homes in Penetanguishene with precision painting. We bring luxury finishes and meticulous attention to detail to every project.",
    localContent: "Penetanguishene's rich history and stunning waterfront location require specialized painting solutions. We understand the local climate challenges and use ultra-premium, weather-resistant coatings for exteriors. Inside, our fine finish painting transforms your spaces with elegance and durability.",
    keywords: ["Penetanguishene painters", "interior painting Penetang", "heritage home painting", "waterfront painters", "exterior painting Penetanguishene", "cabinet painters", "deck staining"],
    processDescription: "Our Penetanguishene process is designed to deliver resilient, beautiful finishes that protect against waterfront weather and enhance historic charm.",
    processSteps: [
      {
        title: "Setup",
        description: "Access is agreed in advance where frontages are tight, and floors and furniture are covered inside. Exterior walls are washed and left to dry.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/0d7a06f0-6a05-4755-9d52-edbf82907d20.jpg"
      },
      {
        title: "Preparation",
        description: "Older homes here carry generations of paint, so adhesion is tested before deciding whether to bond over it or take it back. Loose material is removed to a sound edge.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/e1d1a0fa-8596-431e-9c19-1ef020b5b433.jpg"
      },
      {
        title: "Painting",
        description: "Recoat times allow for the humidity off Penetanguishene harbour so the paint hardens properly. Colours are chosen to hold up in the cooler north light these rooms get.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/f101b553-c4ab-412e-bf0a-0aa9e9a848ed.jpg"
      },
      {
        title: "Clean Up",
        description: "Frontages are left clear and tidy each evening out of respect for the neighbours. Waste is bagged and removed rather than stored on site.",
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/cbb0d77c-97db-4369-a4ae-40e6abc98177.jpg"
      },
      {
        title: "Inspection",
        description: <>We check the finish in the flat light off the bay, which shows up anything uneven. Rooms inside are brought to the same standard with <Link to="/services/interior" className="text-primary hover:underline">interior painting</Link>.</>,
        image: "https://vibe.filesafe.space/1782173157380806648/attachments/21f757f4-672b-4ada-925f-7f65fb650542.jpg"
      }
    ],
    climateArchitecturalDynamics: [
      {
        title: "Waterfront Weathering & Moisture Protection",
        description: "Penetang Harbour properties face constant lake humidity and freezing winds. Exterior paint must feature high elasticity and breathability.",
        tag: "Harbour Climate"
      },
      {
        title: "Georgian & Victorian Historic Restoration",
        description: "Restoring 19th-century timber casings, wainscoting, and plaster walls with specialized historic primers.",
        tag: "Heritage Craft"
      },
      {
        title: "Deck & Dock Penetrating Stain Protection",
        description: "Pressure washing, sanding, and penetrating oil staining for waterfront decks along Penetang Harbour.",
        tag: "Deck Care"
      },
      {
        title: "Cabinet Spray Refinishing",
        description: "Transforming kitchen cabinets into factory-smooth white or sage green polyurethane finishes.",
        tag: "Cabinetry"
      }
    ],
    regionalPalettes: [
      {
        name: "Penetang Harbour Heritage",
        colors: [
          { name: "Harbour Navy", hex: "#223343" },
          { name: "Historic Linen", hex: "#E8E2D1" },
          { name: "Warm Cream Casing", hex: "#FAF7EE" },
          { name: "Deep Cedar Accent", hex: "#7A503C" }
        ],
        description: "Classic nautical palette celebrating Penetanguishene's rich naval and lumber history."
      },
      {
        name: "Waterfront Estate Modern",
        colors: [
          { name: "Pewter Slate", hex: "#565D63" },
          { name: "Sandstone Neutral", hex: "#DFD8C7" },
          { name: "Crisp Architectural White", hex: "#FFFFFF" },
          { name: "Charcoal Bronze", hex: "#28292C" }
        ],
        description: "Sleek, modern neutrals designed for waterfront estates along Main Street and Fox Street."
      }
    ],
    neighborhoods: ["Downtown Penetang Historic Core", "Penetang Harbour Waterfront", "Fox Street Corridor", "Main Street Historic Homes", "Georgian Bay Shoreline", "Fuller Heights", "Beckwith Street"],
    localServiceHighlights: [
      {
        title: "Interior Home Painting",
        description: "Scuff-resistant, zero-VOC interior wall and ceiling painting for Penetanguishene residences.",
        link: "/services/interior",
        badge: "Flawless"
      },
      {
        title: "Heritage Exterior Painting",
        description: "Hand scraping, priming, and weather-proof painting for historic Penetanguishene homes.",
        link: "/services/exterior",
        badge: "Heritage"
      },
      {
        title: "Deck & Dock Wood Restoration",
        description: "Power washing, sanding, and penetrating oil staining for decks and docks.",
        link: "/services/decks",
        badge: "Waterfront"
      },
      {
        title: "Kitchen Cabinet Spray Refinishing",
        description: "Factory-grade polyurethane spray coating for kitchen cabinets.",
        link: "/services/cabinetry",
        badge: "Refinish"
      },
      {
        title: "Fine Finish Doors & Trim",
        description: "HVLP spray painting for interior doors, crown moulding, and baseboards.",
        link: "/services/fine-finish",
        badge: "Smooth"
      }
    ],
    faqs: [
      { question: "How do you protect waterfront homes from peeling paint in Penetanguishene?", answer: "We power wash away salt and dirt, scrape failing paint down to sound substrate, apply moisture-blocking primers, and finish with 100% acrylic latex topcoats." },
      { question: "How much does it cost to paint a home interior in Penetanguishene?", answer: "Interior house painting in Penetanguishene depends on room layout, home size, and trim scope. Pine St. Painting delivers premium finishes at fair, transparent pricing, with free consultations and quotes for every project." },
      { question: "Do you offer historic color matching for older Penetanguishene homes?", answer: "Yes! We use digital color matching to replicate original historic shades from Benjamin Moore and Sherwin-Williams." },
      { question: "How long does deck staining last in Penetanguishene?", answer: "Penetrating oil stains last 2 to 3 years on deck floors and 6+ years on vertical spindles before requiring a quick touch-up." },
      { question: "Are your painters fully insured in Penetanguishene?", answer: "Yes, Pine St. Painting maintains $5M in general liability insurance and active WSIB clearance." },
      { question: "Can cabinet spray refinishing be done in 5 days in Penetanguishene?", answer: "Yes, doors are sprayed in our shop and frames are sprayed on-site with full dust containment, completing the project in 5 business days." },
      { question: "Are your interior paints low-VOC and safe for families in Penetanguishene?", answer: "We exclusively specify zero-VOC and low-VOC paints that leave zero harsh chemical odors inside your home." },
      { question: "Do you offer free written estimates in Penetanguishene?", answer: "Yes, we visit your home, inspect all surfaces, and deliver a comprehensive written quote within 24 hours." },
      { question: "How do you prepare plaster walls in older Penetanguishene homes?", answer: "We skim coat cracked plaster, sand with HEPA dust extraction, and apply alkali-resistant primers for a smooth, new-wall finish." },
      { question: "Can you paint exterior brick or stucco on Penetanguishene residences?", answer: "Yes, we use breathable elastomeric and mineral coatings that bond to masonry without trapping moisture." }
    ]
  }
};
