import { motion } from "framer-motion";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

// Placeholder data since we don't have real portfolio API yet
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Minimal Brand Identity",
    category: "Branding",
    // modern minimal architecture white
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
  },
  {
    id: 2,
    title: "Tech Corp Annual Report",
    category: "Editorial Design",
    // clean magazine layout
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80"
  },
  {
    id: 3,
    title: "Eco-Friendly Packaging",
    category: "Packaging",
    // product packaging design
    image: "https://images.unsplash.com/photo-1629196914168-3a9644338cf5?w=800&q=80"
  },
  {
    id: 4,
    title: "Luxury Real Estate",
    category: "Social Media",
    // modern interior design
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
  },
  {
    id: 5,
    title: "Financial Dashboard",
    category: "UI/UX Design",
    // digital interface abstract
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
  },
  {
    id: 6,
    title: "Creative Studio Logo",
    category: "Logo Design",
    // abstract geometric shapes
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80"
  }
];

export default function PortfolioGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {PROJECTS.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-muted"
        >
          {/* Descriptive comment for image replacement */}
          {/* Portfolio Item: {project.title} - {project.category} */}
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
            <span className="text-primary-foreground/70 text-sm font-medium tracking-wider uppercase mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
              {project.category}
            </span>
            <h3 className="text-white text-xl font-bold font-display transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
              {project.title}
            </h3>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
