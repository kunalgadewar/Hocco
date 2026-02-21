import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-bold tracking-wide uppercase text-sm mb-2 block">Get in Touch</span>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 text-foreground">
                We'd love to hear from you.
              </h1>
              <p className="text-muted-foreground text-lg mb-12">
                Have a question about our products, bulk orders, or distribution? Fill out the form or reach out directly.
              </p>

              <div className="space-y-8">
                {[
                  { icon: MapPin, title: "Visit Us", content: "123 Ice Cream Lane, Navrangpura, Ahmedabad 380009" },
                  { icon: Phone, title: "Call Us", content: "+91 98765 43210" },
                  { icon: Mail, title: "Email Us", content: "orders@hocco-distributor.com" },
                  { icon: Clock, title: "Opening Hours", content: "Mon - Sat: 10:00 AM - 10:00 PM" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-primary/10 shadow-sm flex items-center justify-center text-primary shrink-0">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-lg">{item.title}</h3>
                      <p className="text-muted-foreground">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 md:p-10 rounded-3xl"
            >
              <h2 className="text-2xl font-bold font-display mb-6">Send us a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">First Name</label>
                    <Input className="bg-white/50 border-primary/10 h-12 rounded-xl focus:border-primary focus:ring-primary/20" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                    <Input className="bg-white/50 border-primary/10 h-12 rounded-xl focus:border-primary focus:ring-primary/20" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <Input className="bg-white/50 border-primary/10 h-12 rounded-xl focus:border-primary focus:ring-primary/20" type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Message</label>
                  <Textarea className="bg-white/50 border-primary/10 min-h-[150px] rounded-xl focus:border-primary focus:ring-primary/20" placeholder="Tell us about your order..." />
                </div>
                <Button className="w-full py-6 rounded-xl font-bold text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Width Map */}
      <section className="h-[400px] w-full grayscale hover:grayscale-0 transition-all duration-700">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697915724423!2d72.55756331504169!3d23.034856384946893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sHocco%20Ice%20Cream!5e0!3m2!1sen!2sin!4v1625123456789!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          className="w-full h-full"
        />
      </section>

      <Footer />
    </div>
  );
}
