import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white rounded-3xl shadow-lg mx-4">
        <motion.h1
          className="text-5xl font-extrabold mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Build Your Dream Portfolio
        </motion.h1>
        <motion.p
          className="text-lg text-white/90 mb-8 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Generate professional resumes and portfolios in minutes. Save them, share them, and get noticed — all with our modern, easy-to-use portfolio generator.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Link
            to="/resume"
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-3 rounded-xl shadow-md transition-transform hover:scale-105"
          >
            Get Started
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-10 text-gray-700">
        <FeatureCard
          title="📄 Smart Resume Builder"
          description="Create beautiful, structured resumes that highlight your strengths using our guided forms."
        />
        <FeatureCard
          title="☁️ Cloud Sync with Supabase"
          description="Your data stays safe and easily accessible anywhere with secure Supabase integration."
        />
        <FeatureCard
          title="⚡ Instant PDF Export"
          description="Download polished, print-ready resumes with a single click using our integrated PDF generator."
        />
      </section>

      {/* Call to Action Section */}
      <section className="text-center py-16 bg-gray-100 rounded-3xl mx-4 mb-10 shadow-inner">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Ready to craft your next big opportunity?
        </h2>
        <p className="text-gray-600 mb-6">
          Join thousands of users building their dream portfolios right now.
        </p>
        <Link
          to="/register"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition-transform hover:scale-105"
        >
          Create Free Account
        </Link>
      </section>
    </main>
  );
}

function FeatureCard({ title, description }) {
  return (
    <motion.div
      className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all border border-gray-100"
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}
