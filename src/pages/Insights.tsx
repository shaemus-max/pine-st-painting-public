import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

import { articles } from "@/data/articles";
import { SEO } from "@/seo/SEO";
import { imgAttrs, SIZES } from "@/lib/images";

const Insights = () => {
  const featuredArticle = articles.find(a => a.featured) || articles[0];
  const regularArticles = articles.filter(a => !a.featured);

  return (
    <div className="w-full pt-24 bg-background min-h-screen">
      <SEO
        title="Painting Insights &amp; Inspiration | Pine St. Painting"
        description="Expert painting guides on colour, sheen, primer, cabinet refinishing and exterior preparation from the team at Pine St. Painting."
      />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 tracking-tight uppercase">
            Insights & <br/><span className="text-primary italic lowercase">Inspiration</span>
          </h1>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            An editorial curation of design trends, expert advice, and the art of fine painting.
          </p>
        </motion.div>

        {/* Featured Article (Magazine Style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <Link to={`/insights/${featuredArticle.id}`} className="group block">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
              <div className="lg:col-span-8 overflow-hidden relative">
                <div className="aspect-[16/9] lg:aspect-[21/9] w-full">
                  <img loading="lazy"
                    src={featuredArticle.image}
          {...imgAttrs(featuredArticle.image, SIZES.card)}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4 text-xs tracking-widest uppercase text-primary font-medium">
                  <span>{featuredArticle.category}</span>
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {featuredArticle.readTime}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight group-hover:text-primary transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
                  <span className="text-5xl float-left mr-3 leading-none font-serif text-primary mt-2">D</span>
                  {featuredArticle.excerpt.substring(1)}
                </p>
                <div className="flex items-center text-sm font-medium uppercase tracking-wider text-foreground group-hover:text-primary transition-colors">
                  Read Article <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-border mb-24" />

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {regularArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to={`/insights/${article.id}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <img loading="lazy"
                    src={article.image}
          {...imgAttrs(article.image, SIZES.card)}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div className="flex items-center gap-3 mb-3 text-xs tracking-widest uppercase text-primary font-medium">
                  <span>{article.category}</span>
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-2xl font-serif mb-3 leading-snug group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground font-light mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>



      </div>
    </div>
  );
};

export default Insights;
