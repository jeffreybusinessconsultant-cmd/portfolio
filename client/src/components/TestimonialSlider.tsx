import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    content: "Kawal has consistently demonstrated the ability to work quickly and efficiently without compromising quality. His understanding of design principles and attention to detail ensured that every project he worked on was visually compelling and on-brand.",
    author: "Jigesh Shah",
    role: "Founder, RYVR Immersive"
  },
  {
    id: 2,
    content: "I had the opportunity to manage Kawaljeet at Anunta. He is a talented designer with a keen eye for aesthetics. His ability to translate complex ideas into simple, effective visuals is commendable.",
    author: "Ravi S Busi",
    role: "Head of Marketing, Exponentia.ai"
  },
  {
    id: 3,
    content: "I had started my insta page for my tarot journey and was struggling with the visual identity. Aesthara helped me create a cohesive look that truly represents my energy. The engagement on my page has doubled since!",
    author: "Anandita Tandon",
    role: "Astrologist & Tarot Reader"
  },
  {
    id: 4,
    content: "Your work for QuickTalent was a great document. The layout, typography, and visual hierarchy were spot on. It made a complex proposal look easy to read and professional.",
    author: "Sindhu Girish",
    role: "Manager - HR"
  }
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="relative max-w-4xl mx-auto px-4">
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-primary/5 hidden lg:block">
        <Quote size={120} />
      </div>
      
      <div className="relative bg-card border border-border rounded-3xl p-8 md:p-12 shadow-xl shadow-black/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-8 text-center"
          >
            <p className="text-xl md:text-2xl font-light italic leading-relaxed text-foreground/90">
              "{TESTIMONIALS[current].content}"
            </p>
            <div>
              <h4 className="font-display font-bold text-lg">{TESTIMONIALS[current].author}</h4>
              <p className="text-muted-foreground text-sm">{TESTIMONIALS[current].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-4 mt-8">
          <button 
            onClick={prev}
            className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  current === idx ? "w-6 bg-primary" : "bg-muted-foreground/30"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
          <button 
            onClick={next}
            className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
