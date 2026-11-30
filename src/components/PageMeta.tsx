import { useEffect } from 'react';

type PageMetaProps = {
  title: string;
  description: string;
  path: string;
};

export function PageMeta({ title, description, path }: PageMetaProps) {
  useEffect(() => {
    const url = new URL(path, 'https://bmrinc.web.app').toString();
    document.title = title;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('property=')) {
          element.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] ?? '');
        } else {
          element.setAttribute('name', selector.match(/name="([^"]+)"/)?.[1] ?? '');
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', title);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[property="og:url"]', 'content', url);
    updateMeta('meta[name="twitter:title"]', 'content', title);
    updateMeta('meta[name="twitter:description"]', 'content', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    return () => {
      document.title = 'BMR Inc. | Building Intelligence for the Future';
      const defaultUrl = 'https://bmrinc.web.app/';
      const defaultDescription = 'BMR Inc. is an independent technology initiative founded by Mohammed Riyash B, developing digital products in AI-assisted interaction, real-time communication, and global weather visualization.';
      const descriptionMeta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (descriptionMeta) descriptionMeta.content = defaultDescription;
      const ogTitle = document.head.querySelector<HTMLMetaElement>('meta[property="og:title"]');
      if (ogTitle) ogTitle.content = 'BMR Inc. | Building Intelligence for the Future';
      const ogDescription = document.head.querySelector<HTMLMetaElement>('meta[property="og:description"]');
      if (ogDescription) ogDescription.content = defaultDescription;
      const ogUrl = document.head.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (ogUrl) ogUrl.content = defaultUrl;
      const twitterTitle = document.head.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
      if (twitterTitle) twitterTitle.content = 'BMR Inc. | Building Intelligence for the Future';
      const twitterDescription = document.head.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
      if (twitterDescription) twitterDescription.content = defaultDescription;
      if (canonical) canonical.href = defaultUrl;
    };
  }, [title, description, path]);

  return null;
}