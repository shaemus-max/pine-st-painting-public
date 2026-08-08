import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const PromoBanner = () => {
  return (
    <div className="relative bg-[#0d0d0d] text-white overflow-hidden border-b border-primary/20">
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(201,168,76,0.15)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%]"
        animate={{
          backgroundPosition: ["-100% 0", "200% 0"],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "linear",
        }}
      />
      <div className="container mx-auto px-4 py-3 relative z-10 flex flex-col md:flex-row items-center justify-center text-center md:text-left text-sm font-light tracking-wide gap-2 md:gap-3">
        <div className="flex items-center gap-2">
          <span className="uppercase tracking-widest font-medium text-primary text-xs">Special Announcement</span>
          <span className="hidden md:inline text-primary/50">|</span>
        </div>
        <span className="text-white/90">
          Pine St. Paintshop — Fine Finish Spray Studio launching September 1, 2026!
        </span>
        <Link 
          to="/spray-studio" 
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium ml-1 group"
        >
          Learn More<span className="sr-only"> about the Pine St. Paintshop Spray Studio</span>{" "}
          <ArrowRight className="ml-1 h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
