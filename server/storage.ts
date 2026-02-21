// import { db } from "./db";
import { products, testimonials, type InsertProduct, type InsertTestimonial } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProducts(): Promise<any[]>;
  getProduct(id: number): Promise<any | undefined>;
  getTestimonials(): Promise<any[]>;
  createProduct(product: InsertProduct): Promise<any>;
  createTestimonial(testimonial: InsertTestimonial): Promise<any>;
}

// export class DatabaseStorage implements IStorage {
//   async getProducts() {
//     return await db.select().from(products);
//   }
//   async getProduct(id: number) {
//     const [product] = await db.select().from(products).where(eq(products.id, id));
//     return product;
//   }
//   async getTestimonials() {
//     return await db.select().from(testimonials);
//   }
//   async createProduct(product: InsertProduct) {
//     const [newProduct] = await db.insert(products).values(product).returning();
//     return newProduct;
//   }
//   async createTestimonial(testimonial: InsertTestimonial) {
//     const [newTestimonial] = await db.insert(testimonials).values(testimonial).returning();
//     return newTestimonial;
//   }
// }

// export const storage = new DatabaseStorage();
export const storage: any = {};
