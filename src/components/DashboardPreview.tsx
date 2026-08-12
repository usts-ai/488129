import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { chartData, scheduledPosts } from '../data/mockData';

function EngagementChart() {
  const maxVal = 100;
  const width = 100;
  const height = 60;
  const padding = 4;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const points = chartData.map((d, i) => ({
    x: padding + (i / (chartData.length - 1)) * chartWidth,
    y: padding + chartHeight - (d.engagement / maxVal) * chartHeight,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padding + chartHeight} L ${points[0].x} ${padding + chartHeight} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00C9FF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#00C9FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={areaPath}
        fill="url(#chartGradient)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
      <motion.path
        d={linePath}
        fill="none"
        stroke="#00C9FF"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="1.5"
          fill="#92FE9D"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.1 }}
        />
      ))}
    </svg>
  );
}

function DonutChart() {
  const segments = [
    { value: 35, color: '#E4405F', label: 'Instagram' },
    { value: 28, color: '#1877F2', label: 'Facebook' },
    { value: 22, color: '#0A66C2', label: 'LinkedIn' },
    { value: 15, color: '#FFFFFF', label: 'X' },
  ];

  let cumulative = 0;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        {segments.map((seg, i) => {
          const dash = (seg.value / 100) * circumference;
          const offset = (cumulative / 100) * circumference;
          cumulative += seg.value;
          return (
            <motion.circle
              key={seg.label}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="12"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              initial={{ strokeDasharray: `0 ${circumference}` }}
              whileInView={{ strokeDasharray: `${dash} ${circumference - dash}` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.15 }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-white">84%</p>
          <p className="text-xs text-gray-400">Engagement</p>
        </div>
      </div>
    </div>
  );
}

const tabs = ['Vue generale', 'Publications', 'Analyses'];

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="dashboard" className="relative py-24 md:py-32 bg-[#0d0d20] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(123,31,162,0.08)_0%,_transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[#7B1FA2] text-sm font-semibold uppercase tracking-widest">Tableau de bord</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Pilotez votre strategie en{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]">
              temps reel
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl md:rounded-3xl border border-white/10 bg-[#0a0a1a]/80 backdrop-blur-xl overflow-hidden shadow-2xl shadow-[#7B1FA2]/10"
        >
          <div className="flex items-center gap-2 px-4 md:px-6 py-3 md:py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-4 py-1 rounded-lg bg-white/5 text-xs text-gray-400 hidden sm:block">
                app.pulsesocial.io/dashboard
              </div>
            </div>
          </div>

          <div className="p-4 md:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white">Bonjour, Marie</h3>
                <p className="text-gray-400 text-sm mt-1">Voici un apercu de vos performances</p>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {tabs.map((tab, i) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      activeTab === i
                        ? 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 0 && (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[
                      { label: 'Abonnes totaux', value: '29.2K', change: '+12%', color: '#00C9FF' },
                      { label: 'Publications', value: '127', change: '+8%', color: '#92FE9D' },
                      { label: 'Engagement', value: '8.4%', change: '+24%', color: '#7B1FA2' },
                      { label: 'Portee', value: '1.2M', change: '+18%', color: '#40E0D0' },
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.03 }}
                        className="p-4 md:p-5 rounded-xl bg-white/[0.03] border border-white/10"
                      >
                        <p className="text-gray-400 text-xs md:text-sm">{stat.label}</p>
                        <p className="text-2xl md:text-3xl font-bold text-white mt-1">{stat.value}</p>
                        <p className="text-sm font-medium mt-1" style={{ color: stat.color }}>{stat.change}</p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeTab === 1 && (
                  <div className="space-y-3 mb-6">
                    {scheduledPosts.map((post, i) => (
                      <motion.div
                        key={post.content}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#40E0D0]/30 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center text-white text-xs font-bold">
                            {post.platform.slice(0, 2)}
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{post.content}</p>
                            <p className="text-gray-500 text-xs">{post.platform} - {post.time}</p>
                          </div>
                        </div>
                        <span className={`self-start sm:self-center px-3 py-1 rounded-full text-xs font-medium ${
                          post.status === 'Planifie' ? 'bg-[#92FE9D]/20 text-[#92FE9D]' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {post.status}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeTab === 2 && (
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
                      <p className="text-gray-400 text-sm mb-4">Repartition par plateforme</p>
                      <DonutChart />
                      <div className="grid grid-cols-2 gap-2 mt-4">
                        {['Instagram 35%', 'Facebook 28%', 'LinkedIn 22%', 'X 15%'].map((l) => (
                          <p key={l} className="text-xs text-gray-400">{l}</p>
                        ))}
                      </div>
                    </div>
                    <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
                      <p className="text-gray-400 text-sm mb-4">Tendances engagement</p>
                      <div className="h-32">
                        <EngagementChart />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 0 && (
                  <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
                    <div className="lg:col-span-2 p-5 rounded-xl bg-white/[0.03] border border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-gray-400 text-sm">Engagement sur 7 jours</p>
                        <span className="text-[#92FE9D] text-sm font-medium">+34%</span>
                      </div>
                      <div className="h-40 md:h-48">
                        <EngagementChart />
                      </div>
                      <div className="flex justify-between mt-3">
                        {chartData.map((d) => (
                          <span key={d.day} className="text-xs text-gray-500">{d.day}</span>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
                      <p className="text-gray-400 text-sm mb-4">Repartition audience</p>
                      <DonutChart />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
