import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { serviceAreas } from "@/data/serviceAreas";

export const ServiceAreaBlock = ({ serviceName }: { serviceName: string }) => {
  const areas = Object.values(serviceAreas).map(area => ({
    name: area.name,
    path: `/areas/${area.id}`
  }));

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-50" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif mb-6 text-white">Serving Your Community</h2>
        <p className="text-lg text-white/60 mb-12 max-w-2xl mx-auto font-light">
          We proudly provide ultra-premium {serviceName} across our dedicated service areas. Find your local community below.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {areas.map((area, idx) => (
            <Link 
              key={idx} 
              to={area.path}
              className="inline-flex items-center px-6 py-3 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/50 transition-all duration-300 rounded-full text-sm font-medium text-white/80 hover:text-white group shadow-lg shadow-black/20"
            >
              <MapPin className="w-4 h-4 mr-2 text-primary/70 group-hover:text-primary transition-colors" />
              {area.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
