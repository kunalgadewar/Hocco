import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { MapPin, Truck, History } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground">
              Our Story
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Serving happiness since 2010. We are the premier authorized distributor of Hocco Ice Creams, dedicated to delivering premium quality frozen delights.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10"
            >
              <img 
                src="https://pixabay.com/get/g3db6ed840f40d1457be152d1a8258c5c337c9c2778e3c29ee1847cf99d365143538ff35fce54c9c937e3633c4f811dc1284e3919b5bdb388dd5a20a954361cb6_1280.jpg" 
                alt="Ice Cream Shop Interior" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 text-primary font-bold tracking-wide uppercase text-sm">
                <History className="w-5 h-5" />
                <span>Established 2010</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold">A Legacy of Cool Delights</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                What started as a small distribution center has grown into a major hub for frozen desserts in the region. We pride ourselves on maintaining the perfect cold chain infrastructure to ensure every scoop reaches you in perfect condition.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Our partnership with Hocco allows us to bring you authentic, high-quality ice creams made from pure milk and rich ingredients. Whether it's a birthday party, a wedding, or just a late-night craving, we've got you covered.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">Glimpses of Joy</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 h-[600px]">
            <div className="col-span-2 row-span-2 rounded-3xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=2670&auto=format&fit=crop" alt="Ice Cream" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            </div>
            <div className="col-span-1 row-span-1 rounded-3xl overflow-hidden relative group">
              <img src="https://pixabay.com/get/g8d57a1170a80da36dd18d57f59dbdf2639806058e4ed4887ab6fa649c5cb72059c72e6007019cadaf16659dd57a1592bc999dc0db6c964c1c0ba7ed9c3c6b494_1280.jpg" alt="Cone" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="col-span-1 row-span-1 rounded-3xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2557&auto=format&fit=crop" alt="Dessert" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="col-span-2 row-span-1 rounded-3xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1488900128323-21503983a07e?q=80&w=2574&auto=format&fit=crop" alt="Scoops" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Areas */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Where We Deliver</h2>
            <p className="text-muted-foreground text-lg">We cover major areas across the city with specialized freezer trucks.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {["Navrangpura", "Satellite", "Vastrapur", "Bodakdev", "Paldi", "Naranpura"].map((area, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="font-bold text-lg text-foreground">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative rounded-3xl overflow-hidden bg-primary text-white p-12 md:p-20 text-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1570197788417-0e82375c9371?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Ready to Order?</h2>
              <p className="text-white/90 text-lg mb-8">Get fresh, premium ice cream delivered right to your doorstep within hours.</p>
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-6 text-lg font-bold shadow-xl"
                onClick={() => window.open("https://wa.me/919876543210", "_blank")}
              >
                <Truck className="w-5 h-5 mr-2" />
                Place Order Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
