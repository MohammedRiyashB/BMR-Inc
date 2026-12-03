import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve('dist');
const origin = 'https://bmrinc.web.app';
const templatePath = path.join(distDir, 'index.html');
const template = await readFile(templatePath, 'utf8');

const pages = [
  {
    path: '/founder',
    title: 'Mohammed Riyash B | Founder & AI Developer — BMR Inc.',
    description: 'Official founder profile of Mohammed Riyash B, Founder and AI Developer at BMR Inc. View his background, public profile links, and projects: TeslaFieldAI, EarthWeatherChannel, and UmeTVChat.',
    image: origin + '/images/founder.webp',
    imageAlt: 'Mohammed Riyash B — Founder and AI Developer at BMR Inc.',
    type: 'profile',
  },
  {
    path: '/products/umetvchat',
    title: 'UmeTVChat | BMR Inc. Projects',
    description: 'A real-time social communication platform designed to help people meet new people online through random video and text conversations.',
  },
  {
    path: '/products/teslafieldai',
    title: 'TeslaFieldAI | BMR Inc. Projects',
    description: 'A browser-based AI assistant project with authenticated chat, a compact default language model, optional free-only model routing, speech integrations, and an MCP connector.',
  },
  {
    path: '/products/earthweatherchannel',
    title: 'EarthWeatherChannel | BMR Inc. Projects',
    description: 'A global weather explorer built around a 3D Earth, satellite imagery, model-based weather visualizations, historical radar frames, and curated severe-storm event metadata.',
  },
  {
    path: '/contact',
    title: 'Contact BMR Inc. | Business & Project Enquiries',
    description: 'Contact BMR Inc. for general enquiries, product support, project feedback, and collaboration requests.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | BMR Inc.',
    description: 'Read how BMR Inc. handles information submitted through its website contact form and how external project services are governed by their own policies.',
  },
  {
    path: '/terms-conditions',
    title: 'Terms & Conditions | BMR Inc.',
    description: 'Terms for using the BMR Inc. website, project information, external project links, and website contact services.',
  },
];

function escapeAttribute(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function setMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const pattern = new RegExp(
    '<meta\\s+[^>]*\\b' + attribute + '=["\']' + escapedKey + '["\'][^>]*>',
    'i',
  );
  const tag = '<meta ' + attribute + '="' + escapeAttribute(key) +
    '" content="' + escapeAttribute(content) + '" />';
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace(/<\/head>/i, '  ' + tag + '\n</head>');
}

function renderPage(page) {
  const url = origin + page.path;
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    '<title>' + escapeAttribute(page.title) + '</title>',
  );

  const canonicalTag = '<link rel="canonical" href="' + url + '" />';
  const canonicalPattern = /<link\s+rel=["']canonical["'][^>]*>/i;
  if (canonicalPattern.test(html)) {
    html = html.replace(canonicalPattern, canonicalTag);
  } else {
    html = html.replace(/<\/head>/i, '  ' + canonicalTag + '\n</head>');
  }

  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:type', page.type || 'website');
  html = setMeta(html, 'name', 'twitter:title', page.title);
  html = setMeta(html, 'name', 'twitter:description', page.description);

  if (page.image) {
    html = setMeta(html, 'property', 'og:image', page.image);
    html = setMeta(html, 'name', 'twitter:image', page.image);
    html = setMeta(html, 'property', 'og:image:alt', page.imageAlt || 'BMR Inc.');
  }

  return html;
}

for (const page of pages) {
  const outputPath = path.join(distDir, page.path.slice(1), 'index.html');
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, renderPage(page), 'utf8');
  console.log('Generated ' + outputPath);
}
