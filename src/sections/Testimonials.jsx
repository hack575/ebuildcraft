import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "../layout/Container";
import Section from "../layout/Section";

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Startup Founder",
    text: "EbuildCraft transformed our vision into a high-performance digital experience.",
  },
  {
    name: "Priya Sharma",
    role: "E-commerce Brand Owner",
    text: "The attention to detail and smooth execution truly sets EbuildCraft apart.",
  },
  {
    name: "Rohan Kapoor",
    role: "Tech Entrepreneur",
    text: "Professional, strategic and extremely polished delivery from EbuildCraft.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3500); // slower transition
    return () => clearInterval(interval);
  }, []);

  const words = testimonials[index].text.split(" ");

  return (
    <Section className="py-40 relative overflow-hidden">
      <Container>
        <div className="max-w-4xl mx-auto relative">

          {/* Soft Glow */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.15),transparent_70%)]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
}}
              className="relative p-16 rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-white/10 text-center"
            >
              {/* Softer Word Animation */}
              <div className="flex flex-wrap justify-center gap-2 text-2xl md:text-3xl font-medium leading-relaxed">
                {words.map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: i * 0.01,
duration: 0.25,
                      ease: "easeOut",
                    }}
                    className={
                      word.includes("EbuildCraft")
                        ? "bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
                        : "text-gray-200"
                    }
                  >
                    {word}
                  </motion.span>
                ))}
              </div>

              <div className="mt-10 space-y-2">
                <h4 className="text-lg font-semibold">
                  {testimonials[index].name}
                </h4>
                <p className="text-gray-400 text-sm tracking-wide">
                  {testimonials[index].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Smooth Progress Dots */}
          <div className="flex justify-center mt-10 gap-3">
            {testimonials.map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  width: i === index ? 32 : 8,
                  opacity: i === index ? 1 : 0.4,
                }}
                transition={{ duration: 0.4 }}
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
              />
            ))}
          </div>

        </div>
      </Container>
    </Section>
  );
}