import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ProductCard({ product }) {
  const primaryImage = product.images?.find(img => img.isPrimary) || product.images?.[0];

  return (
    <Link 
      to={`/products/${product.slug}`}
      className="group product-card block h-full"
    >
      <Card className="h-full overflow-hidden transition-all hover:shadow-lg">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={primaryImage?.url || '/placeholder.png'}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <CardHeader>
          <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {product.shortDescription || product.description}
          </p>
          <Button variant="link" className="p-0 h-auto">
            Learn More <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}