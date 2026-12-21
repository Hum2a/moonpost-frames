import { STUDIO_SOCIALS } from '../data/videos';
import type { VideoEntry } from '../types/video';

interface JsonLdProps {
  videos: VideoEntry[];
}

export function JsonLd({ videos }: JsonLdProps) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Moonpost Frames',
    url: STUDIO_SOCIALS.siteUrl,
    logo: `${STUDIO_SOCIALS.siteUrl}/favicon.svg`,
    description:
      'Short-form animation studio creating original gold-vs-violet duels, unofficial fan fights, and process breakdowns. AI-assisted animation, directed by hand.',
    sameAs: [STUDIO_SOCIALS.instagramProfileUrl, STUDIO_SOCIALS.youtubeChannelUrl],
  };

  const videoGraph = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Moonpost Frames Video Catalogue',
    itemListElement: videos.map((v, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'VideoObject',
        name: v.title,
        description: v.description,
        thumbnailUrl: `${STUDIO_SOCIALS.siteUrl}${v.coverImage}`,
        uploadDate: v.publishDate,
        url: v.youtubeId
          ? `https://www.youtube.com/shorts/${v.youtubeId}`
          : v.instagramReelUrl,
        publisher: {
          '@type': 'Organization',
          name: 'Moonpost Frames',
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGraph) }}
      />
    </>
  );
}
