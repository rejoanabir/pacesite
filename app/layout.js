import './globals.css';

export const metadata = {
  title: 'Pace Sites — Blazing-Fast Websites for Businesses in Bangladesh',
  description: 'Custom, high-converting websites for businesses in Bangladesh starting at ৳2,999. Live in 48 hours.',
  icons: {
    icon: '/logo-mark.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Outfit:wght@500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
