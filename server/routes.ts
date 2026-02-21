import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    await storage.createProduct({
      name: "Classic Vanilla Cone",
      description: "Rich and creamy vanilla ice cream in a crispy waffle cone.",
      category: "cones",
      image: "https://images.unsplash.com/photo-1558500588-4687d6e679b3?q=80&w=600&auto=format&fit=crop",
      featured: true,
    });
    await storage.createProduct({
      name: "Double Chocolate Cup",
      description: "Decadent dark chocolate ice cream served in a convenient cup.",
      category: "cups",
      image: "https://images.unsplash.com/photo-1570197782352-a5e2fce1286d?q=80&w=600&auto=format&fit=crop",
      featured: true,
    });
    await storage.createProduct({
      name: "Mango Magic Stick",
      description: "Refreshing mango fruit bar on a stick, perfect for summer.",
      category: "sticks",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=600&auto=format&fit=crop",
      featured: false,
    });
    await storage.createProduct({
      name: "Strawberry Family Pack",
      description: "1-liter tub of fresh strawberry ice cream for the whole family.",
      category: "family packs",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75bb811?q=80&w=600&auto=format&fit=crop",
      featured: true,
    });
    await storage.createProduct({
      name: "Butterscotch Cone",
      description: "Sweet butterscotch with crunchy praline pieces in a cone.",
      category: "cones",
      image: "https://images.unsplash.com/photo-1557142046-c704a3adf364?q=80&w=600&auto=format&fit=crop",
      featured: false,
    });
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    await storage.createTestimonial({
      name: "Rahul Sharma",
      content: "The best ice cream distributor in the region. Always on time and the quality is exceptional.",
      rating: 5,
    });
    await storage.createTestimonial({
      name: "Priya Patel",
      content: "Our shop's sales doubled since we started stocking these premium ice creams!",
      rating: 5,
    });
    await storage.createTestimonial({
      name: "Amit Kumar",
      content: "The mango sticks are a huge hit with the kids. Great customer service too.",
      rating: 4,
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed database
  // seedDatabase().catch(console.error);

  // app.get(api.products.list.path, async (req, res) => {
  //   const allProducts = await storage.getProducts();
  //   res.json(allProducts);
  // });

  // app.get(api.products.get.path, async (req, res) => {
  //   const product = await storage.getProduct(Number(req.params.id));
  //   if (!product) {
  //     return res.status(404).json({ message: 'Product not found' });
  //   }
  //   res.json(product);
  // });

  // app.get(api.testimonials.list.path, async (req, res) => {
  //   const allTestimonials = await storage.getTestimonials();
  //   res.json(allTestimonials);
  // });

  return httpServer;
}
