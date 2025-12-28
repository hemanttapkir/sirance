"use server"
import { db } from "@/db";
import { products } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const priceInput = formData.get("price") as string;
  const image = formData.get("imageUrl") as string;
  const variantId = formData.get("variantId") as string;

  // Convert price to cents for database accuracy (e.g., 85.00 -> 8500)
  const priceInCents = Math.round(parseFloat(priceInput) * 100);

  await db.insert(products).values({
    name,
    description,
    price: priceInCents,
    image,
    variantId,
  });

  // Clear the cache so the homepage shows the new product immediately
  revalidatePath("/");
  redirect("/");
}
