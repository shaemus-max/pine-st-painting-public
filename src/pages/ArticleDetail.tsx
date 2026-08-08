import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock } from "lucide-react";
import { articles } from "@/data/articles";
import { Button } from "@/components/ui/button";
import { SEO } from "@/seo/SEO";
import { articleSchema } from "@/seo/schema";
import { imgAttrs, SIZES } from "@/lib/images";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/**
 * Format an ISO date as "June 1, 2026".
 *
 * Parsed by hand rather than via `new Date(iso)`, because that treats a bare
 * YYYY-MM-DD as UTC midnight — which renders as the previous day in any
 * negative-offset timezone, including ours. Doing it this way also guarantees
 * the prerender in Node and the browser produce identical text.
 */
const formatPublishDate = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return "";
  return `${MONTHS[month - 1]} ${day}, ${year}`;
};

const ArticleDetail = () => {
  const { articleId } = useParams();
  const article = articles.find((a) => a.id === articleId);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  return (
    <div className="w-full pt-32 bg-background min-h-screen">
      <SEO
        title={`${article.title} | Pine St. Painting`}
        description={article.excerpt}
        path={`/insights/${article.id}`}
        image={article.image}
        type="article"
        jsonLd={articleSchema(article)}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">

        {/* Back Link */}
        <Link
          to="/insights"
          className="inline-flex items-center text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors mb-12"
        >
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to Insights
        </Link>

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6 text-xs tracking-widest uppercase text-primary font-medium">
            <span>{article.category}</span>
            <span className="w-1 h-1 bg-primary rounded-full"></span>
            <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {article.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
            {article.title}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed border-l-2 border-primary pl-6">
            {article.excerpt}
          </p>
        </motion.div>
      </div>

      {/* Featured Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full aspect-[21/9] md:aspect-[21/9] max-h-[70vh] overflow-hidden mb-20"
      >
        <img loading="lazy"
          src={article.image}
          {...imgAttrs(article.image, SIZES.card)}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Article Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="prose prose-lg md:prose-xl prose-zinc dark:prose-invert max-w-none font-light"
        >
          {article.content.map((section, index) => (
            <div key={index} className="mb-12">
              {section.heading && (
                <h2 className="text-3xl font-serif mt-16 mb-6 text-foreground">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((paragraph, pIndex) => {
                // Add drop cap to the very first paragraph of the article
                if (index === 0 && pIndex === 0) {
                  return (
                    <p key={pIndex} className="leading-relaxed text-muted-foreground">
                      <span className="text-6xl float-left mr-4 leading-[0.8] font-serif text-primary mt-2">
                        {paragraph.charAt(0)}
                      </span>
                      {paragraph.substring(1)}
                    </p>
                  );
                }
                return (
                  <p key={pIndex} className="leading-relaxed text-muted-foreground mb-6">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          ))}
        </motion.div>

        {/* Share / Author block (Editorial style) */}
        <div className="mt-24 pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-zinc-200 overflow-hidden">
              <img loading="lazy" src="/images/ec3931bb-37de-46ca-bac5-067e722d5bd2.webp"
          {...imgAttrs("/images/ec3931bb-37de-46ca-bac5-067e722d5bd2.webp", SIZES.card)} alt="Author" className="w-full h-full object-cover object-top" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-wider">Written by</p>
              <p className="font-serif text-lg">Jacob, Pine St. Painting</p>
              {article.datePublished && (
                <p className="text-sm text-muted-foreground mt-1">
                  Published{" "}
                  <time dateTime={article.datePublished}>
                    {formatPublishDate(article.datePublished)}
                  </time>
                </p>
              )}
            </div>
          </div>
          <Button asChild variant="outline" className="rounded-none uppercase tracking-wider">
            <Link to="/contact">Discuss Your Project</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
