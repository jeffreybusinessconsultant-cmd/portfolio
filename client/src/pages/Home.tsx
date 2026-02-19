import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Palette, Layers, MonitorPlay, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import TestimonialSlider from "@/components/TestimonialSlider";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-primary/5 to-transparent -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 mb-6 text-sm font-medium tracking-wider text-primary bg-primary/10 rounded-full">
              DESIGN STUDIO BY KAWALJEET SINGH
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 text-balance">
              Elevating Brands Through <span className="text-primary italic">Visual Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              We transform complex ideas into impactful visual stories. From corporate branding to immersive presentations, we craft designs that perform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/portfolio">
                <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-95 flex items-center justify-center gap-2 group">
                  View Our Work
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="px-8 py-4 bg-background border-2 border-primary/10 text-foreground rounded-full font-semibold hover:border-primary/50 hover:bg-muted/50 transition-all active:scale-95">
                  Get in Touch
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 grid grid-cols-2 gap-4">
               <div className="space-y-4 pt-12">
                 {/* Creative minimal abstract art 1 */}
                 <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&h=800&fit=crop" alt="Abstract Design" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
                 {/* Modern typography poster */}
                 <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop" alt="Typography" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
               </div>
               <div className="space-y-4">
                 {/* Clean branding mockup */}
                 <img src="https://pixabay.com/get/gddfc9f6820a37120ec2b95b833fcaee4a2eae1875483dd09b8b3e4c558c4f5f422d0d9332b086fa66e391760953b6ce4d17289618843d5297f9cb97e686bf335_1280.jpg" alt="Branding" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
                 {/* Digital interface design */}
                 <img src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&h=800&fit=crop" alt="Digital Design" className="rounded-2xl shadow-lg w-full h-72 object-cover" />
               </div>
            </div>
            {/* Decoration blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/10 to-transparent blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Expertise</h2>
            <p className="text-muted-foreground">
              We offer a comprehensive suite of creative services designed to elevate your brand's presence across all touchpoints.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              title="Brand Identity"
              description="Crafting unique visual identities including logos, color palettes, and brand guidelines that resonate with your target audience."
              icon={<Palette size={24} />}
              delay={0}
            />
            <ServiceCard 
              title="Visual Design"
              description="Creating stunning visuals for marketing materials, social media, brochures, and digital campaigns."
              icon={<Layers size={24} />}
              delay={0.1}
            />
            <ServiceCard 
              title="Presentation Design"
              description="Designing compelling pitch decks and corporate presentations that communicate complex data clearly and effectively."
              icon={<MonitorPlay size={24} />}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Our Process</h2>
              <p className="text-muted-foreground mb-12 text-lg">
                We believe in a collaborative approach. From the initial spark of an idea to the final polish, we work closely with you at every step.
              </p>
              
              <div className="space-y-8">
                {[
                  { title: "Discover", desc: "We start by understanding your brand, goals, and audience." },
                  { title: "Envision", desc: "We explore creative directions and develop initial concepts." },
                  { title: "Deliver", desc: "Refining designs based on feedback to create the perfect output." },
                  { title: "Evolve", desc: "Supporting your brand's growth with continued design excellence." }
                ].map((step, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold font-display">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              {/* Process placeholder image - creative team collaboration */}
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
                alt="Creative Process" 
                className="rounded-2xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary/20 rounded-2xl z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Projects Completed", value: "150+" },
              { label: "Happy Clients", value: "40+" },
              { label: "Years Experience", value: "5+" },
              { label: "Design Awards", value: "12" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold mb-2">{stat.value}</div>
                <div className="text-primary-foreground/70 text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">Client Stories</h2>
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Ready to make your brand stand out?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Let's collaborate to build a visual identity that captures your vision and captivates your audience.
          </p>
          <Link href="/contact">
            <button className="px-10 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 transition-all">
              Start Your Project
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
