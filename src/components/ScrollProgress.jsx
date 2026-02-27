import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 origin-left"
      style={{ scaleX: smoothProgress }}
    />
  );
}