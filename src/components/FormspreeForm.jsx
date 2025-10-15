import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";

export default function FormspreeForm() {
  const [state, handleSubmit] = useForm("mzzjyrab"); 

  if (state.succeeded) {
    return (
      <motion.div
        className="bg-slate-900/60 border border-purple-500/20 text-center p-10 rounded-3xl text-green-400 font-semibold"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        🎉 Message sent successfully! We'll get back to you soon.
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 md:p-12 hover:border-purple-500/40 transition"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      {/* Name & Email */}
      <motion.div
        className="grid md:grid-cols-2 gap-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <div>
          <label className="block text-gray-400 mb-3 font-bold text-sm">Your Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full px-5 py-4 bg-slate-950/50 border border-purple-500/20 rounded-xl text-white focus:outline-none focus:border-purple-500 transition placeholder-gray-600"
            placeholder="John Doe"
          />
          <ValidationError prefix="Name" field="name" errors={state.errors} />
        </div>

        <div>
          <label className="block text-gray-400 mb-3 font-bold text-sm">Email Address</label>
          <input
            type="email"
            name="email"
            required
            className="w-full px-5 py-4 bg-slate-950/50 border border-purple-500/20 rounded-xl text-white focus:outline-none focus:border-purple-500 transition placeholder-gray-600"
            placeholder="john@example.com"
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
        </div>
      </motion.div>

      {/* Business Type */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <label className="block text-gray-400 mb-3 font-bold text-sm">Business Type</label>
        <input
          type="text"
          name="business"
          required
          className="w-full px-5 py-4 bg-slate-950/50 border border-purple-500/20 rounded-xl text-white focus:outline-none focus:border-purple-500 transition placeholder-gray-600"
          placeholder="e.g., Fashion Brand, Restaurant"
        />
        <ValidationError prefix="Business" field="business" errors={state.errors} />
      </motion.div>

      {/* Project Details */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <label className="block text-gray-400 mb-3 font-bold text-sm">Project Details</label>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full px-5 py-4 bg-slate-950/50 border border-purple-500/20 rounded-xl text-white focus:outline-none focus:border-purple-500 transition resize-none placeholder-gray-600"
          placeholder="Tell us about your project..."
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} />
      </motion.div>

      {/* Button */}
      <motion.button
        type="submit"
        disabled={state.submitting}
        className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black text-lg rounded-xl hover:from-purple-700 hover:to-blue-700 transition transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        {state.submitting ? "Sending..." : "Send Message"}
      </motion.button>
    </motion.form>
  );
}