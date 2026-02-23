import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Filter } from 'lucide-react';

interface CategorySidebarProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'home', label: 'Home & Living' },
  { id: 'sports', label: 'Sports & Outdoors' },
];

function CategoryList({ selectedCategory, onCategoryChange }: CategorySidebarProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Categories</h3>
      <div className="space-y-3">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center space-x-2">
            <Checkbox
              id={category.id}
              checked={selectedCategory === category.id || (selectedCategory === null && category.id === 'all')}
              onCheckedChange={(checked) => {
                if (checked) {
                  onCategoryChange(category.id === 'all' ? null : category.id);
                }
              }}
            />
            <Label
              htmlFor={category.id}
              className="text-sm font-normal cursor-pointer"
            >
              {category.label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CategorySidebar({ selectedCategory, onCategoryChange }: CategorySidebarProps) {
  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-6">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <CategoryList selectedCategory={selectedCategory} onCategoryChange={onCategoryChange} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24 bg-card rounded-lg border p-6 shadow-sm">
          <CategoryList selectedCategory={selectedCategory} onCategoryChange={onCategoryChange} />
        </div>
      </aside>
    </>
  );
}
