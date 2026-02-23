import { useState } from 'react';
import { Home } from './pages/Home';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartProvider } from './hooks/useCart';

type Page = 'home' | 'product' | 'cart' | 'checkout';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const navigateToProduct = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onProductClick={navigateToProduct} />;
      case 'product':
        return <ProductDetails productId={selectedProductId} onBack={() => setCurrentPage('home')} />;
      case 'cart':
        return <Cart onCheckout={() => setCurrentPage('checkout')} onContinueShopping={() => setCurrentPage('home')} />;
      case 'checkout':
        return <Checkout onBack={() => setCurrentPage('cart')} />;
      default:
        return <Home onProductClick={navigateToProduct} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar onNavigate={setCurrentPage} />
        
        <main className="flex-1">
          {renderPage()}
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
