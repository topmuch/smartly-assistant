'use client'

import { motion } from 'framer-motion'

const airlinesRow1 = [
  { code: 'ET', name: 'Ethiopian Airlines', color: '#006B3F' },
  { code: 'SA', name: 'South African Airways', color: '#003B6F' },
  { code: 'AF', name: 'Air France', color: '#002157' },
  { code: 'TK', name: 'Turkish Airlines', color: '#C70A0C' },
  { code: 'QR', name: 'Qatar Airways', color: '#5C0632' },
  { code: 'EK', name: 'Emirates', color: '#D71921' },
]

const airlinesRow2 = [
  { code: 'AT', name: 'Royal Air Maroc', color: '#C1272D' },
  { code: 'KQ', name: 'Kenya Airways', color: '#003B6F' },
  { code: 'MS', name: 'EgyptAir', color: '#003399' },
  { code: 'RJ', name: 'Royal Jordanian', color: '#8B1A1A' },
  { code: 'SN', name: 'Brussels Airlines', color: '#003366' },
]

export default function ExecPartners() {
  return (
    <section id="partners" className="py-20 sm:py-28 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-16"
        >
          <span className="inline-block text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Partenaires
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Ils innovent avec{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              AeroAssist
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Plus de 50 compagnies aériennes et 150 aéroports nous font confiance.
          </p>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-r from-white dark:from-slate-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-32 bg-gradient-to-l from-white dark:from-slate-900 to-transparent z-10 pointer-events-none" />

        {/* Row 1 - Forward */}
        <div className="mb-6 overflow-hidden">
          <div className="flex animate-marquee-forward">
            {[...airlinesRow1, ...airlinesRow1, ...airlinesRow1].map((airline, i) => (
              <div
                key={`r1-${i}`}
                className="flex-shrink-0 mx-3 sm:mx-4"
              >
                <div
                  className="flex items-center gap-3 sm:gap-4 px-5 sm:px-8 py-4 sm:py-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  style={{ minWidth: '200px' }}
                >
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white font-extrabold text-xl sm:text-2xl shadow-lg"
                    style={{ backgroundColor: airline.color }}
                  >
                    {airline.code}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{airline.name}</p>
                    <p className="text-xs text-slate-400 font-medium">{airline.code}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Reverse */}
        <div className="overflow-hidden">
          <div className="flex animate-marquee-reverse">
            {[...airlinesRow2, ...airlinesRow2, ...airlinesRow2].map((airline, i) => (
              <div
                key={`r2-${i}`}
                className="flex-shrink-0 mx-3 sm:mx-4"
              >
                <div
                  className="flex items-center gap-3 sm:gap-4 px-5 sm:px-8 py-4 sm:py-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  style={{ minWidth: '200px' }}
                >
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white font-extrabold text-xl sm:text-2xl shadow-lg"
                    style={{ backgroundColor: airline.color }}
                  >
                    {airline.code}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{airline.name}</p>
                    <p className="text-xs text-slate-400 font-medium">{airline.code}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
