import { Award, Users, Globe, TrendingUp, Target, Heart, Zap } from 'lucide-react';

import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'

export default function AboutPage() {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '5000+', color: 'text-blue-500' },
    { icon: Award, label: 'Years Experience', value: '15+', color: 'text-green-500' },
    { icon: Globe, label: 'Countries Served', value: '25+', color: 'text-purple-500' },
    { icon: TrendingUp, label: 'MW Installed', value: '500+', color: 'text-orange-500' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To make clean, renewable energy accessible to everyone through innovative solar solutions.',
      color: 'bg-blue-500/10 text-blue-500'
    },
    {
      icon: Heart,
      title: 'Our Vision',
      description: 'A sustainable future where every home and business is powered by clean solar energy.',
      color: 'bg-red-500/10 text-red-500'
    },
    {
      icon: Zap,
      title: 'Our Promise',
      description: 'Delivering premium quality products backed by exceptional service and support.',
      color: 'bg-yellow-500/10 text-yellow-500'
    },
  ];

  const reasons = [
    {
      title: 'Premium Quality',
      desc: 'We source only the highest quality products from trusted manufacturers with proven track records in the solar industry.'
    },
    {
      title: 'Expert Support',
      desc: 'Our team of solar experts provides comprehensive guidance from product selection to installation and beyond.'
    },
    {
      title: 'Competitive Pricing',
      desc: 'Get the best value for your investment with transparent pricing and flexible financing options available.'
    },
    {
      title: 'Warranty Protection',
      desc: 'All products come with 25-year product warranties and 10-year workmanship guarantees for complete peace of mind.'
    },
    {
      title: 'Fast Delivery',
      desc: 'Efficient logistics and inventory management ensure your products arrive on time, every time.'
    },
    {
      title: 'Sustainability Focus',
      desc: 'Every product we sell contributes to a cleaner planet and helps build a sustainable future for generations to come.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 animate-fade-in">
              About Green Power Tech
            </h1>
            <p className="text-xl text-muted-foreground animate-fade-in">
              Leading the solar revolution with innovative, sustainable energy solutions for a greener tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2009, Green Power Tech has been at the forefront of the solar energy revolution. 
                  What started as a small team of passionate engineers has grown into one of the leading solar 
                  product distributors in the industry.
                </p>
                <p>
                  Our mission is simple yet powerful: to make clean, renewable energy accessible to everyone. 
                  We believe that sustainable energy should not be a luxury, but a standard that benefits both 
                  people and the planet.
                </p>
                <p>
                  With over 15 years of expertise in the solar industry, we have helped thousands of customers 
                  transition to sustainable energy solutions. Our comprehensive product range includes high-efficiency 
                  solar panels, advanced inverters, energy storage systems, and all necessary accessories.
                </p>
                <p>
                  We believe in quality, reliability, and customer satisfaction. Every product we offer is backed 
                  by industry-leading warranties and supported by our team of dedicated professionals who are 
                  committed to your success.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800"
                  alt="Solar Installation"
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-lg text-muted-foreground">
              Real results that speak for our commitment to excellence
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className={`mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4`}>
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <CardTitle className="text-3xl md:text-4xl font-bold">{stat.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className={`mx-auto w-16 h-16 rounded-full ${value.color} flex items-center justify-center mb-4`}>
                    <value.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">Why Choose Green Power Tech?</h2>
            <p className="text-lg text-muted-foreground">
              Six compelling reasons to partner with us
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold">{index + 1}</span>
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">Our Commitment</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're dedicated to providing exceptional products and service that exceed your expectations
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg text-muted-foreground mb-6">
                "Our goal is not just to sell solar products, but to be your trusted partner in the 
                journey towards sustainable energy. We believe that every installation makes a difference, 
                and we're honored to be part of the global movement towards a cleaner, greener future."
              </p>
              <div className="font-semibold">- The Green Power Tech Team</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}