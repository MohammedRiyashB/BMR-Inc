import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function Founder() {
  return (
    <main className="min-h-screen bg-[#050505] pt-32 pb-24">
      <PageMeta
        title="Founder | Mohammed Riyash B. — BMR Inc."
        description="Meet Mohammed Riyash B., founder of BMR Inc., an independent technology initiative developing digital communication, AI assistant and weather visualization projects."
        path="/founder"
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#888888] hover:text-white transition-colors mb-12">
          <ArrowLeft size={16} /> Back to BMR Inc.
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-3 border border-white/10 rounded-sm translate-x-3 translate-y-3" />
            <img
              src="/founder.jpg?v=4"
              alt="Mohammed Riyash B., founder of BMR Inc."
              className="relative z-10 w-full max-w-[560px] aspect-[4/5] object-cover object-top bg-[#111111] border border-white/10"
              width="560"
              height="700"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute z-20 bottom-5 left-5 bg-[#050505]/90 border border-white/10 px-4 py-3">
              <span className="block text-[10px] text-[#777777] uppercase tracking-[0.2em]">BMR Inc.</span>
              <span className="text-sm text-white">Founder profile</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-xs font-semibold tracking-[0.22em] text-[#0047FF] uppercase block mb-5">
              Founder & Engineer
            </span>
            <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.02] text-white mb-7">
              Mohammed<br />Riyash B.
            </h1>
            <p className="text-xl text-[#b7b7b7] font-light leading-relaxed max-w-2xl mb-7">
              Building independent technology projects with a focus on useful digital products, accessible AI experiences, and connected information systems.
            </p>
            <p className="text-base text-[#888888] font-light leading-relaxed max-w-2xl mb-10">
              As the founder of BMR Inc., Mohammed leads the direction and hands-on development of its project portfolio. The work spans UmeTVChat for real-time communication, TeslaFieldAI for AI-assisted interaction, and EarthWeatherChannel for global weather visualization. Each project is developed iteratively, with a focus on practical functionality, clear design, and transparent product capabilities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
              {[
                ['01', 'Digital communication'],
                ['02', 'AI assistant development'],
                ['03', 'Weather visualization']
              ].map(([number, label]) => (
                <div key={number} className="border border-white/10 bg-[#0b0b0b] p-4">
                  <span className="block text-xs text-[#0047FF] tracking-widest mb-3">{number}</span>
                  <span className="text-sm text-[#c7c7c7]">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/mohammed-riyash-b-55b190366/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-black px-6 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-gray-200 transition-colors"
              >
                Professional profile <ArrowUpRight size={15} />
              </a>
              <a
                href="mailto:support.bmrinc@gmail.com?subject=Message%20for%20BMR%20Inc."
                className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-white/5 transition-colors"
              >
                Contact BMR <Mail size={15} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-24 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <span className="text-xs text-[#555555] uppercase tracking-[0.2em]">A note on the work</span>
            <p className="text-[#888888] font-light mt-3 max-w-2xl">
              BMR Inc. is presented as an independent technology initiative. Project features, availability, and future plans are described according to their current implementation and may change as development continues.
            </p>
          </div>
          <Link to="/#products" className="inline-flex items-center gap-2 text-sm text-white hover:text-[#0047FF] transition-colors self-start">
            Explore the projects <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}