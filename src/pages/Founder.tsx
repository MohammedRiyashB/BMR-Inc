import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Mail, Github, Linkedin, Cpu, MessageCircle, CloudSun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

const founderImage = 'https://d2ol7oe51mr4n9.cloudfront.net/user_39eWi9jgHoRRmwAQ31be4YCdRoK/8d26bdaa-b365-4d83-a733-476002f79215.jpg';
const founderBirthDate = new Date(2007, 4, 10); // 10 May 2007 (DD/MM/YYYY)

function getFounderAge(today = new Date()) {
  let age = today.getFullYear() - founderBirthDate.getFullYear();
  const birthdayHasPassed =
    today.getMonth() > founderBirthDate.getMonth() ||
    (today.getMonth() === founderBirthDate.getMonth() &&
      today.getDate() >= founderBirthDate.getDate());
  if (!birthdayHasPassed) age -= 1;
  return age;
}

const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://bmrinc.web.app/founder#profile',
  name: 'Mohammed Riyash B — Founder & AI Developer',
  url: 'https://bmrinc.web.app/founder',
  inLanguage: 'en-IN',
  dateModified: '2026-11-30',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://bmrinc.web.app/founder#person',
    name: 'Mohammed Riyash B',
    url: 'https://bmrinc.web.app/founder',
    mainEntityOfPage: 'https://bmrinc.web.app/founder',
    image: [founderImage, 'https://bmrinc.web.app/founder.jpg'],
    birthDate: '2007-05-10',
    jobTitle: 'Founder & AI Developer',
    description: 'Mohammed Riyash B is an independent AI developer and the founder of BMR Inc., an independent technology initiative. His public project portfolio includes TeslaFieldAI, EarthWeatherChannel, and UmeTVChat.',
    worksFor: {
      '@type': 'Organization',
      '@id': 'https://bmrinc.web.app/#organization',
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
  const founderAge = getFounderAge();
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'bmr-founder-profile-schema';
    script.textContent = JSON.stringify(founderSchema);
    document.head.appendChild(script);

    const socialMeta = [
      { id: 'bmr-founder-og-image', property: 'og:image', content: founderImage },
      { id: 'bmr-founder-twitter-image', name: 'twitter:image', content: founderImage },
      { id: 'bmr-founder-og-type', property: 'og:type', content: 'profile' },
      { id: 'bmr-founder-og-site', property: 'og:site_name', content: 'BMR Inc.' },
      { id: 'bmr-founder-og-image-alt', property: 'og:image:alt', content: 'Mohammed Riyash B — Founder and AI Developer at BMR Inc.' },
      { id: 'bmr-founder-profile-first-name', property: 'profile:first_name', content: 'Mohammed' },
      { id: 'bmr-founder-profile-last-name', property: 'profile:last_name', content: 'Riyash B' }
    ];
    socialMeta.forEach((item) => {
      const meta = document.createElement('meta');
      meta.id = item.id;
      if ('property' in item) meta.setAttribute('property', item.property);
      if ('name' in item) meta.setAttribute('name', item.name);
      meta.content = item.content;
      document.head.appendChild(meta);
    });

    return () => {
      document.getElementById('bmr-founder-profile-schema')?.remove();
      document.getElementById('bmr-founder-og-image')?.remove();
      document.getElementById('bmr-founder-twitter-image')?.remove();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] pt-28 md:pt-32 pb-24">
      <PageMeta
        title="Mohammed Riyash B | Founder & AI Developer — BMR Inc."
        description="Official founder profile of Mohammed Riyash B, Founder and AI Developer at BMR Inc. View his background, public profile links, and projects: TeslaFieldAI, EarthWeatherChannel, and UmeTVChat."
        path="/founder"
      />
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#888888] hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} /> Back to BMR Inc.
        </Link>

        <header className="mb-8 md:mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.05] text-white"
          >
            Mohammed Riyash B
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-base sm:text-lg text-[#a6a6a6] mt-3"
          >
            Founder &amp; AI Developer
          </motion.p>
        </header>

        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] mb-5"
        >
          <img
            src={founderImage}
            alt="Mohammed Riyash B, Founder and AI Developer at BMR Inc."
            className="w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] max-h-[680px] object-cover object-[center_28%]"
            width="1280"
            height="1183"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 rounded-lg bg-[#16171c]/90 backdrop-blur px-4 py-3 border border-white/10">
            <span className="block text-[10px] text-[#a5a5a5] uppercase tracking-[0.18em]">BMR Inc.</span>
            <span className="text-sm text-white">Founder profile</span>
          </figcaption>
        </motion.figure>

        <section className="grid grid-cols-2 gap-3 sm:gap-4 mb-4" aria-label="Founder details">
          <div className="rounded-2xl bg-[#25272f] border border-white/5 p-4 sm:p-6">
            <h2 className="text-sm sm:text-base text-[#e5e7eb] font-medium">Age</h2>
            <p className="text-lg sm:text-2xl font-semibold text-white mt-4 leading-tight">{founderAge} years</p>
            <p className="text-xs sm:text-sm text-[#c2c5ce] mt-1">10 May 2007</p>
          </div>
          <div className="rounded-2xl bg-[#25272f] border border-white/5 p-4 sm:p-6">
            <h2 className="text-sm sm:text-base text-[#e5e7eb] font-medium">Founded</h2>
            <p className="text-lg sm:text-2xl font-semibold text-white mt-4 leading-tight">BMR Inc.</p>
            <p className="text-xs sm:text-sm text-[#c2c5ce] mt-1">Independent technology initiative</p>
          </div>
        </section>

        <section className="rounded-2xl bg-[#25272f] border border-white/5 p-4 sm:p-6 md:p-7 mb-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg sm:text-xl font-semibold text-[#f3f4f6]">Overview</h2>
            <span className="text-xs text-[#a7abb5] uppercase tracking-wider">About</span>
          </div>
          <p className="text-sm sm:text-base text-[#d0d2d8] leading-relaxed mt-4">
            Mohammed Riyash B is an independent AI developer and the founder of BMR Inc. He builds digital products focused on AI-assisted interaction, real-time communication, and global weather visualization. His current portfolio includes TeslaFieldAI, EarthWeatherChannel, and UmeTVChat. His work brings together hands-on web development, product design, and iterative experimentation.
          </p>
          <div className="flex flex-wrap gap-4 mt-5 text-sm">
            <a href="https://github.com/MohammedRiyashB" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#b7c7ff] hover:text-white transition-colors">
              <Github size={16} /> GitHub <ArrowUpRight size={14} />
            </a>
            <a href="https://www.linkedin.com/in/mohammed-riyash-b-55b190366/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#b7c7ff] hover:text-white transition-colors">
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href="mailto:support.bmrinc@gmail.com?subject=Message%20for%20BMR%20Inc." className="inline-flex items-center gap-2 text-[#b7c7ff] hover:text-white transition-colors">
              <Mail size={16} /> Contact <ArrowUpRight size={14} />
            </a>
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#7d9aff]">Selected work</span>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mt-2">Products &amp; projects</h2>
            </div>
            <span className="text-xs uppercase tracking-[0.14em] text-[#777777]">BMR Inc. portfolio</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.a
                  key={project.number}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="rounded-xl border border-white/10 bg-[#111318] p-5 hover:border-[#6586ff]/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-7">
                    <span className="text-xs text-[#8da7ff] tracking-[0.2em]">{project.number}</span>
                    <Icon size={20} className="text-[#bfc7da]" strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#858995]">{project.category}</span>
                  <h3 className="text-lg text-white font-medium mt-2 mb-2">{project.name}</h3>
                  <p className="text-sm text-[#a6a9b2] leading-relaxed">{project.description}</p>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#d7def4] mt-5">
                    Visit project <ArrowUpRight size={14} />
                  </span>
                </motion.a>
              );
            })}
          </div>
        </section>

        <section className="mt-16 border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between gap-5">
          <p className="text-sm text-[#858585] leading-relaxed max-w-2xl">
            BMR Inc. is an independent technology initiative. Project features and availability are described according to their current implementation and may evolve as development continues.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-sm text-white hover:text-[#a9bbff] transition-colors self-start">
            Business enquiries <ArrowUpRight size={15} />
          </Link>
        </section>
      </div>
    </main>
  );
}
