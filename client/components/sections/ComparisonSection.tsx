import { motion } from "framer-motion";

export default function ComparisonSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className="text-white">The Old Way </span>
            <span className="text-gray-500">vs </span>
            <span className="text-cyan">Zaptron Way</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Manual Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-8 rounded-lg border border-gray-700 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-colors"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Manual Work</h3>
            
            {/* Flow diagram for manual process */}
            <div className="space-y-8">
              <FlowStep 
                number="1"
                title="Customer Inquiry"
                description="WhatsApp message arrives"
                isManual={true}
              />
              
              <div className="flex justify-center">
                <svg width="2" height="40" className="stroke-gray-600" strokeDasharray="4">
                  <line x1="1" y1="0" x2="1" y2="40" strokeWidth="2" />
                </svg>
              </div>

              <FlowStep 
                number="2"
                title="Wait for Response"
                description="Human reads & responds"
                isManual={true}
                hasDelay={true}
              />

              <div className="flex justify-center">
                <svg width="2" height="40" className="stroke-gray-600" strokeDasharray="4">
                  <line x1="1" y1="0" x2="1" y2="40" strokeWidth="2" />
                </svg>
              </div>

              <FlowStep 
                number="3"
                title="Manual Payment"
                description="Send payment link manually"
                isManual={true}
              />

              <div className="flex justify-center">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-red-400 text-sm font-mono"
                >
                  ✗ Lost orders • Missed conversions
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Zaptron Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="p-8 rounded-lg border border-cyan/40 bg-card/50 backdrop-blur-sm hover:bg-cyan/10 transition-all hover:border-cyan/70"
          >
            <h3 className="text-2xl font-bold text-cyan mb-8">Zaptron Way</h3>
            
            {/* Flow diagram for Zaptron process */}
            <div className="space-y-8">
              <FlowStep 
                number="1"
                title="Customer Inquiry"
                description="WhatsApp message arrives"
                isManual={false}
              />
              
              <motion.div 
                className="flex justify-center"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <svg width="2" height="40" className="stroke-cyan">
                  <line x1="1" y1="0" x2="1" y2="40" strokeWidth="2" />
                </svg>
              </motion.div>

              <FlowStep 
                number="2"
                title="Instant Response"
                description="AI sends menu & options"
                isManual={false}
              />

              <motion.div 
                className="flex justify-center"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
              >
                <svg width="2" height="40" className="stroke-cyan">
                  <line x1="1" y1="0" x2="1" y2="40" strokeWidth="2" />
                </svg>
              </motion.div>

              <FlowStep 
                number="3"
                title="Auto Payment"
                description="Razorpay link generated"
                isManual={false}
              />

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-spring-green text-sm font-mono"
              >
                ✓ 4 hours saved • 100% conversion • Instant
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FlowStep({
  number,
  title,
  description,
  isManual,
  hasDelay,
}: {
  number: string;
  title: string;
  description: string;
  isManual: boolean;
  hasDelay?: boolean;
}) {
  return (
    <motion.div
      animate={hasDelay ? { x: [0, -5, 0] } : undefined}
      transition={hasDelay ? { duration: 0.5, repeat: Infinity, repeatDelay: 2 } : undefined}
      className="flex items-start gap-4"
    >
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
          isManual
            ? "bg-gray-700 text-gray-300"
            : "bg-cyan/20 text-cyan border border-cyan"
        }`}
      >
        {number}
      </div>
      <div>
        <h4 className={`font-semibold ${isManual ? "text-gray-300" : "text-cyan"}`}>
          {title}
        </h4>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </motion.div>
  );
}
