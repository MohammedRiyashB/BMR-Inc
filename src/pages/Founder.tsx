import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Mail, Github, Linkedin, Globe2, Cpu, MessageCircle, CloudSun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: 'Mohammed Riyash B. — AI Developer & Founder',
  url: 'https://bmrinc.web.app/founder',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://bmrinc.web.app/founder#person',
    name: 'Mohammed Riyash B.',
    alternateName: 'Mohammed Riyash B',
    jobTitle: 'AI Developer & Founder',
    description: 'Mohammed Riyash B. is an independent AI developer and founder of BMR Inc., building digital products across AI-assisted interaction, real-time communication, and weather visualization.',
    image: [
      'https://d2ol7oe51mr4n9.cloudfront.net/user_39eWi9jgHoRRmwAQ31be4YCdRoK/8d26bdaa-b365-4d83-a733-476002f79215.jpg',
      'https://d2ol7oe51mr4n9.cloudfront.net/user_39eWi9jgHoRRmwAQ31be4YCdRoK/8d26bdaa-b365-4d83-a733-476002f79215.jpg'
    ],
    url: 'https://bmrinc.web.app/founder',
    worksFor: {
      '@type': 'Organization',
      name: 'BMR Inc.',
      url: 'https://bmrinc.web.app/'
    },
    sameAs: [
      'https://github.com/MohammedRiyashB',
      'https://www.linkedin.com/in/mohammed-riyash-b-55b190366/'
    ],
    knowsAbout: [
      'Artificial intelligence applications',
      'Web application development',
      'Digital communication software',
      'Weather data visualization'
    ]
  }
};

const projects = [
  {
    number: '01',
    name: 'TeslaFieldAI',
    category: 'AI assistant',
    description: 'A browser-based AI assistant project with authenticated chat and speech integrations.',
    href: 'https://teslafieldai.web.app/',
    icon: Cpu
  },
  {
    number: '02',
    name: 'EarthWeatherChannel',
    category: 'Weather visualization',
    description: 'A global weather explorer built around a 3D Earth and multiple weather data sources.',
    href: 'https://earthweatherchannel.web.app/',
    icon: CloudSun
  },
  {
    number: '03',
    name: 'UmeTVChat',
    category: 'Real-time communication',
    description: 'A platform for online video and text conversations.',
    href: 'https://umetvchat.web.app/',
    icon: MessageCircle
  }
];

export function Founder() {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'bmr-founder-profile-schema';
    script.textContent = JSON.stringify(founderSchema);
    document.head.appendChild(script);

    const socialImage = document.createElement('meta');
    socialImage.id = 'bmr-founder-social-image';
    socialImage.setAttribute('property', 'og:image');
    socialImage.content = 'https://d2ol7oe51mr4n9.cloudfront.net/user_39eWi9jgHoRRmwAQ31be4YCdRoK/8d26bdaa-b365-4d83-a733-476002f79215.jpg';
    document.head.appendChild(socialImage);

    const twitterImage = document.createElement('meta');
    twitterImage.id = 'bmr-founder-twitter-image';
    twitterImage.name = 'twitter:image';
    twitterImage.content = 'https://d2ol7oe51mr4n9.cloudfront.net/user_39eWi9jgHoRRmwAQ31be4YCdRoK/8d26bdaa-b365-4d83-a733-476002f79215.jpg';
    document.head.appendChild(twitterImage);

    return () => {
      document.getElementById('bmr-founder-profile-schema')?.remove();
      document.getElementById('bmr-founder-social-image')?.remove();
      document.getElementById('bmr-founder-twitter-image')?.remove();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] pt-28 md:pt-32 pb-24">
      <PageMeta
        title="Mohammed Riyash B. | AI Developer & Founder — BMR Inc."
        description="Official profile of Mohammed Riyash B., AI Developer and Founder of BMR Inc. Explore his work on TeslaFieldAI, EarthWeatherChannel, and UmeTVChat."
        path="/founder"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#888888] hover:text-white transition-colors mb-9 md:mb-12">
          <ArrowLeft size={16} /> Back to BMR Inc.
        </Link>

        <section className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative max-w-xl mx-auto lg:mx-0 w-full"
          >
            <div className="absolute -inset-2 sm:-inset-3 border border-white/10 translate-x-2 translate-y-2" />
            <img
              src="https://d2ol7oe51mr4n9.cloudfront.net/user_39eWi9jgHoRRmwAQ31be4YCdRoK/8d26bdaa-b365-4d83-a733-476002f79215.jpg"
              alt="Portrait of Mohammed Riyash B., AI Developer and Founder of BMR Inc."
              className="relative z-10 w-full aspect-[4/5] max-h-[720px] object-cover object-top bg-[#111111] border border-white/10"
              width="560"
              height="700"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute z-20 bottom-4 left-4 sm:bottom-5 sm:left-5 bg-[#050505]/90 border border-white/10 px-4 py-3">
              <span className="block text-[10px] text-[#777777] uppercase tracking-[0.2em]">BMR Inc.</span>
              <span className="text-sm text-white">Founder profile</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-xs font-semibold tracking-[0.22em] text-[#6e91ff] uppercase block mb-5">
              AI Developer <span className="text-white/30 px-1">/</span> Founder
            </span>
            <h1 className="text-[2.65rem] sm:text-5xl md:text-7xl font-medium tracking-tight leading-[1.02] text-white mb-7">
              Mohammed<br />Riyash B.
            </h1>
            <p className="text-lg sm:text-xl text-[#c4c4c4] font-light leading-relaxed max-w-2xl mb-6">
              Independent developer building practical digital products across AI-assisted interaction, real-time communication, and global weather visualization.
            </p>
            <p className="text-sm sm:text-base text-[#898989] font-light leading-[1.9] max-w-2xl mb-9">
              Mohammed Riyash B. is the founder of BMR Inc. His work focuses on taking ideas from concept to working web products, learning through hands-on development, and making technology accessible through clear interfaces. His current portfolio includes TeslaFieldAI, EarthWeatherChannel, and UmeTVChat.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a href="https://github.com/MohammedRiyashB" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 text-xs uppercase tracking-wider text-[#d0d0d0] hover:border-white/40 hover:text-white transition-colors">
                <Github size={15} /> GitHub <ArrowUpRight size={13} />
              </a>
              <a href="https://www.linkedin.com/in/mohammed-riyash-b-55b190366/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 text-xs uppercase tracking-wider text-[#d0d0d0] hover:border-white/40 hover:text-white transition-colors">
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href="mailto:support.bmrinc@gmail.com?subject=Message%20for%20Mohammed%20Riyash%20B" className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 text-xs uppercase tracking-wider text-[#d0d0d0] hover:border-white/40 hover:text-white transition-colors">
                <Mail size={15} /> Contact
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                ['01', 'AI-assisted products'],
                ['02', 'Web development'],
                ['03', 'Data visualization']
              ].map(([number, label]) => (
                <div key={number} className="border border-white/10 bg-[#0b0b0b] p-4">
                  <span className="block text-xs text-[#6e91ff] tracking-widest mb-3">{number}</span>
                  <span className="text-sm text-[#c7c7c7]">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="mt-24 md:mt-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#6e91ff]">Selected work</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mt-3">Products & projects</h2>
            </div>
            <span className="text-xs uppercase tracking-[0.16em] text-[#666666]">BMR Inc. portfolio</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.a
                  key={project.number}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="group border border-white/10 bg-[#0b0b0b] p-6 sm:p-7 hover:border-[#456fff]/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-9">
                    <span className="text-xs text-[#6e91ff] tracking-[0.2em]">{project.number}</span>
                    <Icon size={21} className="text-[#9b9b9b] group-hover:text-white transition-colors" strokeWidth={1.4} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#686868]">{project.category}</span>
                  <h3 className="text-xl text-white font-medium mt-2 mb-3">{project.name}</h3>
                  <p className="text-sm text-[#888888] leading-relaxed min-h-[68px]">{project.description}</p>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#c9c9c9] mt-6 group-hover:text-white">
                    Visit project <ArrowUpRight size={14} />
                  </span>
                </motion.a>
              );
            })}
          </div>
        </section>

        <section className="mt-20 md:mt-24 border-t border-white/10 pt-9 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <span className="text-xs text-[#666666] uppercase tracking-[0.2em]">About the work</span>
            <p className="text-[#888888] font-light mt-3 max-w-2xl text-sm leading-relaxed">
              BMR Inc. is an independent technology initiative. Project capabilities and availability are described according to their current implementation and may evolve as development continues.
            </p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 text-sm text-white hover:text-[#8ca7ff] transition-colors self-start">
            Business enquiries <Globe2 size={15} /> <ArrowUpRight size={15} />
          </Link>
        </section>
      </div>
    </main>
  );
}