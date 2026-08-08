import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-black/95 backdrop-blur-md text-white border-t border-white/10 mt-auto">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center mb-6 relative inline-block">
              <img 
                src="https://vibe.filesafe.space/1782173157380806648/attachments/a6bfeed4-22d4-43f7-a750-35c409be9ae7.webp?v=4" 
                alt="Pine St. Painting" 
                className="relative z-10 h-24 w-auto object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
            <p className="text-white/70 max-w-sm">
              Ultra-premium residential interior & exterior painting serving Southern Georgian Bay, Simcoe County & Muskoka.
            </p>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-white/70 hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-white/70 hover:text-primary transition-colors">Project Gallery</Link></li>
              <li><Link to="/videos" className="text-white/70 hover:text-primary transition-colors">Work in Action</Link></li>
              <li><Link to="/areas" className="text-white/70 hover:text-primary transition-colors">Service Areas</Link></li>
              <li><Link to="/design-studio" className="text-white/70 hover:text-primary transition-colors">Design Studio</Link></li>
              <li><Link to="/insights" className="text-white/70 hover:text-primary transition-colors">Insights</Link></li>
              <li><Link to="/about" className="text-white/70 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-white">Contact</h3>
            <ul className="space-y-3 text-white/70">
              <li><a href="tel:9059957015" className="hover:text-primary transition-colors">905 995 7015</a></li>
              <li><a href="mailto:jacob@pinestpainting.com" className="hover:text-primary transition-colors">jacob@pinestpainting.com</a></li>
              <li>Fully Insured</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Pine St. Painting. All rights reserved.
          </p>
          <div className="text-sm text-white/50">
            Built with precision and care.
          </div>
        </div>
      </div>
    </footer>
  );
};
