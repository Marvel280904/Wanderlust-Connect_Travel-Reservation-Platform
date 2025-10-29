import React, { useState } from 'react';
import { BookingProvider } from './contexts/BookingContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { SearchResultsPage } from './components/SearchResultsPage';
import { DetailPage } from './components/DetailPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { Toaster } from 'sonner';

type Page = 'home' | 'flights' | 'trains' | 'hotels' | 'detail' | 'cart' | 'checkout';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pageData, setPageData] = useState<any>(null);

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page as Page);
    setPageData(data || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      
      case 'flights':
        return (
          <SearchResultsPage
            type="flights"
            onNavigate={handleNavigate}
            searchParams={pageData}
          />
        );
      
      case 'trains':
        return (
          <SearchResultsPage
            type="trains"
            onNavigate={handleNavigate}
            searchParams={pageData}
          />
        );
      
      case 'hotels':
        return (
          <SearchResultsPage
            type="hotels"
            onNavigate={handleNavigate}
            searchParams={pageData}
          />
        );
      
      case 'detail':
        return pageData ? (
          <DetailPage
            type={pageData.type}
            item={pageData.item}
            onNavigate={handleNavigate}
          />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        );
      
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <BookingProvider>
      <div className="min-h-screen flex flex-col">
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        <main className="flex-1">
          {renderPage()}
        </main>
        <Footer />
        <Toaster 
          position="top-right"
          richColors
          closeButton
        />
      </div>
    </BookingProvider>
  );
}

export default App;
