import { useState } from "react";
import { motion } from "framer-motion";

export default function SavingsCalculatorSection() {
  const [messagesPerDay, setMessagesPerDay] = useState(50);

  // Calculate savings
  const hoursPerDay = (messagesPerDay * 3) / 60; // 3 mins per message
  const hoursSaved = hoursPerDay * 5; // 5 working days
  const monthlyHours = hoursSaved * 4;
  const missedBookings = (messagesPerDay * 5 * 250) / 100; // ₹250 avg value, 100% conversion
  const monthlySavings = missedBookings * 4;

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
            Calculate Your Savings
          </h2>
          <p className="text-gray-400 text-lg">
            See how much time and money Zaptron saves for your business
          </p>
        </motion.div>

        <div className="bg-gradient-to-br from-card/50 to-transparent backdrop-blur-sm border border-gray-700 rounded-xl p-8 md:p-12">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <label className="block mb-6">
              <span className="text-white text-lg font-semibold mb-4 block">
                How many WhatsApp messages do you answer daily?
              </span>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="500"
                  value={messagesPerDay}
                  onChange={(e) => setMessagesPerDay(Number(e.target.value))}
                  className="flex-grow h-3 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-cyan to-spring-green"
                  style={{
                    background: `linear-gradient(to right, rgb(0, 242, 255) 0%, rgb(0, 255, 136) ${
                      (messagesPerDay / 500) * 100
                    }%, rgb(55, 65, 81) ${(messagesPerDay / 500) * 100}%, rgb(55, 65, 81) 100%)`,
                  }}
                />
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                  className="px-6 py-3 rounded-lg bg-cyan/10 border border-cyan/30 text-cyan font-semibold min-w-fit"
                >
                  {messagesPerDay} msg/day
                </motion.div>
              </div>
            </label>
          </motion.div>

          {/* Results Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, staggerChildren: 0.1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Time Saved */}
            <ResultCard
              title="Time Saved Monthly"
              value={`${monthlyHours.toFixed(0)}`}
              unit="hours"
              icon="⏱️"
              color="cyan"
              delay={0}
            />

            {/* Revenue Impact */}
            <ResultCard
              title="Prevented Missed Bookings"
              value={`₹${monthlySavings.toLocaleString()}`}
              unit="monthly"
              icon="💰"
              color="spring-green"
              delay={0.1}
            />
          </motion.div>

          {/* Bottom insight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-8 p-6 rounded-lg bg-royal-purple/10 border border-royal-purple/30"
          >
            <p className="text-gray-300 text-center">
              <span className="text-royal-purple font-semibold">💡 Insight:</span> With Zaptron,{" "}
              <span className="text-spring-green font-semibold">{monthlyHours.toFixed(0)} hours</span> of
              manual work gets eliminated every month, plus{" "}
              <span className="text-cyan font-semibold">
                ₹{monthlySavings.toLocaleString()}
              </span>{" "}
              in recovered revenue.
            </p>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-4 bg-gradient-to-r from-cyan to-spring-green text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan/50 transition-all duration-300 hover:translate-y-[-4px]">
            Start Your Automation Today
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function ResultCard({
  title,
  value,
  unit,
  icon,
  color,
  delay,
}: {
  title: string;
  value: string;
  unit: string;
  icon: string;
  color: string;
  delay: number;
}) {
  const colorMap: Record<string, { border: string; bg: string; text: string }> = {
    cyan: { border: "border-cyan/40", bg: "bg-cyan/5", text: "text-cyan" },
    "spring-green": { border: "border-spring-green/40", bg: "bg-spring-green/5", text: "text-spring-green" },
    "royal-purple": { border: "border-royal-purple/40", bg: "bg-royal-purple/5", text: "text-royal-purple" },
  };

  const styles = colorMap[color] || colorMap.cyan;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      viewport={{ once: true }}
      className={`p-6 rounded-lg border ${styles.border} ${styles.bg} backdrop-blur-sm`}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-gray-300 text-sm font-semibold">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className={`text-4xl font-bold ${styles.text} mb-1`}>{value}</div>
        <div className="text-gray-400 text-sm">{unit}</div>
      </motion.div>
    </motion.div>
  );
}
