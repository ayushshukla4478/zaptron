import { motion } from "framer-motion";

export default function TerminalProofSection() {
  const proofs = [
    {
      time: "14:02:01",
      message: 'WhatsApp Bot deployed for "Sharma Wholesale"',
      color: "text-spring-green",
    },
    {
      time: "14:02:05",
      message: "Payment link generated: ₹4,500",
      color: "text-cyan",
    },
    {
      time: "14:02:10",
      message: "Order confirmed. Inventory updated.",
      color: "text-spring-green",
    },
    {
      time: "14:02:15",
      message: "Customer notified via WhatsApp",
      color: "text-cyan",
    },
    {
      time: "14:02:20",
      message: "Total time saved: 4 hours 32 minutes",
      color: "text-royal-purple",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Real Results, Real Impact
          </h2>
          <p className="text-gray-400 text-lg">
            See what's happening inside Zaptron right now
          </p>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border border-gray-700 rounded-lg overflow-hidden bg-black/50 backdrop-blur-sm"
        >
          {/* Terminal Header */}
          <div className="bg-gray-900 px-4 py-3 border-b border-gray-700 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-spring-green" />
            </div>
            <span className="text-gray-400 text-sm ml-4 font-mono">zaptron@dashboard ~ %</span>
          </div>

          {/* Terminal Content */}
          <div className="p-6 font-mono text-sm">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-gray-400 mb-4"
            >
              <span className="text-cyan">$</span> zaptron log --success
            </motion.div>

            <div className="space-y-3">
              {proofs.map((proof, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <span className="text-gray-600 flex-shrink-0">
                    [{proof.time}]
                  </span>
                  <span className={`${proof.color}`}>
                    {proof.message}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Cursor animation */}
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="mt-4 text-cyan inline-block"
            >
              ▌
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Below Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 grid md:grid-cols-3 gap-8"
        >
          <StatCard number="200+" label="Active Businesses" icon="🚀" />
          <StatCard number="50K+" label="Messages/Day" icon="💬" />
          <StatCard number="₹2Cr+" label="Processed" icon="💰" />
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({
  number,
  label,
  icon,
}: {
  number: string;
  label: string;
  icon: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="p-6 rounded-lg border border-gray-700 bg-card/40 backdrop-blur-sm text-center hover:border-cyan/50 transition-colors"
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-3xl font-bold text-cyan mb-2">{number}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </motion.div>
  );
}
