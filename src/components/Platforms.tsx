import { motion } from 'framer-motion';
import { platforms } from '../data/mockData';

export default function Platforms() {
  return (
    <section id="plateformes" className="relative py-24 md:py-32 bg-[#0a0a1a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#007BFF] text-sm font-semibold uppercase tracking-widest">Integrations</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Connectez toutes vos{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#40E0D0]">
                plateformes preferees
              </span>
            </h2>
            <p className="mt-4 text-gray-400 text-lg leading-relaxed">
              Liez vos comptes en quelques clics. PulseSocial synchronise automatiquement vos donnees pour une gestion unifiee et sans friction.
            </p>

            <div className="mt-8 space-y-4">
              {platforms.map((platform, i) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 8 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all group cursor-default"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: platform.color === '#FFFFFF' ? '#333' : platform.color }}
                    >
                      {platform.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-medium">{platform.name}</p>
                      <p className="text-gray-500 text-sm">{platform.followers} abonnes</p>
                    </div>
                  </div>
                  <span className="text-[#92FE9D] text-sm font-semibold">{platform.growth}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                alt="Analyses de performance"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0a1a]/80 via-transparent to-[#007BFF]/20" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -left-6 right-6 md:right-auto md:w-72 p-5 rounded-xl bg-[#0a0a1a]/95 backdrop-blur-xl border border-white/10 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#0a0a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Performance du mois</p>
                  <p className="text-[#92FE9D] text-lg font-bold">+47% engagement</p>
                </div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '75%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
