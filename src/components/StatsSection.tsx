import { motion } from 'framer-motion';
import { stats, pricingPlans } from '../data/mockData';

export default function StatsSection() {
  return (
    <>
      <section className="relative py-16 md:py-20 bg-gradient-to-r from-[#007BFF]/10 via-[#7B1FA2]/10 to-[#40E0D0]/10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <motion.p
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, delay: i * 0.1 }}
                  className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                >
                  {stat.value}
                </motion.p>
                <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="tarifs" className="relative py-24 md:py-32 bg-[#0d0d20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#40E0D0] text-sm font-semibold uppercase tracking-widest">Tarifs</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Des offres pour chaque{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#92FE9D]">
                ambition
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className={`relative p-8 rounded-2xl border ${
                  plan.popular
                    ? 'border-[#40E0D0]/50 bg-gradient-to-b from-[#40E0D0]/10 to-transparent shadow-lg shadow-[#40E0D0]/10'
                    : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-semibold text-[#0a0a1a] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full">
                    Populaire
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-gray-400 text-sm mt-2">{plan.description}</p>
                <div className="mt-6 mb-8">
                  <span className="text-4xl md:text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400"> EUR/mois</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                      <svg className="w-5 h-5 text-[#92FE9D] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#0a0a1a]'
                      : 'border border-white/20 text-white hover:bg-white/5'
                  }`}
                >
                  Choisir {plan.name}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
