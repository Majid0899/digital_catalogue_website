import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Package } from 'lucide-react';
import ProductCard from '@/components/common/ProductCard';
import LoadingSpinner from '@/components/common/LodingSpinner';
import EmptyState from '@/components/common/EmptyState';
import { categoryAPI } from '@/services/api'
import { toast } from 'sonner';

export default function CategoryPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategory();
    window.scrollTo(0, 0);
  }, [slug]);

  const fetchCategory = async () => {
    setLoading(true);
    try {
      const res = await categoryAPI.getBySlug(slug);
      setCategory(res.data.data.category);
      setProducts(res.data.data.products);
    } catch (error) {
      console.error('Error fetching category:', error);
      toast.error('Failed to load category');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="container py-12">
        <EmptyState
          title="Category Not Found"
          description="The category you're looking for doesn't exist"
        />
      </div>
    );
  }

  return (
    <div className="container py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground font-medium">{category.name}</span>
      </nav>

      {/* Category Header */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          {category.icon && (
            <div className="text-5xl">{category.icon}</div>
          )}
          <h1 className="text-4xl font-display font-bold">{category.name}</h1>
        </div>
        
        {category.description && (
          <p className="text-lg text-muted-foreground max-w-3xl">
            {category.description}
          </p>
        )}
        
        <div className="mt-4 text-sm text-muted-foreground">
          {products.length} product{products.length !== 1 ? 's' : ''} in this category
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No Products Yet"
          description="This category doesn't have any products at the moment. Check back soon!"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}