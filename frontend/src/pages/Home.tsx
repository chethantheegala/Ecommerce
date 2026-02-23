import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { CategorySidebar } from '../components/CategorySidebar';
import { ProductGrid } from '../components/ProductGrid';

interface HomeProps {
  onProductClick: (productId: number) => void;
}

export function Home({ onProductClick }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div>
      <HeroSection />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-8">
          <CategorySidebar 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          <div className="flex-1">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">
                {selectedCategory ? 'Filtered Products' : 'All Products'}
              </h2>
              <p className="text-muted-foreground">
                Discover our curated collection of premium products
              </p>
            </div>
            
            <ProductGrid 
              onProductClick={onProductClick}
              selectedCategory={selectedCategory}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
