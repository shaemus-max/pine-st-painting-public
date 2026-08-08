import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { SEO } from "@/seo/SEO";
import { imgAttrs, SIZES } from "@/lib/images";

const videos = [
  {
    title: "Precision in Action",
    description: "A close-up look at our meticulous painting process, showcasing the steady hand and premium materials we use for every project.",
    videoUrl: "",
    iframeUrl: "https://drive.google.com/file/d/1WP5rKryLh6OHj0jXIspxXiz3kjqoNmNA/preview",
    orientation: "vertical",
    thumbnail: "",
    duration: ""
  }
];

export default function Videos() {

  return (
    <div className="pt-32 min-h-screen bg-background">
      <SEO
        title="Work in Action | Pine St. Painting"
        description="Watch Pine St. Painting at work — process videos and project walkthroughs from across Southern Georgian Bay, Simcoe County and Muskoka."
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif mb-6"
            >
              Our Painting Work in Action Across Georgian Bay, Simcoe County & Muskoka
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto font-light"
            >
              Experience our process through cinematic timelapses and project highlights.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-24">
            {videos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
              >
                <div className={`w-full ${video.orientation === 'vertical' ? 'max-w-sm mx-auto lg:max-w-none lg:w-[35%] aspect-[9/16] rounded-2xl' : 'lg:w-3/5 aspect-video'} relative group cursor-pointer overflow-hidden bg-black shadow-2xl`}>
                  {video.videoUrl ? (
                    <video
                      src={video.videoUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : video.iframeUrl ? (
                    <iframe
                      src={video.iframeUrl}
                      className="w-full h-full border-0 absolute inset-0"
                      allow="autoplay; fullscreen"
                    />
                  ) : (
                    <img loading="lazy"
                      src={video.thumbnail}
          {...imgAttrs(video.thumbnail, SIZES.card)}
                      alt={video.title}
                      className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  {!video.videoUrl && !video.iframeUrl && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center text-white shadow-2xl transition-transform group-hover:scale-110">
                        <Play className="w-8 h-8 fill-current ml-1" />
                      </div>
                    </div>
                  )}
                  {video.duration && (
                    <div className="absolute bottom-6 right-6 bg-black/80 px-3 py-1 text-white text-xs font-mono tracking-widest rounded">
                      {video.duration}
                    </div>
                  )}
                </div>

                <div className={`w-full ${video.orientation === 'vertical' ? 'lg:w-[55%]' : 'lg:w-2/5'} space-y-6`}>
                  <h2 className="text-3xl md:text-4xl font-serif">{video.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {video.description}
                  </p>
                  <div className="h-px w-20 bg-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
