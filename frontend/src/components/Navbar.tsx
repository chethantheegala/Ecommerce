import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '../hooks/useCart';

interface NavbarProps {
  onNavigate: (page: 'home' | 'cart') => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => onNavigate('home')}
          className="text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity"
        >
          ShopHub
        </button>

        <nav className="flex items-center gap-6">
          <button 
            onClick={() => onNavigate('home')}
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Shop
          </button>
          
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => onNavigate('cart')}
          >
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                {itemCount}
              </Badge>
            )}
          </Button>
        </nav>
      </div>
    </header>
  );
}
