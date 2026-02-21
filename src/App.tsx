import React, { useState } from 'react';
import { CartProvider } from './components/CartContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MonstersPage } from './components/MonstersPage';
import { AccessoriesPage } from './components/AccessoriesPage';
import { CheckoutPage } from './components/CheckoutPage';
import { StoryPage } from './components/StoryPage';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'monsters':
        return <MonstersPage />;
      case 'accessories':
        return <AccessoriesPage />;
      case 'checkout':
        return <CheckoutPage onNavigate={setCurrentPage} />;
      case 'story':
        return <StoryPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-950 text-slate-200">
        <Header currentPage={currentPage} onNavigate={setCurrentPage} />
        {renderPage()}
        <Footer onNavigate={setCurrentPage} />
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#e2e8f0',
              border: '1px solid #ea580c',
            },
          }}
        />
      </div>
    </CartProvider>
  );
}
