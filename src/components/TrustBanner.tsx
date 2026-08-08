import { ShieldCheck, Award, Users, ThumbsUp } from "lucide-react";

export const TrustBanner = () => {
  return (
    <div className="w-full py-12 px-4 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-[#0a0a0a] border border-primary/30 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] shadow-primary/20 py-8 px-6 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="h-10 w-10 text-primary drop-shadow-md" />
              <span className="font-serif text-sm md:text-base tracking-wide">Fully Insured</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Award className="h-10 w-10 text-primary drop-shadow-md" />
              <span className="font-serif text-sm md:text-base tracking-wide">Premium Warranties</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Users className="h-10 w-10 text-primary drop-shadow-md" />
              <span className="font-serif text-sm md:text-base tracking-wide">Background-Checked Professionals</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <ThumbsUp className="h-10 w-10 text-primary drop-shadow-md" />
              <span className="font-serif text-sm md:text-base tracking-wide">Satisfaction Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
