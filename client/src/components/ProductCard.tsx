import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/10 border border-primary/10 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        {product.featured && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-primary hover:bg-primary text-white shadow-lg border-0">
              Featured
            </Badge>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
          <Button 
            className="w-full rounded-xl bg-white text-primary hover:bg-white/90 font-semibold shadow-lg"
            onClick={() => window.open(`https://wa.me/919876543210?text=I'm interested in ${product.name}`, "_blank")}
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Order Now
          </Button>
        </div>
      </div>
      
      <div className="p-5">
        <div className="text-xs font-medium text-primary mb-1 uppercase tracking-wider">
          {product.category}
        </div>
        <h3 className="font-display font-bold text-lg text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </div>
    </motion.div>
  );
}
