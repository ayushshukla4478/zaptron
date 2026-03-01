import { motion } from "framer-motion";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const lineVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-5xl w-full">
        {/* NEW Badge */}
        <motion.div
          variants={badgeVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan/30 bg-cyan/5 backdrop-blur-sm">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-spring-green"
            />
            <span className="text-sm font-mono text-cyan">NEW</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.h1 variants={lineVariants} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-white">Your business.</span>
          </motion.h1>

          <motion.h1 variants={lineVariants} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-cyan">Fully automated.</span>
          </motion.h1>

          <motion.h1 variants={lineVariants} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-spring-green">Zero manual work.</span>
          </motion.h1>
        </motion.div>

        {/* Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 text-center"
        >
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Zero technical knowledge required. We handle the API keys, the webhooks, and the hosting. 
            <br />
            <span className="text-cyan font-medium">You just handle the new customers.</span>
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="px-8 py-4 bg-cyan text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan/50 transition-all duration-300 hover:translate-y-[-4px]">
            Automate Your Business
          </button>
          <button className="px-8 py-4 border border-cyan/40 text-cyan font-semibold rounded-lg hover:border-cyan hover:bg-cyan/5 transition-all duration-300 hover:translate-y-[-4px]">
            See Demo
          </button>
        </motion.div>

        {/* Floating Trust Signal */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-gray-400 font-mono">
            Already trusted by 200+ Indian SMBs • WhatsApp Razorpay Integrated
          </p>
        </motion.div>
      </div>
    </section>
  );
}
