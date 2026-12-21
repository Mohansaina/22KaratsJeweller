import './globals.css';

export const metadata = {
  title: '22 KARATS | Jewellery & Grillz — Birmingham Jewellery Quarter',
  description:
    '22 KARATS — Grillz & Bespoke Jewellery Specialist at 1 Warstone Lane, Jewellery Quarter, Birmingham, UK. Buy, Sell, Trade & Manufacture. DM @22.karats.',
  icons: {
    icon: '/media/22karats-logo.jpg',
    shortcut: '/media/22karats-logo.jpg',
    apple: '/media/22karats-logo.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
