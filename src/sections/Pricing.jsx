import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../layout/Container";
import Section from "../layout/Section";
import Reveal from "../animations/Reveal";
import Toast from "../components/Toast";

const plans = [
  {
    name: "Starter",
    price: "₹499",
    features: [
      "3 Page Website",
      "Responsive Design",
      "Basic SEO Setup",
      "Email Support",
    ],
  },
  {
    name: "Professional",
    price: "₹1599",
    featured: true,
    features: [
      "5 Page Website",
      "Custom UI Design",
      "Performance Optimization",
      "Advanced SEO",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    price: "₹3599",
    features: [
      "Custom Web Application",
      "Advanced Features",
      "Scalable Architecture",
      "Basic Security Setup",
      "Dedicated Support",
    ],
  },
];

export default function Pricing() {
  const [showToast, setShowToast] = useState(false);

  const handleClick = (plan) => {
    const message = `Hi EbuildCraft 👋 I'm interested in the ${plan.name} package (${plan.price}). Please share more details.`;

    navigator.clipboard.writeText(message);

    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2500);

    window.open("https://ig.me/m/ebuildcraft.in", "_blank");
  };

  return (
    <Section id="pricing" className="py-36">
      <Container>

        <Reveal>
          <div className="text-center mb-24">
            <h2 className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold tracking-tight">
              Pricing Plans
            </h2>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-[clamp(1rem,2.5vw,1.25rem)]">
              Flexible solutions crafted for growing brands.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10 items-stretch">

          {plans.map((plan, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4 }}
                className={`
                  relative flex flex-col justify-between
                  h-full p-12 rounded-2xl border backdrop-blur-2xl
                  transition-all duration-500
                  ${
                    plan.featured
                      ? "bg-white/[0.08] border-white/20 scale-105 shadow-[0_0_60px_rgba(99,102,241,0.25)]"
                      : "bg-white/[0.04] border-white/10 hover:border-white/20"
                  }
                `}
              >

                {plan.featured && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-1 text-base font-medium bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-[clamp(1.4rem,3vw,1.8rem)] font-semibold mb-4">
                    {plan.name}
                  </h3>

                  <p className="text-[clamp(2.2rem,5vw,3rem)] font-bold mb-8">
                    {plan.price}
                  </p>

                  <ul className="space-y-4 text-gray-400 text-[clamp(1rem,2.5vw,1.15rem)] mb-10">
                    {plan.features.map((feature, i) => (
                      <li key={i}>• {feature}</li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleClick(plan)}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-300 text-base md:text-lg"
                >
                  Get Started
                </button>

              </motion.div>
            </Reveal>
          ))}

        </div>

      </Container>

      <Toast show={showToast} message="Message copied! Paste in Instagram DM 🚀" />

    </Section>
  );
}