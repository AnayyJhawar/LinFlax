import { useEffect } from 'react';
import { RouterProvider, useRouter } from './lib/router.tsx';
import { AnnouncementBar } from './components/AnnouncementBar.tsx';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ShopPage } from './pages/ShopPage.tsx';
import { OurStoryPage } from './pages/OurStoryPage.tsx';
import { JourneyOfLinenPage } from './pages/JourneyOfLinenPage.tsx';
import { CustomerCarePage } from './pages/CustomerCarePage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';

const PAGE_TITLES: Record<string, string> = {
  '/': 'LINFLAX — The Art of Natural Living',
  '/shop': 'Shop The Linen Collection — LINFLAX',
  '/our-story': 'Our Story — LINFLAX',
  '/journey-of-linen': 'The Journey of Linen — LINFLAX',
  '/customer-care': 'Customer Care — LINFLAX',
  '/contact': 'Contact Us — LINFLAX',
};

function RouteView() {
  const { pathname } = useRouter();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? PAGE_TITLES['/'];
  }, [pathname]);

  switch (pathname) {
    case '/shop':
      return <ShopPage />;
    case '/our-story':
      return <OurStoryPage />;
    case '/journey-of-linen':
      return <JourneyOfLinenPage />;
    case '/customer-care':
      return <CustomerCarePage />;
    case '/contact':
      return <ContactPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div id="top" className="flex min-h-screen flex-col bg-[var(--ivory)] text-[var(--ink)]">
        <AnnouncementBar />
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
