import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Automate or Fall Behind
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Stop losing money to manual work. Let Zaptron handle WhatsApp, payments, and orders—so you can focus on growth.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-cyan to-spring-green text-background font-bold rounded-lg hover:shadow-2xl hover:shadow-cyan/50 transition-all duration-300 flex items-center justify-center gap-2 hover:translate-y-[-4px] group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-gray-600 text-white font-bold rounded-lg hover:border-cyan hover:bg-cyan/5 transition-all duration-300 hover:translate-y-[-4px]"
            >
              Schedule Demo
            </motion.button>
          </div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-3 text-gray-400 text-sm"
          >
            <p>✓ No credit card required • First month free</p>
            <p>✓ Setup in 5 minutes • No technical knowledge needed</p>
            <p>✓ 24/7 support • Cancel anytime</p>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-gray-700"
        >
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <FooterSection
              title="Product"
              links={["Features", "Pricing", "Security", "Roadmap"]}
            />
            <FooterSection
              title="Company"
              links={["About", "Blog", "Careers", "Contact"]}
            />
            <FooterSection
              title="Resources"
              links={["Documentation", "API", "Community", "Status"]}
            />
            <FooterSection
              title="Legal"
              links={["Privacy", "Terms", "Compliance", "Trust"]}
            />
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>© 2024 Zaptron. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-cyan transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-cyan transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-cyan transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FooterSection({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h4 className="text-white font-semibold mb-4">{title}</h4>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-gray-400 hover:text-cyan transition-colors text-sm"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
