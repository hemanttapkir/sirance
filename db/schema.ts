import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const products = sqliteTable("products", {
  // Unique identifier for each perfume
  id: integer("id").primaryKey({ autoIncrement: true }),
  
  // Product details
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // Store in cents (e.g., 15000 = $150.00)
  image: text("image").notNull(),
  category: text("category"), // e.g., "Eau de Parfum", "Home Fragrance"
  
  // Lemon Squeezy Integration
  variantId: text("variant_id"), // Connects this DB item to a checkout link
  
  // Timestamps
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});