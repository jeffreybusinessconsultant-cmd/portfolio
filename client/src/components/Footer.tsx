import { Link } from "wouter";
import { Linkedin, Instagram, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
              AESTHARA
            </h2>
            <p className="text-primary-foreground/70 max-w-md text-lg leading-relaxed">
              Transforming ideas into impactful visual stories. We help brands stand out through exceptional design and strategic visual communication.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold mb-6">Quick Links</h3>
            <div className="flex flex-col gap-4">
              <Link href="/">
                <span className="text-primary-foreground/70 hover:text-white transition-colors cursor-pointer w-fit">Home</span>
              </Link>
              <Link href="/portfolio">
                <span className="text-primary-foreground/70 hover:text-white transition-colors cursor-pointer w-fit">Portfolio</span>
              </Link>
              <Link href="/contact">
                <span className="text-primary-foreground/70 hover:text-white transition-colors cursor-pointer w-fit">Contact</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold mb-6">Connect</h3>
            <div className="flex flex-col gap-4">
              <a 
                href="https://www.linkedin.com/company/aesthara-cs/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-primary-foreground/70 hover:text-white transition-colors group"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href="https://www.instagram.com/aesthara_creative_solutions/" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-primary-foreground/70 hover:text-white transition-colors group"
              >
                <Instagram size={20} />
                <span>Instagram</span>
                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>&copy; {currentYear} Aesthara Creative Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
