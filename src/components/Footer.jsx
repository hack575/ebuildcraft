import { motion } from "framer-motion";
import Container from "../layout/Container";
import { Link } from "react-router-dom";
import instaIcon from "../assets/instagram.png";
import discordIcon from "../assets/discord.png";

export default function Footer() {
  return (
    <footer className="relative mt-40 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-purple-600/10 blur-[100px] rounded-full" />
      </div>

      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent mb-20"></div>

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-16 pb-24 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        >

          {/* Brand */}
          <div>
            <h2 className="text-4xl font-semibold tracking-tight mb-6">
              EbuildCraft
            </h2>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              We craft high-performance digital systems designed to elevate
              ambitious brands with clarity, speed and precision.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Explore</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#services" className="hover:text-white transition">Services</a></li>
              <li><a href="#portfolio" className="hover:text-white transition">Work</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Connect</h3>

            <p className="text-gray-400 mb-6 text-base">
              ebuildcarft@gmail.com
            </p>

            <div className="flex flex-col gap-4">

              {/* Instagram */}
              <motion.a
                href="https://www.instagram.com/ebuildcraft.in/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex items-center gap-4 px-6 py-4 rounded-2xl
                           bg-white/5 backdrop-blur-xl border border-white/10
                           hover:border-white/30 transition-all duration-300"
              >
                <motion.img
                  src={instaIcon}
                  alt="Instagram"
                  className="w-9 h-9 object-contain"
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <span className="text-base font-medium text-gray-300">
                  Instagram: ebuildcraft.in
                </span>
              </motion.a>

              {/* Discord */}
              <motion.a
                href="https://discord.com/users/1363727125626093628"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex items-center gap-4 px-6 py-4 rounded-2xl
                           bg-white/5 backdrop-blur-xl border border-white/10
                           hover:border-white/30 transition-all duration-300"
              >
                <motion.img
                  src={discordIcon}
                  alt="Discord"
                  className="w-9 h-9 object-contain"
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <span className="text-base font-medium text-gray-300">
                  Discord: shivamdev__
                </span>
              </motion.a>

            </div>

            <p className="text-gray-500 text-sm mt-6">
              We usually respond within 24 hours.
            </p>

          </div>

        </motion.div>

        <div className="border-t border-white/10 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>
            © {new Date().getFullYear()} EbuildCraft. All rights reserved.
          </p>
          <p className="mt-4 md:mt-0">
            Built with precision & performance.
          </p>
        </div>

      </Container>
    </footer>
  );
}