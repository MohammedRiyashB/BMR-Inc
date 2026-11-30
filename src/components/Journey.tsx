import { motion } from 'motion/react';

const milestones = [
  {
    year: '2026',
    title: 'BMR Inc. technology initiative',
    description: 'The independent technology portfolio takes shape around practical digital products and software development.'
  },
  {
    year: '2026',
    title: 'UmeTVChat',
    description: 'Development of a real-time social communication platform for random video, voice, and text conversations.'
  },
  {
    year: '2026',
    title: 'TeslaFieldAI',
    description: 'An AI assistant project grows around browser chat, authenticated access, speech integrations, and an MCP connector.'
  },
  {
    year: '2026',
    title: 'EarthWeatherChannel',
    description: 'A global weather exploration project brings together a 3D globe, satellite layers, forecast visualizations, and event data.'
  }
];

export function Journey() {
  return (
    <section id="journey" className="py-32 bg-[#111111] relative border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-[#555555] uppercase block mb-4">Company timeline</span>
          <h2 className="text-3xl md:text-5xl font-medium text-white tracking-tight">The Journey</h2>
          <p className="text-[#888888] font-light mt-5 max-w-xl mx-auto">A project-led view of the BMR Inc. technology portfolio.</p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
          <div className="flex flex-col gap-10 md:gap-12">
            {milestones.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className={'relative flex flex-col md:flex-row items-start md:items-center w-full ' + (index % 2 === 0 ? 'md:flex-row-reverse' : '')}
              >
                <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 w-[10px] h-[10px] bg-[#0047FF] rounded-full ring-4 ring-[#111111] z-10" />
                <div className={'pl-8 md:pl-0 w-full md:w-1/2 ' + (index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left')}>
                  <div className="text-xs font-semibold tracking-[0.2em] text-[#0047FF] mb-3">{item.year} / MILESTONE {String(index + 1).padStart(2, '0')}</div>
                  <h3 className="text-xl md:text-2xl font-medium text-white mb-2">{item.title}</h3>
                  <p className="text-[#888888] font-light leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <p className="text-center text-xs text-[#555555] mt-16">Milestones are grouped by year; individual launch dates are not asserted here.</p>
      </div>
    </section>
  );
}