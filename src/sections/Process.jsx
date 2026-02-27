import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "../layout/Container";
import Section from "../layout/Section";

const steps = [
  {
    title: "Discovery",
    desc: "Understanding your brand, goals and digital direction.",
  },
  {
    title: "Design",
    desc: "Crafting high-end UI with precision and visual clarity.",
  },
  {
    title: "Development",
    desc: "Engineering scalable, high-performance web solutions.",
  },
  {
    title: "Launch",
    desc: "Deploying with optimization, polish and confidence.",
  },
];

export default function Process() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <Section id="process" className="relative overflow-hidden py-32">

      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <h1 className="
          text-[18vw] 
          md:text-[14vw] 
          font-bold 
          tracking-widest 
          text-white/5 
          whitespace-nowrap
        ">
          PROCESS
        </h1>
      </motion.div>

      <motion.div style={{ opacity: sectionOpacity }}>
        <Container>
          <div ref={ref} className="relative z-10">

            <div className="absolute left-1/2 -translate-x-1/2 w-[400px] aspect-[16/10] bg-blue-500/10 blur-[150px] rounded-full -z-10" />

            <div className="text-center mb-32">
              <h2 className="text-[clamp(2.2rem,5vw,3.8rem)] font-bold">
                Our Process
              </h2>
            </div>

            <div className="relative max-w-3xl mx-auto">

              <div className="absolute left-1/2 -translate-x-1/2 w-[2px] bg-white/10 h-full" />

              <motion.div
                style={{ height: lineHeight }}
                className="absolute left-1/2 -translate-x-1/2 w-[2px] bg-blue-500 top-0 origin-top"
              />

              <div className="space-y-40">

                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`relative flex ${
                      index % 2 === 0
                        ? "justify-start"
                        : "justify-end"
                    }`}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.4 }}
                      viewport={{ once: true }}
                      className="absolute left-1/2 -translate-x-1/2 w-5 h-5 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)]"
                    />

                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-2xl w-[85%] md:w-[45%] hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] transition-all duration-500">
                      <h3 className="text-[clamp(1.4rem,3vw,1.8rem)] font-semibold mb-4">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 text-[clamp(1rem,2.5vw,1.2rem)] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                  </motion.div>
                ))}

              </div>

            </div>
          </div>
        </Container>
      </motion.div>
    </Section>
  );
}