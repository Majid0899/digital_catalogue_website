import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function NotFoundPage() {
  const suggestions = [
    { label: 'Home Page', path: '/', icon: Home },
    { label: 'All Products', path: '/products', icon: Search },
    { label: 'About Us', path: '/about', icon: null },
    { label: 'Contact Us', path: '/contact', icon: null },
  ];

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-200px)] py-12">
      <div className="text-center max-w-2xl">
        {/* 404 Number */}
        <div className="relative mb-8">
          <h1 className="text-[150px] md:text-[200px] font-bold text-primary/10 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl">🔍</div>
          </div>
        </div>

        {/* Error Message */}
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved to a different location.
        </p>

        {/* Primary Action */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button size="lg" asChild>
            <Link to="/">
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
          </Button>
          <Button size="lg" variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-5 w-5" />
            Go Back
          </Button>
        </div>

        {/* Suggestions */}
        <div>
          <h3 className="text-lg font-semibold mb-4">You might be looking for:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {suggestions.map((item, index) => (
              <Link key={index} to={item.path}>
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-6 text-center">
                    {item.icon && (
                      <item.icon className="mx-auto h-8 w-8 text-primary mb-3" />
                    )}
                    <p className="text-sm font-medium">{item.label}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-12 p-6 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            If you believe this is an error, please{' '}
            <Link to="/contact" className="text-primary hover:underline font-medium">
              contact our support team
            </Link>
            {' '}and we'll help you find what you're looking for.
          </p>
        </div>
      </div>
    </div>
  );
}