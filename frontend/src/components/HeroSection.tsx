import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/assets/generated/hero-background.dim_1920x600.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
      </div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Summer Sale
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Discover amazing deals on our latest collection. Up to 50% off on selected items.
          </p>
          <Button size="lg" className="text-base px-8">
            Shop Now
          </Button>
        </div>
      </div>
    </section>
  );
}
