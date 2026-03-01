import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function PricingSection() {
  const tiers = [
    {
      name: "Starter",
      price: 9999,
      description: "Perfect for small businesses just starting out",
      features: [
        "WhatsApp Bot Automation",
        "Razorpay Integration",
        "Up to 500 messages/month",
        "Basic Analytics",
        "Email Support",
      ],
      isPopular: false,
    },
    {
      name: "Growth",
      price: 24999,
      description: "Most popular for scaling businesses",
      features: [
        "Everything in Starter",
        "Unlimited Messages",
        "Advanced Analytics",
        "Custom Workflows",
        "Priority Support",
        "API Access",
        "Team Collaboration",
      ],
      isPopular: true,
    },
    {
      name: "Enterprise",
      price: 49999,
      description: "For large operations with custom needs",
      features: [
        "Everything in Growth",
        "White-label Solution",
        "Dedicated Account Manager",
        "Custom Integration",
        "SLA Guarantee",
        "Advanced Security",
        "24/7 Phone Support",
      ],
      isPopular: false,
    },
  ];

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
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-400 text-lg mb-6">
            First month free on all plans. No credit card required.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {tiers.map((tier, index) => (
            <motion.div key={index} variants={cardVariants}>
              <PricingCard tier={tier} />
            </motion.div>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mt-12 text-sm"
        >
          All prices in INR. First month free on all plans. Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}

function PricingCard({ tier }: { tier: any }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`relative group rounded-xl overflow-hidden transition-all duration-300 ${
        tier.isPopular
          ? "ring-2 ring-cyan/50 md:scale-105"
          : "border border-gray-700"
      }`}
    >
      {/* Popular badge */}
      {tier.isPopular && (
        <motion.div
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan via-cyan to-transparent bg-[length:200%_auto]"
        />
      )}

      <motion.div
        className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity ${
          tier.isPopular ? "opacity-10" : ""
        }`}
        style={{
          background: tier.isPopular
            ? "linear-gradient(135deg, #00f2ff 0%, transparent 100%)"
            : "none",
        }}
      />

      <div
        className={`p-8 backdrop-blur-sm relative z-10 h-full flex flex-col ${
          tier.isPopular
            ? "bg-gradient-to-br from-cyan/10 to-transparent"
            : "bg-card/40"
        }`}
      >
        {tier.isPopular && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-4 w-fit"
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30">
              Most Popular
            </span>
          </motion.div>
        )}

        {/* Tier name */}
        <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
        <p className="text-sm text-gray-400 mb-6">{tier.description}</p>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-white">₹{tier.price.toLocaleString()}</span>
            <span className="text-gray-400">/month</span>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-spring-green mt-2 font-mono"
          >
            First month free
          </motion.p>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all duration-300 ${
            tier.isPopular
              ? "bg-cyan text-background hover:shadow-lg hover:shadow-cyan/50 hover:translate-y-[-4px]"
              : "border border-gray-600 text-white hover:border-cyan hover:bg-cyan/5 hover:translate-y-[-4px]"
          }`}
        >
          Get Started
        </motion.button>

        {/* Features */}
        <div className="space-y-4 flex-grow">
          {tier.features.map((feature: string, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex items-start gap-3"
            >
              <Check className="w-5 h-5 text-spring-green flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
