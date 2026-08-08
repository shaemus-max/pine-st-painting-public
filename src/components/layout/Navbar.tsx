import { Link } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { imgAttrs, SIZES } from "@/lib/images";

const servicesList = [
  { title: "Interior Painting", href: "/services/interior", description: "Flawless finishes for walls, ceilings, and trim." },
  { title: "Exterior Painting", href: "/services/exterior", description: "Durable, weather-resistant exterior coatings." },
  { title: "Fine Finish Painting", href: "/services/fine-finish", description: "Meticulous work on wainscoting and crown molding." },
  { title: "Cabinetry, Built-Ins & Millwork", href: "/services/cabinetry", description: "Factory-like finishes for kitchen and bath cabinets." },
  { title: "Decks, Staining & Wood Restoration", href: "/services/decks", description: "Protect and beautify your outdoor living spaces." },
  { title: "Commercial & Specialty Projects", href: "/services/commercial", description: "Premium commercial painting tailored for luxury spaces." },
];

const regions = [
  {
    name: "Southern Georgian Bay",
    cities: [
      { name: "Collingwood", href: "/areas/collingwood" },
      { name: "The Blue Mountains", href: "/areas/blue-mountains" },
      { name: "Wasaga Beach", href: "/areas/wasaga-beach" },
    ]
  },
  {
    name: "Simcoe County",
    cities: [
      { name: "Barrie", href: "/areas/barrie" },
      { name: "Orillia", href: "/areas/orillia" },
    ]
  },
  {
    name: "North Simcoe",
    cities: [
      { name: "Midland", href: "/areas/midland" },
      { name: "Penetanguishene", href: "/areas/penetanguishene" },
      { name: "Waubaushene", href: "/areas/waubaushene" },
    ]
  },
  {
    name: "Muskoka",
    cities: [
      { name: "Huntsville", href: "/areas/huntsville" },
      { name: "Bracebridge", href: "/areas/bracebridge" },
      { name: "Gravenhurst", href: "/areas/gravenhurst" },
    ]
  }
];

const portfolioList = [
  { title: "Project Gallery", href: "/gallery", description: "A curated collection of our finest transformations." },
  { title: "Work in Action", href: "/videos", description: "Cinematic timelapses and project highlight videos." },
];

const insightsList = [
  { title: "Insights & Inspiration", href: "/insights", description: "Design trends, expert advice, and the art of fine painting." },
  { title: "How to Choose a Paint Finish", href: "/insights/paint-finish", description: "A comprehensive guide to understanding and selecting paint sheens." },
  { title: "The Ultimate Guide to Paint Types", href: "/insights/paint-types", description: "Learn the difference between latex, oil, hybrid, and specialty coatings." },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const [mobileInsightsOpen, setMobileInsightsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-32">
          {/* Logo - Left */}
          <div className="flex-shrink-0 xl:flex-1">
            <Link to="/" className="flex items-center relative group">
              <img loading="lazy"
                src="/images/a6bfeed4-22d4-43f7-a750-35c409be9ae7.webp"
                {...imgAttrs("/images/a6bfeed4-22d4-43f7-a750-35c409be9ae7.webp", SIZES.logo)}
                alt="Pine St. Painting"
                className="relative z-10 h-20 md:h-28 w-auto object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
          </div>

          {/* Navigation - Centered */}
          <div className="hidden xl:flex justify-center">
            <div className="flex items-center space-x-2">
              <Link to="/" className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider px-2 py-2">
                Home
              </Link>

              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent text-white hover:text-primary focus:text-white focus:hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider data-[state=open]:bg-transparent data-[active]:bg-transparent data-[state=open]:text-white data-[active]:text-white px-2">
                      Services
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-black/95 backdrop-blur-md border border-white/10 shadow-2xl">
                        <li className="row-span-3">
                          <NavigationMenuLink asChild>
                            <Link
                              className="flex h-full w-full select-none flex-col justify-end rounded-none p-6 no-underline outline-none focus:shadow-md relative overflow-hidden group z-0"
                              to="/services"
                            >
                              <img loading="lazy" src="/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp"
          {...imgAttrs("/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp", SIZES.full)} alt="Services" className="absolute inset-0 w-full h-full object-cover -z-20 group-hover:scale-105 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/80 -z-10" />
                              <div className="mb-2 mt-4 text-lg font-serif text-white">
                                All Services
                              </div>
                              <p className="text-sm leading-tight text-white/80">
                                Explore our comprehensive, ultra-premium painting solutions.
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        {servicesList.map((service) => (
                          <li key={service.title}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={service.href}
                                className="block select-none space-y-1 rounded-none p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5 hover:text-primary focus:bg-white/5 focus:text-primary"
                              >
                                <div className="text-sm font-medium leading-none text-primary">{service.title}</div>
                                <p className="line-clamp-2 text-sm leading-snug text-white/60">
                                  {service.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent text-white hover:text-primary focus:text-white focus:hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider data-[state=open]:bg-transparent data-[active]:bg-transparent data-[state=open]:text-white data-[active]:text-white px-2">
                      Service Areas
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-6 md:w-[600px] md:grid-cols-3 lg:w-[800px] bg-black/95 backdrop-blur-md border border-white/10 shadow-2xl">
                         <li className="row-span-3">
                          <NavigationMenuLink asChild>
                            <Link
                              className="flex h-full w-full select-none flex-col justify-end rounded-none p-6 no-underline outline-none focus:shadow-md relative overflow-hidden group z-0"
                              to="/areas"
                            >
                              <img loading="lazy" src="/images/34145292-7a7b-440b-a0b3-5816c43b52ad.webp"
          {...imgAttrs("/images/34145292-7a7b-440b-a0b3-5816c43b52ad.webp", SIZES.full)} alt="Areas" className="absolute inset-0 w-full h-full object-cover -z-20 group-hover:scale-105 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/80 -z-10" />
                              <div className="mb-2 mt-4 text-lg font-serif text-white">
                                Coverage Map
                              </div>
                              <p className="text-sm leading-tight text-white/80">
                                Bringing luxury painting to Ontario's finest regions.
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        <li className="md:col-span-2 grid grid-cols-2 gap-4">
                          {regions.map((region) => (
                            <div key={region.name} className="space-y-2 mb-2">
                              <h4 className="font-serif text-sm text-primary uppercase tracking-wider">{region.name}</h4>
                              <ul className="space-y-1">
                                {region.cities.map((city) => (
                                  <li key={city.name}>
                                    <NavigationMenuLink asChild>
                                        <Link to={city.href} className="block select-none py-1 text-sm text-white/60 hover:text-primary transition-colors">
                                        {city.name}
                                      </Link>
                                    </NavigationMenuLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent text-white hover:text-primary focus:text-white focus:hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider data-[state=open]:bg-transparent data-[active]:bg-transparent data-[state=open]:text-white data-[active]:text-white px-2">
                      Portfolio
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] md:grid-cols-2 bg-black/95 backdrop-blur-md border border-white/10 shadow-2xl">
                         <li className="row-span-3">
                          <NavigationMenuLink asChild>
                            <Link
                              className="flex h-full w-full select-none flex-col justify-end rounded-none p-6 no-underline outline-none focus:shadow-md relative overflow-hidden group z-0"
                              to="/gallery"
                            >
                              <img loading="lazy" src="/images/2ffce5be-6e9c-4132-9b67-1341c9a4f94d.webp"
          {...imgAttrs("/images/2ffce5be-6e9c-4132-9b67-1341c9a4f94d.webp", SIZES.full)} alt="Portfolio" className="absolute inset-0 w-full h-full object-cover -z-20 group-hover:scale-105 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/80 -z-10" />
                              <div className="mb-2 mt-4 text-lg font-serif text-white">
                                Our Work
                              </div>
                              <p className="text-sm leading-tight text-white/80">
                                Witness the Pine St. transformation in detail.
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        {portfolioList.map((item) => (
                          <li key={item.title}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={item.href}
                                className="block select-none space-y-1 rounded-none p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5 hover:text-primary focus:bg-white/5 focus:text-primary"
                              >
                                <div className="text-sm font-medium leading-none text-primary">{item.title}</div>
                                <p className="line-clamp-2 text-sm leading-snug text-white/60">
                                  {item.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <Link to="/design-studio" className="text-white hover:text-primary transition-colors text-[13px] font-medium uppercase tracking-wider px-2 py-1 text-center leading-tight flex flex-col justify-center">
                <span>Design</span>
                <span>Studio</span>
              </Link>

              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent text-white hover:text-primary focus:text-white focus:hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider data-[state=open]:bg-transparent data-[active]:bg-transparent data-[state=open]:text-white data-[active]:text-white px-2">
                      Insights
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] md:grid-cols-2 bg-black/95 backdrop-blur-md border border-white/10 shadow-2xl">
                         <li className="row-span-3">
                          <NavigationMenuLink asChild>
                            <Link
                              className="flex h-full w-full select-none flex-col justify-end rounded-none p-6 no-underline outline-none focus:shadow-md relative overflow-hidden group z-0"
                              to="/insights"
                            >
                              <img loading="lazy" src="/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp"
          {...imgAttrs("/images/047f81f0-a329-44d6-97e0-040d2393fdec.webp", SIZES.full)} alt="Insights" className="absolute inset-0 w-full h-full object-cover -z-20 group-hover:scale-105 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/80 -z-10" />
                              <div className="mb-2 mt-4 text-lg font-serif text-white">
                                Expert Advice
                              </div>
                              <p className="text-sm leading-tight text-white/80">
                                Curated guides and inspiration for your next project.
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        {insightsList.map((item) => (
                          <li key={item.title}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={item.href}
                                className="block select-none space-y-1 rounded-none p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5 hover:text-primary focus:bg-white/5 focus:text-primary"
                              >
                                <div className="text-sm font-medium leading-none text-primary">{item.title}</div>
                                <p className="line-clamp-2 text-sm leading-snug text-white/60">
                                  {item.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <Link to="/about" className="text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider px-2 py-2">
                About
              </Link>
            </div>
          </div>

          {/* Contact - Right */}
          <div className="hidden xl:flex items-center justify-end xl:flex-1 space-x-6">
            <a href="tel:9059957015" className="flex items-center text-white hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider whitespace-nowrap">
              <Phone className="w-4 h-4 mr-2" />
              905 995 7015
            </a>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-6">
              <Link to="/contact">Get a Quote</Link>
            </Button>
          </div>

          <div className="xl:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div id="mobile-navigation" className="xl:hidden border-b border-white/10 bg-black/95 backdrop-blur-md h-screen overflow-y-auto pb-32">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link
              to="/"
              className="block px-3 py-3 rounded-none text-base font-medium text-white hover:text-primary hover:bg-white/5 border-b border-white/10"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            {/* Mobile Services Accordion */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-none text-base font-medium text-white hover:text-primary hover:bg-white/5 border-b border-white/10"
              >
                Services
                <ChevronDown className={cn("h-5 w-5 transition-transform", mobileServicesOpen && "rotate-180")} />
              </button>
              {mobileServicesOpen && (
                <div className="pl-6 pr-3 py-2 space-y-1 bg-white/5">
                  <Link
                    to="/services"
                    className="block px-3 py-2 text-sm font-medium text-white hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    All Services Overview
                  </Link>
                  {servicesList.map(service => (
                    <Link
                      key={service.title}
                      to={service.href}
                      className="block px-3 py-2 text-sm text-white/70 hover:text-primary"
                      onClick={() => setIsOpen(false)}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Areas Accordion */}
            <div>
              <button
                onClick={() => setMobileAreasOpen(!mobileAreasOpen)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-none text-base font-medium text-white hover:text-primary hover:bg-white/5 border-b border-white/10"
              >
                Service Areas
                <ChevronDown className={cn("h-5 w-5 transition-transform", mobileAreasOpen && "rotate-180")} />
              </button>
              {mobileAreasOpen && (
                <div className="pl-6 pr-3 py-2 space-y-1 bg-white/5">
                  <Link
                    to="/areas"
                    className="block px-3 py-2 text-sm font-medium text-white hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    All Areas Overview
                  </Link>
                  {regions.map(region => (
                    <div key={region.name} className="pt-2">
                      <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">{region.name}</div>
                      {region.cities.map(city => (
                        <Link
                          key={city.name}
                          to={city.href}
                          className="block px-3 py-2 text-sm text-white/70 hover:text-primary pl-6"
                          onClick={() => setIsOpen(false)}
                        >
                          {city.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Portfolio Accordion */}
            <div>
              <button
                onClick={() => setMobilePortfolioOpen(!mobilePortfolioOpen)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-none text-base font-medium text-white hover:text-primary hover:bg-white/5 border-b border-white/10"
              >
                Portfolio
                <ChevronDown className={cn("h-5 w-5 transition-transform", mobilePortfolioOpen && "rotate-180")} />
              </button>
              {mobilePortfolioOpen && (
                <div className="pl-6 pr-3 py-2 space-y-1 bg-white/5">
                  {portfolioList.map(item => (
                    <Link
                      key={item.title}
                      to={item.href}
                      className="block px-3 py-2 text-sm text-white/70 hover:text-primary"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/design-studio"
              className="block px-3 py-3 rounded-none text-base font-medium text-white hover:text-primary hover:bg-white/5 border-b border-white/10"
              onClick={() => setIsOpen(false)}
            >
              Design Studio
            </Link>

            {/* Mobile Insights Accordion */}
            <div>
              <button
                onClick={() => setMobileInsightsOpen(!mobileInsightsOpen)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-none text-base font-medium text-white hover:text-primary hover:bg-white/5 border-b border-white/10"
              >
                Insights
                <ChevronDown className={cn("h-5 w-5 transition-transform", mobileInsightsOpen && "rotate-180")} />
              </button>
              {mobileInsightsOpen && (
                <div className="pl-6 pr-3 py-2 space-y-1 bg-white/5">
                  {insightsList.map(item => (
                    <Link
                      key={item.title}
                      to={item.href}
                      className="block px-3 py-2 text-sm text-white/70 hover:text-primary"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className="block px-3 py-3 rounded-none text-base font-medium text-white hover:text-primary hover:bg-white/5 border-b border-white/10"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>

            <a
              href="tel:9059957015"
              className="flex items-center px-3 py-4 text-base font-medium text-white hover:text-primary"
            >
              <Phone className="w-5 h-5 mr-3" />
              905 995 7015
            </a>

            <div className="pt-4">
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none py-6 text-lg">
                <Link to="/contact" onClick={() => setIsOpen(false)}>Get a Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
