import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MeraGPA',
    short_name: 'MeraGPA',
    description: 'Calculate your GPA and CGPA instantly for Pakistani universities.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F6F4FE',
    theme_color: '#14121F',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
