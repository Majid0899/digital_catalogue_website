import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, FileText, Send, AlertCircle, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import ProductCard from '@/components/common/ProductCard';
import LoadingSpinner from '@/components/common/LodingSpinner';
import { productAPI, inquiryAPI } from '@/services/api';
import { toast } from 'sonner';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showInquiry, setShowInquiry] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const [productRes, relatedRes] = await Promise.all([
        productAPI.getBySlug(slug),
        productAPI.getRelated(slug, 4)
      ]);
      setProduct(productRes.data.data);
      setRelatedProducts(relatedRes.data.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      await inquiryAPI.create({
        ...formData,
        product: product._id,
        productName: product.name,
        inquiryType: 'product'
      });
      toast.success('Inquiry submitted successfully! We will contact you soon.');
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      setShowInquiry(false);
    } catch (error) {
      toast.error('Failed to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return (
      <div className="container py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <Package className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link to="/products">Browse All Products</Link>
          </Button>
        </div>
      </div>
    );
  }

  const primaryImage = product.images?.find(img => img.isPrimary) || product.images?.[0];

  return (
    <div className="container py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
        <ChevronRight className="h-4 w-4" />
        {product.category && (
          <>
            <Link to={`/categories/${product.category.slug}`} className="hover:text-primary transition-colors">
              {product.category.name}
            </Link>
            <ChevronRight className="h-4 w-4" />
          </>
        )}
        <span className="text-foreground font-medium">{product.name}</span>
      </nav>

      {/* Product Details */}
      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-muted border">
            <img
              src={product.images?.[selectedImage]?.url || primaryImage?.url || '/placeholder.png'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Image Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-primary' : 'border-transparent hover:border-muted-foreground'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div>
          {product.isFeatured && (
            <Badge className="mb-4">Featured Product</Badge>
          )}
          
          <h1 className="text-4xl font-display font-bold mb-4">{product.name}</h1>
          
          {product.modelNumber && (
            <p className="text-sm text-muted-foreground mb-4">
              Model: <span className="font-medium">{product.modelNumber}</span>
            </p>
          )}
          
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            {product.description}
          </p>
          
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          
          <div className="flex flex-wrap gap-4 mb-8">
            <Button size="lg" onClick={() => setShowInquiry(!showInquiry)}>
              <Send className="mr-2 h-5 w-5" />
              Request Quote
            </Button>
            {product.brochureUrl && (
              <Button size="lg" variant="outline" asChild>
                <a href={product.brochureUrl} target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-5 w-5" />
                  Download Brochure
                </a>
              </Button>
            )}
          </div>

          {/* Inquiry Form */}
          {showInquiry && (
            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle>Request a Quote</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Fill out the form below and we'll get back to you shortly
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      name="name"
                      placeholder="Your Name *"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email *"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      name="phone"
                      type="tel"
                      placeholder="Phone Number *"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                    <Input
                      name="company"
                      placeholder="Company (Optional)"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </div>
                  <Textarea
                    name="message"
                    placeholder="Your Message *"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                  <div className="flex gap-4">
                    <Button type="submit" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Inquiry'}
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowInquiry(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Quick Info Alert */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-3">
            <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium mb-1">Need Expert Advice?</p>
              <p className="text-muted-foreground">
                Our team is ready to help you choose the right product for your needs. Contact us today!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications */}
      {product.specifications && product.specifications.length > 0 && (
        <div className="mb-16">
          <h2 className="text-2xl font-display font-bold mb-6">Technical Specifications</h2>
          <Card>
            <CardContent className="p-0">
              <dl className="divide-y">
                {product.specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between py-4 px-6 hover:bg-muted/50 transition-colors">
                    <dt className="font-medium text-foreground">{spec.name}</dt>
                    <dd className="text-muted-foreground font-mono">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Features & Applications */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {product.features && product.features.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {product.applications && product.applications.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {product.applications.map((app, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{app}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-display font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((related) => (
              <ProductCard key={related._id} product={related} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}