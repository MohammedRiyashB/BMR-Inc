import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { NotFound } from './NotFound';
import { PageMeta } from '../components/PageMeta';

type Project = {
  name: string;
  category: string;
  tagline: string;
  description: string;
  liveUrl: string;
  repository: string;
  stack: string;
  features: string[];
  notes: string[];
  limitation?: string;
};

const projects: Record<string, Project> = {
  umetvchat: {
    name: 'UmeTVChat',
    category: 'Social communication',
    tagline: 'Meet. Talk. Connect.',
    description: 'A real-time social communication platform designed to help people meet new people online through random video and text conversations.',
    liveUrl: 'https://umetvchat.web.app/',
    repository: 'https://github.com/MohammedRiyashB/umetvchat',
    stack: 'React 19 · TypeScript · WebRTC · Socket.IO · Firebase Hosting · Render',
    features: [
      'Random one-to-one video conversations using peer-to-peer WebRTC',
      'Real-time voice and text messaging',
      'Random and interest-based matchmaking with queue management',
      'Conversation reactions and built-in icebreaker games',
      'Guest access and Google authentication',
      'Message filtering, rate limits, reporting, and session cleanup'
    ],
    notes: [
      'Camera and microphone access are controlled by browser permissions.',
      'The application uses a hosted service for real-time signalling and matchmaking.',
      'Users should follow the platform community rules and avoid sharing sensitive personal information.'
    ]
  },
  teslafieldai: {
    name: 'TeslaFieldAI',
    category: 'Artificial intelligence',
    tagline: 'A practical AI assistant for the web.',
    description: 'A browser-based AI assistant project with authenticated chat, a compact default language model, optional free-only model routing, speech integrations, and an MCP connector.',
    liveUrl: 'https://teslafieldai.web.app/',
    repository: 'https://github.com/MohammedRiyashB/teslafield',
    stack: 'Static web client · Firebase Authentication · Node.js on Render · Hugging Face Spaces · Optional OpenRouter',
    features: [
      'Google sign-in through Firebase Authentication with API-side ID-token verification',
      'Qwen3-0.6B as the default chat model',
      'Optional OpenRouter routing restricted to explicitly free model IDs; no paid-model fallback',
      'Speech input through browser recording and a transcription endpoint',
      'Text-to-speech endpoint for voice output, subject to provider availability',
      'MCP connector using OAuth authorization code flow with PKCE'
    ],
    notes: [
      'The web client is an installable Progressive Web App shell.',
      'Provider availability and free-tier capacity can vary; hosted model services may sleep, queue requests, or apply limits.',
      'Cloud conversation history is optional and requires the owner to complete Firestore setup and deploy its rules.'
    ],
    limitation: 'File understanding and upload, full duplex WebRTC voice conversations, and billing or credit management are not implemented in the current project.'
  },
  earthweatherchannel: {
    name: 'EarthWeatherChannel',
    category: 'Weather visualization',
    tagline: 'Explore the planet through weather data.',
    description: 'A global weather explorer built around a 3D Earth, satellite imagery, model-based weather visualizations, historical radar frames, and curated severe-storm event metadata.',
    liveUrl: 'https://earthweatherchannel.web.app/',
    repository: 'https://github.com/MohammedRiyashB/earthweatherchannel',
    stack: 'CesiumJS · NASA GIBS · NOAA GOES · Open-Meteo · MET Norway · NASA EONET · RainViewer',
    features: [
      'Interactive 3D globe with OpenStreetMap and NASA GIBS imagery layers',
      'Satellite image layers including daily VIIRS and selected NOAA GOES products',
      'Seven-day historical playback for the daily VIIRS imagery product',
      'Global wind and cloud-flow visualizations derived from forecast model fields',
      'Rainfall, humidity, dew point, and location-based forecast timelines',
      'NASA EONET severe-storm event metadata and historical radar frames where coverage exists'
    ],
    notes: [
      'Current weather and forecast requests use Open-Meteo first and MET Norway as a fallback.',
      'Wind and cloud overlays are coarse model-derived visualizations, not direct station observations or raw satellite cloud animation.',
      'Radar coverage, satellite acquisition times, and product availability vary by data source.'
    ],
    limitation: 'EarthWeatherChannel is an informational visualization and is not an emergency warning service. For warnings and safety decisions, follow official local meteorological authorities.'
  }
};

export function ProductDetail() {
  const { slug } = useParams();
  const project = slug ? projects[slug] : undefined;

  if (!project) return <NotFound />;

  const description = project.description;

  return (
    <main className="min-h-screen bg-[#050505] pt-32 pb-24">
      <PageMeta
        title={project.name + ' | BMR Inc. Projects'}
        description={description}
        path={'/products/' + slug}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Link to="/#products" className="inline-flex items-center gap-2 text-sm text-[#888888] hover:text-white transition-colors mb-12">
          <ArrowLeft size={16} /> Back to projects
        </Link>

        <div className="relative overflow-hidden border border-white/10 bg-[#0b0b0b] p-8 md:p-14 lg:p-20 mb-16">
          <div className="absolute -top-28 -right-20 w-96 h-96 rounded-full bg-[#0047FF]/10 blur-[100px]" />
          <div className="relative z-10 max-w-4xl">
            <span className="text-xs uppercase tracking-[0.22em] font-semibold text-[#0047FF]">{project.category}</span>
            <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-white mt-5 mb-5">{project.name}</h1>
            <p className="text-xl md:text-2xl text-[#bdbdbd] font-light mb-6">{project.tagline}</p>
            <p className="text-base md:text-lg text-[#888888] leading-relaxed max-w-3xl">{project.description}</p>
            <div className="flex flex-wrap gap-4 mt-10">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-black px-6 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-gray-200 transition-colors">
                Open live project <ExternalLink size={15} />
              </a>
              <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-white/5 transition-colors">
                Source repository <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <span className="absolute bottom-7 right-8 text-[10px] uppercase tracking-[0.28em] text-white/20 hidden md:block">BMR Inc. / Project profile</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12">
          <section>
            <span className="text-xs uppercase tracking-[0.2em] text-[#555555]">Capabilities</span>
            <h2 className="text-3xl md:text-4xl text-white font-medium mt-3 mb-8">What it offers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.features.map((feature) => (
                <motion.div key={feature} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border border-white/10 bg-[#0b0b0b] p-5 flex gap-3">
                  <CheckCircle2 size={18} className="text-[#0047FF] shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed text-[#bdbdbd]">{feature}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <aside className="border border-white/10 bg-[#0b0b0b] p-7 md:p-8 h-fit">
            <span className="text-xs uppercase tracking-[0.2em] text-[#555555]">Technology & transparency</span>
            <h2 className="text-2xl text-white font-medium mt-3 mb-5">Project notes</h2>
            <ul className="space-y-4 mb-8">
              {project.notes.map((note) => (
                <li key={note} className="text-sm text-[#888888] leading-relaxed border-l border-[#0047FF]/50 pl-4">{note}</li>
              ))}
            </ul>
            {project.limitation && (
              <div className="border-t border-white/10 pt-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#777777]">Current limitations</span>
                <p className="text-sm text-[#b1b1b1] leading-relaxed mt-3">{project.limitation}</p>
              </div>
            )}
            <div className="border-t border-white/10 pt-6 mt-6">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#777777]">Technology stack</span>
              <p className="text-sm text-[#b1b1b1] leading-relaxed mt-3">{project.stack}</p>
            </div>
          </aside>
        </div>

        <div className="mt-20 border-t border-white/10 pt-10 flex flex-col sm:flex-row justify-between gap-5">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#555555]">Part of the BMR portfolio</span>
            <p className="text-[#888888] text-sm mt-2">Independent project development by BMR Inc.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 text-sm text-white hover:text-[#0047FF] transition-colors self-start">
            Discuss this project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}