import { motion } from "framer-motion";
import Section from "../layout/Section";
import Container from "../layout/Container";
import Reveal from "../animations/Reveal";

export default function CTA() {
  return (
    <Section className="py-48 relative overflow-hidden">

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,rgba(99,102,241,0.2),transparent_70%)]" />

      <Container>
        <Reveal>
          <div className="text-center max-w-4xl mx-auto">

            <h2 className="text-5xl md:text-[clamp(2rem,5vw,4rem)] lg:text-7xl font-semibold tracking-tight leading-tight">
              Let’s Build Something That{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Converts
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-10 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto"
            >
              Get a high-performance website designed to grow your brand and increase conversions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-14"
            >
              <a
  href="#contact"
  className="relative inline-block px-10 py-4 rounded-2xl
  bg-gradient-to-r from-blue-500 to-purple-500
  overflow-hidden font-semibold
  transition-all duration-300 hover:scale-[1.03]
  hover:shadow-[0_0_40px_rgba(99,102,241,0.6)]"
>
  <span className="relative z-10">
    Book Free Consultation
  </span>

  <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition duration-500 blur-xl"></span>
</a>
            </motion.div>

          </div>
        </Reveal>
      </Container>
    </Section>
  );
}