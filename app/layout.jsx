import './globals.css';
import { StoreProvider } from '../src/context/StoreContext';
import { GlobalModals } from '../src/components/SiteChrome';

export const metadata = {
  title: '22 KARATS | Custom Grillz, Bridal & Fine, Everyday & Watches — Birmingham',
  description:
    '22 KARATS — Interactive Custom Grillz Builder, Bridal & Fine Jewellery, and Everyday Watches & Chains at 1 Warstone Lane, Jewellery Quarter, Birmingham, UK. Buy, Sell, Trade & Manufacture.',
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StoreProvider>
          {children}
          <GlobalModals />
        </StoreProvider>
      </body>
    </html>
  );
}
