import { useFeaturedProducts } from "@/hooks/use-products";
import { useTestimonials } from "@/hooks/use-testimonials";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, Truck, Award, Clock, Star, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";
import { Link } from "wouter";

// Hero images from Unsplash
const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=2727&auto=format&fit=crop",
    title: "Premium Taste in Every Scoop",
    subtitle: "Authorized Hocco Distributor for the region."
  },
  {
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=2574&auto=format&fit=crop",
    title: "Bringing Joy to Your Doorstep",
    subtitle: "Bulk orders for parties, events and retail."
  },
  {
    image: "https://images.unsplash.com/photo-1555529733-0e670560f7e1?q=80&w=2574&auto=format&fit=crop",
    title: "Authentic Hocco Flavors",
    subtitle: "From classic Cassata to modern Truffles."
  }
];

export default function Home() {
  const { data: featuredProducts } = useFeaturedProducts();
  const { data: testimonials } = useTestimonials();
  const [heroRef, heroApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!heroApi) return;
    heroApi.on("select", () => setCurrentSlide(heroApi.selectedScrollSnap()));
  }, [heroApi]);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0" ref={heroRef}>
          <div className="flex h-full">
            {HERO_SLIDES.map((slide, idx) => (
              <div key={idx} className="relative flex-[0_0_100%] min-w-0 h-full">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center text-center">
                  <div className="container px-4">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={currentSlide === idx ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    >
                      <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 drop-shadow-lg leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-lg md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
                        {slide.subtitle}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button 
                          size="lg" 
                          className="rounded-full px-8 py-6 text-lg bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30"
                          onClick={() => window.open("https://wa.me/919876543210", "_blank")}
                        >
                          Order on WhatsApp
                        </Button>
                        <Link href="/products">
                          <Button 
                            size="lg" 
                            variant="outline" 
                            className="rounded-full px-8 py-6 text-lg bg-white/10 hover:bg-white/20 text-white border-white/40 backdrop-blur-md"
                          >
                            View Products
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === idx ? "bg-white w-8" : "bg-white/40"}`}
              onClick={() => heroApi?.scrollTo(idx)}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold tracking-wider uppercase text-sm">Our Promise</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Why Choose Hocco Distributor?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Premium Quality", desc: "Authorized distributor guaranteeing authentic fresh stock directly from factory." },
              { icon: Truck, title: "Fast Delivery", desc: "Same-day delivery for bulk orders across Ahmedabad region." },
              { icon: Clock, title: "24/7 Support", desc: "Dedicated support team for event planning and bulk order inquiries." },
              { icon: Star, title: "Best Prices", desc: "Competitive wholesale pricing for retailers and bulk consumers." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-100 flex items-center justify-center mx-auto mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-primary font-semibold tracking-wider uppercase text-sm">Favorites</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Trending Flavors</h2>
            </div>
            <Link href="/products">
              <Button variant="ghost" className="text-primary hover:text-primary/80 group">
                View All Products <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts && featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              // Loading skeletons
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 h-[400px] animate-pulse">
                  <div className="bg-gray-200 h-64 rounded-xl mb-4" />
                  <div className="bg-gray-200 h-6 w-3/4 rounded mb-2" />
                  <div className="bg-gray-200 h-4 w-full rounded" />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials?.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-primary/5 relative"
              >
                <div className="absolute top-8 right-8 text-primary/10">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.896 14.389 15.954 15.133 15.174C15.877 14.393 16.921 14.003 18.265 14.003H19V8H13V2H21V13.841C21 16.924 19.336 19.31 16.008 21H14.017ZM5 21L5 18C5 16.896 5.372 15.954 6.116 15.174C6.86 14.393 7.904 14.003 9.248 14.003H10V8H4V2H12V13.841C12 16.924 10.336 19.31 7.008 21H5Z" />
                  </svg>
                </div>
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{t.name}</h4>
                    <span className="text-xs text-muted-foreground">Verified Customer</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="h-[400px] w-full relative grayscale hover:grayscale-0 transition-all duration-700">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697915724423!2d72.55756331504169!3d23.034856384946893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sHocco%20Ice%20Cream!5e0!3m2!1sen!2sin!4v1625123456789!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          className="w-full h-full"
        />
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-8 py-4 rounded-2xl shadow-xl flex items-center gap-4 border border-white/50">
          <div className="p-3 bg-primary/10 rounded-full text-primary">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Visit Our Store</h3>
            <p className="text-sm text-muted-foreground">Navrangpura, Ahmedabad</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
