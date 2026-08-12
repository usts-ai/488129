import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="relative py-24 md:py-32 bg-[#0a0a1a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/20 via-[#7B1FA2]/20 to-[#40E0D0]/20" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#007BFF]/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Pret a transformer votre{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]">
              presence digitale
            </span>{' '}
            ?
          </h2>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Rejoignez des milliers de professionnels qui optimisent leurs reseaux sociaux avec PulseSocial. Essai gratuit de 14 jours, sans carte bancaire.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(0,201,255,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-10 py-4 text-base font-semibold text-[#0a0a1a] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full"
            >
              Demarrer maintenant
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-10 py-4 text-base font-medium text-white border border-white/20 rounded-full hover:bg-white/5 transition-all"
            >
              Contacter l equipe
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
