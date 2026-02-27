import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { cases } from "../data/cases";
import Section from "../layout/Section";
import Container from "../layout/Container";
import Background from "../components/Background";
import Navbar from "../components/Navbar";
import PageWrapper from "../components/PageWrapper";

export default function CaseStudy() {
  const { slug } = useParams();
  const project = cases.find((c) => c.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-2xl">
        Case not found
      </div>
    );
  }

  return (
    <PageWrapper>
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

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[clamp(2.5rem,5vw,4rem)] font-bold mb-16"
            >
              {project.title}
            </motion.h1>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="overflow-hidden rounded-3xl mb-20"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full transition-transform duration-700 hover:scale-[1.02]"
              />
            </motion.div>

            {/* Sections */}
            <div className="space-y-16 text-gray-300 text-lg leading-relaxed">

              {[
                { title: "Problem", content: project.problem },
                { title: "Solution", content: project.solution },
                { title: "Result", content: project.result },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="bg-white/[0.05] backdrop-blur-xl
                             border border-white/10
                             p-10 rounded-3xl"
                >
                  <h2 className="text-2xl font-semibold text-white mb-4">
                    {item.title}
                  </h2>
                  <p>{item.content}</p>
                </motion.div>
              ))}

              {/* Tech */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-white/[0.05] backdrop-blur-xl
                           border border-white/10
                           p-10 rounded-3xl"
              >
                <h2 className="text-2xl font-semibold text-white mb-6">
                  Tech Stack
                </h2>
                <div className="flex gap-4 flex-wrap">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-5 py-2 rounded-full
                                 bg-white/10 text-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

            </div>

          </Container>
        </Section>
      </div>
    </PageWrapper>
  );
}