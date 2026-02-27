import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Container from "../layout/Container";
import Section from "../layout/Section";
import Reveal from "../animations/Reveal";

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

 const sendEmail = (e) => {
  e.preventDefault();

  // Safe bot check
  if (form.current && form.current.company && form.current.company.value) {
    return;
  }

  const email = form.current.from_email.value;

  if (!email.includes("@")) {
    alert("Enter valid email");
    return;
  }

  setLoading(true);

  emailjs.sendForm(
    import.meta.env.VITE_EMAILJS_SERVICE,
    import.meta.env.VITE_EMAILJS_TEMPLATE,
    form.current,
    import.meta.env.VITE_EMAILJS_PUBLIC
  )
  .then(() => {
      setLoading(false);
      setSuccess(true);
      form.current.reset();
  })
  .catch((error) => {
      console.error(error);
      setLoading(false);
  });
};

  return (
    <Section id="contact" className="py-[clamp(4rem,8vw,8rem)] relative overflow-hidden">
      <Container>

        {/* Heading */}
        <Reveal>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight">
              Let’s Build Something Powerful
            </h2>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              Tell us about your vision and we’ll craft a digital experience
              that elevates your brand.
            </p>
          </div>
        </Reveal>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto p-12 rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-white/10 shadow-[0_0_60px_rgba(99,102,241,0.15)]"
        >
          <form
            ref={form}
            onSubmit={sendEmail}
            className="space-y-6"
          >
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
            />

            <textarea
              name="message"
              placeholder="Tell us about your project..."
              required
              rows="5"
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition font-semibold"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p className="text-green-400 text-center">
                Message sent successfully 🚀
              </p>
            )}
          </form>

          {/* Divider */}
          <div className="my-10 border-t border-white/10"></div>

          {/* Direct Email */}
          <div className="text-center">
            <p className="text-gray-400 mb-2">Prefer direct email?</p>
            <p className="text-lg font-semibold text-white">
              ebuildcarft@gmail.com
            </p>
            <p className="text-sm text-gray-500 mt-2">
              We usually respond within 24 hours.
            </p>
          </div>
        </motion.div>

      </Container>
    </Section>
  );
}