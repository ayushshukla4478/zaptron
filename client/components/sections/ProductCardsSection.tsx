import { motion } from "framer-motion";
import { MessageCircle, CreditCard, BarChart3 } from "lucide-react";

export default function ProductCardsSection() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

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
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Bento-Style Product Suite
          </h2>
          <p className="text-gray-400 text-lg">
            Modular automation built for Indian SMBs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* WhatsApp Bot Card */}
          <motion.div variants={cardVariants} className="lg:col-span-2">
            <ProductCard
              title="WhatsApp Bot Automation"
              description="Instantly respond to customer queries, send product catalogs, and collect orders—all on WhatsApp."
              icon={MessageCircle}
              color="cyan"
              gradient="from-cyan/20 to-transparent"
            >
              <WhatsAppDiagram />
            </ProductCard>
          </motion.div>

          {/* Payment Card */}
          <motion.div variants={cardVariants}>
            <ProductCard
              title="Razorpay Integration"
              description="Automated payment links generate instantly. Orders confirmed in seconds."
              icon={CreditCard}
              color="spring-green"
              gradient="from-spring-green/20 to-transparent"
            >
              <PaymentAnimation />
            </ProductCard>
          </motion.div>

          {/* Analytics Card */}
          <motion.div variants={cardVariants}>
            <ProductCard
              title="Real-Time Analytics"
              description="Track revenue, orders, and customer insights on one dashboard."
              icon={BarChart3}
              color="royal-purple"
              gradient="from-royal-purple/20 to-transparent"
            >
              <AnalyticsAnimation />
            </ProductCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({
  title,
  description,
  icon: Icon,
  color,
  gradient,
  children,
}: {
  title: string;
  description: string;
  icon: any;
  color: string;
  gradient: string;
  children: React.ReactNode;
}) {
  const colorMap: Record<string, { border: string; bg: string; icon: string; gradient: string }> = {
    cyan: { border: "border-cyan/20 hover:border-cyan/50", bg: "bg-cyan/10", icon: "text-cyan", gradient: "from-cyan/20" },
    "spring-green": { border: "border-spring-green/20 hover:border-spring-green/50", bg: "bg-spring-green/10", icon: "text-spring-green", gradient: "from-spring-green/20" },
    "royal-purple": { border: "border-royal-purple/20 hover:border-royal-purple/50", bg: "bg-royal-purple/10", icon: "text-royal-purple", gradient: "from-royal-purple/20" },
  };

  const colorStyles = colorMap[color] || colorMap.cyan;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`group relative p-8 rounded-xl border bg-gradient-to-br ${colorStyles.gradient} bg-card/30 backdrop-blur-sm overflow-hidden transition-all duration-300 ${colorStyles.border}`}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className={`w-12 h-12 rounded-lg ${colorStyles.bg} flex items-center justify-center mb-4`}>
              <Icon className={`w-6 h-6 ${colorStyles.icon}`} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-400">{description}</p>
          </div>
        </div>

        {children}
      </div>
    </motion.div>
  );
}

function WhatsAppDiagram() {
  return (
    <div className="mt-8 h-72 flex items-center justify-center px-4">
      <svg viewBox="0 0 650 220" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Phone Icon */}
        <motion.g
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <rect x="15" y="35" width="75" height="130" rx="8" fill="none" stroke="#00f2ff" strokeWidth="2" />
          <text x="52.5" y="110" textAnchor="middle" fill="#00f2ff" fontSize="11" fontFamily="monospace">
            WhatsApp
          </text>
        </motion.g>

        {/* Animated line with dot */}
        <motion.g>
          <line
            x1="90"
            y1="100"
            x2="155"
            y2="100"
            stroke="#00f2ff"
            strokeWidth="2"
            opacity="0.6"
          />
          <motion.circle
            cx="90"
            cy="100"
            r="5"
            fill="#00f2ff"
            filter="url(#glow)"
            animate={{
              cx: [90, 155],
              opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>

        {/* Zaptron Engine */}
        <motion.g
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          transformOrigin="220 100"
        >
          <rect x="160" y="45" width="120" height="110" rx="8" fill="none" stroke="#00ff88" strokeWidth="2" />
          <text x="220" y="95" textAnchor="middle" fill="#00ff88" fontSize="11" fontFamily="monospace" fontWeight="600">
            Zaptron
          </text>
          <text x="220" y="110" textAnchor="middle" fill="#00ff88" fontSize="11" fontFamily="monospace">
            Engine
          </text>
        </motion.g>

        {/* Line to payment */}
        <motion.g>
          <line
            x1="280"
            y1="100"
            x2="345"
            y2="100"
            stroke="#00ff88"
            strokeWidth="2"
            opacity="0.6"
          />
          <motion.circle
            cx="280"
            cy="100"
            r="5"
            fill="#00ff88"
            filter="url(#glow-green)"
            animate={{
              cx: [280, 345],
              opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
        </motion.g>

        {/* Razorpay Icon */}
        <motion.g
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          transformOrigin="385 100"
        >
          <rect x="345" y="35" width="80" height="130" rx="8" fill="none" stroke="#8a2be2" strokeWidth="2" />
          <text x="385" y="110" textAnchor="middle" fill="#8a2be2" fontSize="11" fontFamily="monospace">
            Razorpay
          </text>
        </motion.g>

        {/* Success checkmark */}
        <motion.g
          animate={{
            scale: [0, 1.2, 1],
            opacity: [0, 1, 1, 0],
          }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1.4 }}
          transformOrigin="480 100"
        >
          <circle cx="480" cy="100" r="22" fill="none" stroke="#00ff88" strokeWidth="2" />
          <path d="M470 100 L475 105 L490 90" stroke="#00ff88" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>

        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-green">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    </div>
  );
}

function PaymentAnimation() {
  return (
    <div className="mt-6 h-40 flex items-center justify-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1.5 }}
        className="flex flex-col items-center gap-3"
      >
        <div className="w-16 h-16 rounded-full bg-spring-green/20 border-2 border-spring-green flex items-center justify-center">
          <motion.svg
            className="w-8 h-8 text-spring-green"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20 6L9 17l-5-5" />
          </motion.svg>
        </div>
        <div className="text-center">
          <p className="text-spring-green font-mono text-sm">Payment Confirmed</p>
          <p className="text-gray-500 text-xs">₹4,500 received</p>
        </div>
      </motion.div>
    </div>
  );
}

function AnalyticsAnimation() {
  return (
    <div className="mt-6 h-40 flex items-center justify-center">
      <svg viewBox="0 0 200 120" className="w-full h-full">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.rect
            key={i}
            x={40 + i * 30}
            y={80 - 20 * (i + 1)}
            width="20"
            height={20 * (i + 1)}
            fill="url(#barGradient)"
            rx="2"
            animate={{ height: [20 * (i + 1), 30 * (i + 1), 20 * (i + 1)] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
        <defs>
          <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="100%" stopColor="#00f2ff" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
