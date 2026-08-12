import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const words = ['Centralisez.', 'Planifiez.', 'Analysez.', 'Dominez.'];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="accueil" ref={ref} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[#0a0a1a]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,123,255,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(123,31,162,0.12)_0%,_transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#007BFF]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#7B1FA2]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#92FE9D] animate-pulse" />
              <span className="text-sm text-[#40E0D0]">Nouveau : Analyses IA disponibles</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              Vos reseaux sociaux,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]">
                une seule plateforme
              </span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-8 h-10">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.15, duration: 0.5 }}
                  className="text-lg sm:text-xl font-medium text-gray-400"
                >
                  {word}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed"
            >
              PulseSocial centralise vos comptes, programme vos publications et analyse vos performances pour maximiser votre impact digital.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,201,255,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 text-base font-semibold text-[#0a0a1a] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
              >
                Commencer gratuitement
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 text-base font-medium text-white border border-white/20 rounded-full hover:border-[#40E0D0]/50 hover:bg-white/5 transition-all"
              >
                Voir la demo
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((n) => (
                  <img
                    key={n}
                    src={`https://images.unsplash.com/photo-${n === 1 ? '1494790108377-be9c29b29330' : n === 2 ? '1507003211169-0a1dd7228f2d' : n === 3 ? '1438761681033-6461ffad8d80' : '1472099645785-5658abf4ff4e'}?w=80&h=80&fit=crop&crop=face`}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-[#0a0a1a] object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-white font-semibold">+2 400 utilisateurs</p>
                <p className="text-sm text-gray-500">nous font confiance</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative perspective-1000"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-[#007BFF]/20">
              <img
                src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop"
                alt="Gestion des reseaux sociaux"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white text-sm font-medium">Engagement cette semaine</span>
                  <span className="text-[#92FE9D] text-sm font-bold">+34%</span>
                </div>
                <div className="flex gap-1.5 h-12 items-end">
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 1.2 + i * 0.08, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-[#007BFF] to-[#40E0D0] rounded-sm"
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-[#7B1FA2]/90 backdrop-blur-xl rounded-xl p-3 sm:p-4 border border-white/20 shadow-xl"
            >
              <p className="text-white text-xs sm:text-sm font-medium">Publications planifiees</p>
              <p className="text-2xl sm:text-3xl font-bold text-[#92FE9D]">127</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-[#007BFF]/90 backdrop-blur-xl rounded-xl p-3 sm:p-4 border border-white/20 shadow-xl"
            >
              <p className="text-white text-xs sm:text-sm font-medium">Portee totale</p>
              <p className="text-2xl sm:text-3xl font-bold text-white">1.2M</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
