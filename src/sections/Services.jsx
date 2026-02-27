import Container from "../layout/Container";
import Section from "../layout/Section";
import Reveal from "../animations/Reveal";

const services = [
  {
    title: "Business Websites",
    desc: "Professional websites designed to build credibility and drive conversions.",
  },
  {
    title: "Landing Pages",
    desc: "High-converting landing pages optimized for performance and growth.",
  },
  {
    title: "E-commerce Stores",
    desc: "Scalable online stores with seamless user experience and fast checkout.",
  },
  {
    title: "Custom Web Apps",
    desc: "Modern, scalable applications built with clean architecture and performance in mind.",
  },
];

export default function Services() {
  return (
    <Section id="services" className="py-[clamp(4rem,8vw,8rem)]">
      <Container>

        {/* Heading */}
        <Reveal>
          <div className="text-center mb-28">
            <h2 className="text-5xl md:text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight">
              What We Build
            </h2>

            <p className="text-gray-400 mt-8 max-w-2xl mx-auto text-lg leading-relaxed">
              Precision-engineered digital systems crafted with clarity,
              performance, and modern architecture.
            </p>
          </div>
        </Reveal>

        {/* Services Grid */}
        <div className="grid grid grid-cols-1 md:grid-cols-2 gap-16">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="relative group p-14 rounded-2xl bg-white/[0.05] backdrop-blur-xl border border-white/10 transition-all duration-500 hover:-translate-y-4 hover:border-white/20">

                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.25),transparent_60%)] rounded-2xl" />

                <h3 className="relative text-2xl md:text-3xl font-semibold mb-6 tracking-tight">
                  {service.title}
                </h3>

                <p className="relative text-gray-400 leading-relaxed text-lg">
                  {service.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

      </Container>
    </Section>
  );
}