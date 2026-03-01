import { motion } from "framer-motion";
import { Utensils, Scissors, ShoppingBag, Smartphone, Briefcase, Zap } from "lucide-react";

export default function IndustryGridSection() {
  const industries = [
    {
      icon: Utensils,
      title: "Tiffin Services",
      description: "Automate daily orders and deliveries",
      color: "from-cyan",
      accentColor: "cyan",
    },
    {
      icon: Scissors,
      title: "Salons & Spas",
      description: "Booking automation & reminders",
      color: "from-spring-green",
      accentColor: "spring-green",
    },
    {
      icon: ShoppingBag,
      title: "E-Commerce",
      description: "Order processing & inventory sync",
      color: "from-royal-purple",
      accentColor: "royal-purple",
    },
    {
      icon: Smartphone,
      title: "Tech Support",
      description: "Ticket automation & FAQs",
      color: "from-cyan",
      accentColor: "cyan",
    },
    {
      icon: Briefcase,
      title: "Consultants",
      description: "Lead qualification & scheduling",
      color: "from-spring-green",
      accentColor: "spring-green",
    },
    {
      icon: Zap,
      title: "Custom Solutions",
      description: "Tailored workflows for your business",
      color: "from-royal-purple",
      accentColor: "royal-purple",
    },
  ];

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
            Built for Every Industry
          </h2>
          <p className="text-gray-400 text-lg">
            From salons to wholesalers, we automate what matters
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <IndustryCard key={index} industry={industry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustryCard({
  industry,
  index,
}: {
  industry: {
    icon: any;
    title: string;
    description: string;
    color: string;
    accentColor: string;
  };
  index: number;
}) {
  const Icon = industry.icon;

  const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
    cyan: {
      bg: "bg-cyan/10",
      text: "text-cyan group-hover:text-cyan",
      border: "group-hover:border-cyan/70",
      glow: "rgba(0, 242, 255, 0.15)"
    },
    "spring-green": {
      bg: "bg-spring-green/10",
      text: "text-spring-green group-hover:text-spring-green",
      border: "group-hover:border-spring-green/70",
      glow: "rgba(0, 255, 136, 0.15)"
    },
    "royal-purple": {
      bg: "bg-royal-purple/10",
      text: "text-royal-purple group-hover:text-royal-purple",
      border: "group-hover:border-royal-purple/70",
      glow: "rgba(138, 43, 226, 0.15)"
    },
  };

  const styles = colorMap[industry.accentColor] || colorMap.cyan;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <motion.div
        className={`p-6 rounded-lg border border-gray-700 bg-card/40 backdrop-blur-sm overflow-hidden transition-all duration-300 cursor-pointer ${styles.border}`}
        initial={{ borderColor: "rgb(55, 65, 81)" }}
      >
        {/* Glow effect on hover */}
        <motion.div
          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg`}
          style={{
            background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${styles.glow} 0%, transparent 80%)`,
          }}
        />

        <div className="relative z-10">
          {/* Icon Container */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
            className={`w-12 h-12 rounded-lg ${styles.bg} flex items-center justify-center mb-4 transition-all duration-300`}
          >
            <Icon
              className={`w-6 h-6 transition-all duration-300 ${styles.text}`}
            />
          </motion.div>

          {/* Content */}
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan transition-colors">
            {industry.title}
          </h3>
          <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
            {industry.description}
          </p>

          {/* Arrow indicator */}
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
            className="mt-4 text-cyan opacity-0 group-hover:opacity-100 transition-opacity text-sm"
          >
            Learn more →
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
