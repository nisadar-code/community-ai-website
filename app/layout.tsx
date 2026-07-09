import type { Metadata } from 'next';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { getSiteContent } from '@/lib/sanity';
import { organizationSchema } from '@/lib/seo';
import { siteUrl } from '@/lib/sample-content';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Community AI | Making Artificial Intelligence Accessible to Everyone',
    template: '%s | Community AI'
  },
  description:
    'Community AI is a nonprofit helping individuals, entrepreneurs, educators, nonprofits, and small businesses learn, apply, and innovate with artificial intelligence.',
  applicationName: 'Community AI',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Community AI',
    title: 'Community AI',
    description: 'Making Artificial Intelligence Accessible to Everyone',
    images: [
      {
        url: '/logo.png',
        width: 1254,
        height: 1254,
        alt: 'Community AI logo'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Community AI',
    description: 'Making Artificial Intelligence Accessible to Everyone',
    images: ['/logo.png']
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png'
  }
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getSiteContent();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header navigation={content.navigation} />
        <main id="main">{children}</main>
        <Footer navigation={content.navigation} footer={content.footer} contact={content.contact} />
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
