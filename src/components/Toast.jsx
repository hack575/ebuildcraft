import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ show, message }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999]
          bg-white/10 backdrop-blur-xl border border-white/20
          text-white px-6 py-3 rounded-2xl shadow-xl"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}