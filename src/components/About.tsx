import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function About() {
  return (
    <section id="about" className="py-32 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1 w-full">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-medium text-white tracking-tight mb-8"
          >
            About BMR Inc.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-[#888888] font-light leading-relaxed max-w-lg mb-12 space-y-6"
          >
            <p>
              BMR Inc. is an independent technology initiative focused on developing digital products, AI-assisted experiences, and future-ready software platforms. Founded by Mohammed Riyash B., the portfolio brings together projects built around practical functionality and thoughtful user experiences.
            </p>
            <p>
              Its current projects include UmeTVChat, TeslaFieldAI, and EarthWeatherChannel — spanning real-time communication, AI assistant development, and global weather visualization.
            </p>
          </motion.div>

          <motion.img
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop"
            alt="Abstract digital technology visualization"
            loading="lazy"
            decoding="async"
            className="w-full h-48 object-cover rounded-sm border border-white/5 opacity-80"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full bg-[#111111] border border-white/5 rounded-sm relative overflow-hidden flex flex-col"
        >
          <div className="h-72 w-full relative bg-[#0b0b0b] overflow-hidden">
            <img
              src="/founder.jpg?v=4"
              alt="Mohammed Riyash B., founder of BMR Inc."
              className="absolute inset-0 w-full h-full object-cover object-[center_22%]"
              loading="lazy"
              decoding="async"
              width="640"
              height="640"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
            <span className="absolute top-5 left-5 text-[10px] tracking-[0.22em] uppercase text-white/80 bg-black/50 border border-white/10 px-3 py-2">Leadership / 01</span>
          </div>
          <div className="p-8 md:p-10 relative z-10 -mt-8">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#555555] uppercase block mb-5">Founder</span>
            <h3 className="text-3xl md:text-4xl font-medium text-white mb-2">Mohammed Riyash B.</h3>
            <p className="text-[#0047FF] font-medium tracking-wide uppercase text-xs mb-5">Founder & Engineer</p>
            <p className="text-[#888888] font-light leading-relaxed mb-7">
              Leading the direction and hands-on development of BMR Inc.'s portfolio across digital communication, AI, and weather visualization.
            </p>
            <Link to="/founder" className="inline-flex items-center gap-2 text-sm text-white hover:text-[#0047FF] transition-colors">
              View full founder profile <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}