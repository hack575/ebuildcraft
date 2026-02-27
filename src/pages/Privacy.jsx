import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Background from "../components/Background";
import Navbar from "../components/Navbar";
import Container from "../layout/Container";
import Section from "../layout/Section";

export default function Privacy() {
  return (
    <div className="relative">
      <Background />
      <Navbar />

      <Section className="py-[clamp(4rem,8vw,8rem)] relative z-10">
        <Container>

          {/* Back */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="inline-block mb-14 px-6 py-3 rounded-2xl
                         bg-gradient-to-r from-blue-500 to-purple-500
                         hover:scale-[1.03] transition duration-300"
            >
              ← Back to Home
            </Link>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold">
              Privacy Policy
            </h1>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
              Your trust matters. We handle your information responsibly.
            </p>
          </motion.div>

          {/* Glass Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto p-12 rounded-3xl
                       bg-white/[0.05] backdrop-blur-xl
                       border border-white/10
                       space-y-10 text-gray-300 text-lg leading-relaxed"
          >
            {[
              {
                title: "Information Collection",
                text: "We collect basic details such as name and email only when submitted through our contact form.",
              },
              {
                title: "Usage",
                text: "Information is used strictly for communication and project discussions.",
              },
              {
                title: "Security",
                text: "We implement reasonable security measures to protect your data.",
              },
              {
                title: "Contact",
                text: "ebuildcarft@gmail.com",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl font-semibold text-white mb-3">
                  {item.title}
                </h2>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </motion.div>

        </Container>
      </Section>
    </div>
  );
}