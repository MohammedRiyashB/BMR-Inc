import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ParticleNetwork } from './ParticleNetwork';

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 50, stiffness: 400 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  const bgX = useTransform(springX, [-1000, 1000], [25, -25]);
  const bgY = useTransform(springY, [-1000, 1000], [25, -25]);
  const midX = useTransform(springX, [-1000, 1000], [-15, 15]);
  const midY = useTransform(springY, [-1000, 1000], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    mouseX.set(e.clientX - window.innerWidth / 2);
    mouseY.set(e.clientY - window.innerHeight / 2);
  };

  return (
    <section
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#050505] pt-28 pb-16"
      onMouseMove={handleMouseMove}
    >
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-[-5%] w-[110%] h-[110%] z-0 pointer-events-none">
        <ParticleNetwork />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-[#050505] pointer-events-none z-10" />
      <motion.div
        style={{ x: midX, y: midY }}
        className="absolute inset-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgba(0,71,255,0.08)] via-transparent to-transparent pointer-events-none z-10"
      />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 bg-[#0047FF] rounded-full shadow-[0_0_16px_rgba(0,71,255,0.8)]" />
          <span className="text-xs font-semibold tracking-[0.24em] text-[#a0a0a0] uppercase">Independent technology initiative</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.08 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] font-medium leading-[1.03] tracking-tight text-white max-w-6xl"
        >
          Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#6e8fff]">intelligence</span>
          <br className="hidden md:block" /> for a connected future.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.18 }}
          className="mt-9 text-lg md:text-xl text-[#a0a0a0] max-w-2xl leading-relaxed font-light"
        >
          BMR Inc. develops independent digital products across AI-assisted interaction, real-time communication, and global weather visualization.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.28 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to="/#products" className="min-h-[52px] px-8 py-4 bg-white text-black text-xs font-semibold uppercase tracking-[0.16em] hover:bg-gray-200 transition-colors rounded-sm text-center flex items-center justify-center gap-3">
            Explore our projects <ArrowRight size={16} />
          </Link>
          <Link to="/founder" className="min-h-[52px] px-8 py-4 bg-transparent text-white border border-white/20 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white/5 transition-colors rounded-sm text-center flex items-center justify-center gap-3">
            Meet the founder <ArrowUpRight size={16} />
          </Link>
        </motion.div>

        <div className="mt-20 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
          {[
            ['01 / CONNECT', 'Real-time digital communication'],
            ['02 / INTELLIGENCE', 'AI-assisted experiences'],
            ['03 / EARTH', 'Weather and data visualization']
          ].map(([number, label]) => (
            <div key={number}>
              <span className="block text-[10px] tracking-[0.2em] text-[#0047FF] mb-2">{number}</span>
              <span className="text-sm text-[#b0b0b0] font-light">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}