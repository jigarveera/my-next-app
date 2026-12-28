import type { Metadata } from 'next';
import "./globals.css";

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(`https://my-next-app-three-eta-60.vercel.app/`),
  title: {
    default: "Jigar Veera | Portfolio",
    template: "%s | Jigar Veera"
  },
  description: "Full Stack developere portfolio",
  keywords: [
    "Reactjs",
    "Node.js",
    "MongoDB",
    "PostgreSQL"
  ],
  authors: [
    { name: "Jigar Veera" }
  ],
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "My Projects",
    description: "Explore my professional projects",
    type: "website",
    url: "https://jigarveera.in/projects"
  },
  alternates: {
    canonical: "https://jigarveera.in/projects"
  }
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body 
      className="min-h-screen w-full flex flex-col px-4 sm:px-10 md:px-16 2xl:px-20">
        <Header />
        <main
        className="w-full flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
