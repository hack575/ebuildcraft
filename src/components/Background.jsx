import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0B0B0F] overflow-hidden pointer-events-none">

      {/* Center Radial */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_60%)]" />

      {/* Blue Glow */}
      <motion.div
        className="absolute w-[300px] md:w-[400px] aspect-[16/10] bg-blue-500/20 blur-[80px] md:blur-[100px] rounded-full"
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -40, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          top: "10%",
          left: "10%",
        }}
      />

      {/* Purple Glow */}
      <motion.div
        className="absolute w-[300px] md:w-[400px] aspect-[16/10] bg-purple-500/20 blur-[70px] md:blur-[80px] rounded-full"
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          bottom: "10%",
          right: "10%",
        }}
      />

    </div>
  );
}