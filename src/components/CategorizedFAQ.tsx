import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import React from "react";

export interface FAQCategory {
  category: string;
  questions: { q: string; a: React.ReactNode }[];
}

export const CategorizedFAQ = ({ categories }: { categories: FAQCategory[] }) => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Expert answers to help you make informed decisions.</p>
        </div>
        
        <div className="space-y-12">
          {categories.map((cat, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-serif mb-6 text-primary border-b border-border pb-2">{cat.category}</h3>
              <Accordion type="single" collapsible className="w-full">
                {cat.questions.map((faq, fIdx) => (
                  <AccordionItem key={fIdx} value={`item-${idx}-${fIdx}`}>
                    <AccordionTrigger className="text-left text-lg font-serif">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
