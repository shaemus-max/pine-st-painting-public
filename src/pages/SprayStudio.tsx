import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProcessSection } from "@/components/ProcessSection";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SEO } from "@/seo/SEO";

const SprayStudio = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="w-full">
      <SEO
        title="Spray Studio | Factory-Quality Sprayed Finishes | Pine St. Painting"
        description="Pine St. Paintshop's dedicated spray studio delivers factory-quality sprayed finishes on cabinetry, doors and millwork — off-site and dust-free."
        image="https://vibe.filesafe.space/1782173157380806648/assets/91151031-e842-4741-a707-1ff4beae84eb.png"
      />
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#0d0d0d]">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high"
            src="https://vibe.filesafe.space/1782173157380806648/assets/91151031-e842-4741-a707-1ff4beae84eb.png"
            alt="Fine Finish Spray Studio"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container relative z-10 px-4 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-block border border-primary/30 px-4 py-1.5 mb-8 rounded-full text-primary tracking-widest uppercase text-sm font-medium bg-black/50 backdrop-blur-sm">
              Launching September 1, 2026
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
              Pine St. Paintshop <br/>
              <span className="text-primary italic">Spray Studio</span>
            </h1>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              We are expanding our commitment to flawless finishes with a dedicated, state-of-the-art spray studio. Experience factory-grade perfection for cabinetry, millwork, and furniture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-none cursor-pointer">
                    Pre-book and save 15% off your project!
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[550px] bg-background border-border rounded-none">
                  <DialogHeader>
                    <DialogTitle className="text-3xl font-serif text-foreground">Secure Your Spot</DialogTitle>
                    <DialogDescription className="text-base text-muted-foreground pt-2">
                      Be among the first to experience our new Fine Finish Spray Studio. Pre-book your cabinetry or millwork project today and lock in a <span className="text-primary font-medium">15% discount</span>.
                    </DialogDescription>
                  </DialogHeader>
                  <form className="space-y-6 mt-4" id="spray-studio-prebook-form">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" name="firstName" placeholder="John" className="rounded-none bg-card border-border" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" name="lastName" placeholder="Doe" className="rounded-none bg-card border-border" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="john@example.com" className="rounded-none bg-card border-border" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" className="rounded-none bg-card border-border" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="project">Project Details</Label>
                      <Textarea
                        id="project"
                        name="project"
                        placeholder="Tell us about your project (e.g., Kitchen cabinets, built-in bookshelves)..."
                        className="min-h-[100px] rounded-none bg-card border-border"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="promo">Promo Code</Label>
                      <Input id="promo" name="promo" defaultValue="spraystudio15" readOnly className="rounded-none bg-muted text-muted-foreground font-mono font-medium border-border" />
                    </div>
                    <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none text-lg py-6">
                      Claim My 15% Off
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Elevating the Standard of Finish</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            While we've always delivered exceptional fine finish work on-site, our new dedicated spray studio allows us to achieve true factory-grade perfection in a completely controlled environment.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From custom kitchen cabinetry to heritage doors and bespoke millwork, our climate-controlled, dust-free facility will feature state-of-the-art ventilation and drying racks, ensuring every piece receives the flawless, durable finish it deserves.
          </p>
        </div>
      </section>

      {/* Fenelon Falls Promotion Section */}
      <section className="py-24 bg-[#0d0d0d] relative overflow-hidden border-t border-primary/20">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[url('https://vibe.filesafe.space/1782173157380806648/assets/1f51a75a-a4ee-4dc6-bcd9-baba47f10e51.png')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d] via-transparent to-[#0d0d0d]"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <div className="inline-block border border-primary/30 px-4 py-1.5 mb-8 rounded-full text-primary tracking-widest uppercase text-sm font-medium bg-black/50 backdrop-blur-sm">
            Community Initiative
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8">
            A Special Welcome to <span className="text-primary italic">Fenelon Falls</span>
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed">
              Starting September 1, 2026, Pine St. Painting is proud to officially expand our premium residential painting and fine finish services to the beautiful community of Fenelon Falls.
            </p>
            <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed">
              As a commitment to our new neighbors, we are offering an exclusive welcome initiative: <strong className="text-primary font-medium">15% off all painting projects</strong>—whether it's a full exterior restoration, an interior refresh, or custom cabinetry in our new spray studio. This offer is valid for all Fenelon Falls residents who pre-book, and applies to all projects scheduled throughout the month of September.
            </p>
            <p className="text-lg text-white/70 font-light leading-relaxed italic pt-4 border-t border-white/10">
              "We believe in building lasting relationships through uncompromising quality, honest communication, and true craftsmanship. We look forward to bringing our standard of excellence to your home."
            </p>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-7 rounded-none cursor-pointer">
                  Claim Your 15% Off
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[550px] bg-background border-border rounded-none">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-serif text-foreground">Fenelon Falls Welcome Offer</DialogTitle>
                  <DialogDescription className="text-base text-muted-foreground pt-2">
                    Pre-book your painting project in Fenelon Falls today and lock in a <span className="text-primary font-medium">15% discount</span> for any project scheduled in September.
                  </DialogDescription>
                </DialogHeader>
                <form className="space-y-6 mt-4" id="fenelon-falls-promo-form">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ff-firstName">First Name</Label>
                      <Input id="ff-firstName" name="firstName" placeholder="John" className="rounded-none bg-card border-border" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ff-lastName">Last Name</Label>
                      <Input id="ff-lastName" name="lastName" placeholder="Doe" className="rounded-none bg-card border-border" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ff-email">Email</Label>
                      <Input id="ff-email" name="email" type="email" placeholder="john@example.com" className="rounded-none bg-card border-border" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ff-phone">Phone</Label>
                      <Input id="ff-phone" name="phone" type="tel" placeholder="(555) 123-4567" className="rounded-none bg-card border-border" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ff-project">Project Details</Label>
                    <Textarea
                      id="ff-project"
                      name="project"
                      placeholder="Tell us about your project (e.g., Interior painting, exterior deck, kitchen cabinets)..."
                      className="min-h-[100px] rounded-none bg-card border-border"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ff-promo">Promo Code</Label>
                    <Input id="ff-promo" name="promo" defaultValue="FENELON15" readOnly className="rounded-none bg-muted text-muted-foreground font-mono font-medium border-border" />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none text-lg py-6">
                    Claim My 15% Off
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <span className="text-white/50">or</span>
            <a href="tel:9059957015" className="text-xl text-white hover:text-primary transition-colors font-medium tracking-wide flex items-center">
              Call 905-995-7015
            </a>
          </div>
        </div>
      </section>

      <ProcessSection
        title="The Studio Process"
        description="A glimpse into how our new facility will transform your cabinetry and millwork."
        steps={[
          {
            title: "Careful Removal",
            description: "Doors, drawer fronts, and hardware are meticulously cataloged and safely transported to our studio facility.",
            image: "https://vibe.filesafe.space/1782173157380806648/assets/c3089d72-79a1-40bc-9be1-e16fa0214ff6.png"
          },
          {
            title: "Studio Preparation",
            description: "Surfaces undergo rigorous degreasing, dustless sanding, and defect repair in our dedicated prep zone.",
            image: "https://vibe.filesafe.space/1782173157380806648/assets/620826fc-2613-4678-8a69-be1c8fbf0aa6.png"
          },
          {
            title: "Controlled Application",
            description: "Premium industrial coatings are applied in our dust-free spray booth, achieving a flawless, glass-like finish.",
            image: "https://vibe.filesafe.space/1782173157380806648/assets/43fc911c-b2ad-4500-9161-2ebb86ef3df7.png"
          },
          {
            title: "Curing & Inspection",
            description: "Pieces are racked in a climate-controlled drying area to properly cure before passing our strict quality inspection.",
            image: "https://vibe.filesafe.space/1782173157380806648/assets/cfcd28ca-2bda-4ddf-a398-3a01385ba2b3.png"
          }
        ]}
      />
    </div>
  );
};

export default SprayStudio;
