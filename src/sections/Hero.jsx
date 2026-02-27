import { motion } from "framer-motion";
import Section from "../layout/Section";
import Container from "../layout/Container";

const text = "High-Converting Websites for Growing Brands";

export default function Hero() {
  const words = text.split(" ");

  return (
    <Section className="min-h-screen flex items-center justify-center relative">

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,rgba(99,102,241,0.15),transparent_70%)]" />

      <Container>
        <div className="text-center max-w-5xl mx-auto px-8">

          <motion.h1
            className="text-[clamp(2.8rem,6vw,4.8rem)] font-semibold tracking-tight leading-tight drop-shadow-[0_0_20px_rgba(99,102,241,0.15)]"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-flex mr-4">
                {word.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={{
                      hidden: { opacity: 0, y: 40, filter: "blur(3px)" },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.6,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    className={`inline-block ${
                      word === "Websites"
                        ? "bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-10 text-gray-400 text-[clamp(1.05rem,2.5vw,1.35rem)] max-w-2xl mx-auto"
          >
            We build performance-focused digital systems that turn visitors into customers.
          </motion.p>

          {/* Premium Shine Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="mt-14"
          >
            <a
              href="#contact"
              className="relative inline-block px-10 py-4 rounded-2xl
              bg-gradient-to-r from-blue-500 to-purple-500
              overflow-hidden font-semibold text-base md:text-lg
              transition-all duration-300 hover:scale-[1.03]
              hover:shadow-[0_0_40px_rgba(99,102,241,0.6)]"
            >
              <span className="relative z-10">
                Get Free Website Strategy
              </span>

              {/* Shine Layer */}
              <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition duration-500 blur-xl"></span>
            </a>
          </motion.div>

        </div>
      </Container>
    </Section>
  );
}