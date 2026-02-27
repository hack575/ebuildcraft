import Container from "../layout/Container";
import Section from "../layout/Section";
import Reveal from "../animations/Reveal";
import { Link } from "react-router-dom";

const projects = [
  {
    slug: "saas-platform",
    title: "SaaS Platform",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200&auto=format",
  },
  {
    slug: "ecommerce-store",
    title: "E-commerce Store",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format",
  },
  {
    slug: "finance-dashboard",
    title: "Finance Dashboard",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format",
  },
  {
    slug: "creative-agency",
    title: "Creative Agency",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format",
  },
];

export default function Portfolio() {
  return (
    <Section id="portfolio" className="py-[clamp(4rem,8vw,8rem)]">
      <Container>

        <Reveal>
          <div className="text-center mb-[clamp(2rem,6vw,5rem)]">
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight">
              Selected Work
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-[clamp(0.9rem,2vw,1.2rem)]">
              Carefully crafted digital products designed for performance and clarity.
            </p>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[clamp(1rem,3vw,2rem)]">
          {projects.map((project, index) => (
            <Reveal key={index} delay={index * 0.08}>
              <Link
                to={`/case/${project.slug}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white/5">

                  {/* Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="eager"   // 🔥 FIXED
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover
                               transition-transform duration-700 ease-out
                               group-hover:scale-[1.02]"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/30 opacity-0
                                  group-hover:opacity-100 transition duration-400" />

                  {/* Title */}
                  <h3 className="absolute bottom-5 left-5 text-white
                                 text-[clamp(1rem,2vw,1.4rem)] font-semibold
                                 translate-y-3 opacity-0
                                 group-hover:translate-y-0
                                 group-hover:opacity-100
                                 transition-all duration-400">
                    {project.title}
                  </h3>

                </div>
              </Link>
            </Reveal>
          ))}
        </div>

      </Container>
    </Section>
  );
}