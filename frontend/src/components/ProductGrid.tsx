import { ProductCard, Product } from './ProductCard';

const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    image: '/assets/generated/product-1.dim_400x400.png',
    category: 'electronics',
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life. Experience crystal-clear audio quality with deep bass and comfortable ear cushions perfect for all-day wear.',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    image: '/assets/generated/product-2.dim_400x400.png',
    category: 'electronics',
    description: 'Advanced fitness tracking smartwatch with heart rate monitor, GPS, and water resistance. Track your workouts, monitor your health, and stay connected with notifications on your wrist.',
  },
  {
    id: 3,
    name: 'Designer Sunglasses',
    price: 149.99,
    image: '/assets/generated/product-3.dim_400x400.png',
    category: 'fashion',
    description: 'Stylish polarized sunglasses with UV protection and durable frames. Perfect for any occasion, these sunglasses combine fashion and function to protect your eyes in style.',
  },
  {
    id: 4,
    name: 'Leather Backpack',
    price: 89.99,
    image: '/assets/generated/product-4.dim_400x400.png',
    category: 'fashion',
    description: 'Premium leather backpack with multiple compartments and laptop sleeve. Handcrafted with genuine leather, this backpack is perfect for work, travel, or everyday use.',
  },
  {
    id: 5,
    name: 'Coffee Maker',
    price: 129.99,
    image: '/assets/generated/product-5.dim_400x400.png',
    category: 'home',
    description: 'Programmable coffee maker with thermal carafe and auto-brew feature. Wake up to freshly brewed coffee every morning with this easy-to-use and stylish coffee maker.',
  },
  {
    id: 6,
    name: 'Yoga Mat',
    price: 39.99,
    image: '/assets/generated/product-6.dim_400x400.png',
    category: 'sports',
    description: 'Non-slip yoga mat with extra cushioning and carrying strap. Made from eco-friendly materials, this mat provides excellent grip and comfort for all your yoga and fitness routines.',
  },
  {
    id: 7,
    name: 'Desk Lamp',
    price: 49.99,
    image: '/assets/generated/product-7.dim_400x400.png',
    category: 'home',
    description: 'LED desk lamp with adjustable brightness and color temperature. Perfect for reading, working, or studying, this energy-efficient lamp reduces eye strain and enhances productivity.',
  },
  {
    id: 8,
    name: 'Running Shoes',
    price: 119.99,
    image: '/assets/generated/product-8.dim_400x400.png',
    category: 'sports',
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh. Designed for comfort and performance, these shoes will help you achieve your fitness goals.',
  },
];

interface ProductGridProps {
  onProductClick: (productId: number) => void;
  selectedCategory: string | null;
}

export function ProductGrid({ onProductClick, selectedCategory }: ProductGridProps) {
  const filteredProducts = selectedCategory
    ? products.filter(product => product.category === selectedCategory)
    : products;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={() => onProductClick(product.id)}
        />
      ))}
    </div>
  );
}

export { products };
