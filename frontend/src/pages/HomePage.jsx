import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Leaf, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProductCard from '@/components/common/ProductCard';
import LoadingSpinner from '@/components/common/LodingSpinner';
import { productAPI, categoryAPI } from '@/services/api';
import { toast } from 'sonner';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        productAPI.getFeatured(8),
        categoryAPI.getAll()
      ]);
      setFeaturedProducts(productsRes.data.data);
      setCategories(categoriesRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { 
      icon: Zap, 
      title: 'High Efficiency', 
      desc: 'Maximum power output with advanced technology and superior performance' 
    },
    { 
      icon: Shield, 
      title: 'Durable Quality', 
      desc: '25+ year warranty on all products with proven reliability' 
    },
    { 
      icon: Leaf, 
      title: 'Eco-Friendly', 
      desc: 'Reduce carbon footprint and contribute to a sustainable future' 
    },
    { 
      icon: TrendingUp, 
      title: 'Cost Savings', 
      desc: 'Significant reduction in energy bills with quick ROI' 
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative hero-pattern py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6 animate-fade-in">
              Power Your Future with{' '}
              <span className="gradient-text">Clean Energy</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
              Discover our comprehensive range of premium solar products designed for maximum efficiency and sustainability.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in">
              <Button size="lg" asChild>
                <Link to="/products">
                  Explore Products <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Why Choose Green Power Tech?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide industry-leading solar solutions backed by innovation and reliability
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Featured Products
              </h2>
              <p className="text-lg text-muted-foreground">
                Explore our most popular solar solutions
              </p>
            </div>
            <Button variant="outline" asChild className="hidden md:flex">
              <Link to="/products">View All Products</Link>
            </Button>
          </div>
          
          {loading ? (
            <LoadingSpinner size="lg" />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              <div className="mt-8 text-center md:hidden">
                <Button variant="outline" asChild className="w-full">
                  <Link to="/products">View All Products</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Product Categories
            </h2>
            <p className="text-lg text-muted-foreground">
              Browse our complete range of solar products
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.slice(0, 5).map((category) => (
              <Link
                key={category._id}
                to={`/categories/${category.slug}`}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to Go Solar?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Get in touch with our team to find the perfect solar solution for your needs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Contact Us Today</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-transparent border-white text-white hover:bg-white hover:text-primary" 
              asChild
            >
              <Link to="/products">Browse Catalogue</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}