import { db } from "@/db"; 
import { products as productsTable } from "@/db/schema";
// ✅ Change these to point correctly to your components folder
import Navbar from "./components/Navbar"; 
import ProductCard from "./components/ProductCard";export default async function HomePage() {
  // 1. Fetch products from Turso
  const products = (await db.select().from(productsTable)).map((product) => ({
    ...product,
    id: product.id?.toString() || Math.random().toString(), 
  }));

  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      
      {/* Hero Section (Keep your original styles) */}
      <section className="h-[80vh] flex items-center justify-center relative bg-[url('https://images.unsplash.com/photo-1603006905393-d4469956903e?auto=format&fit=crop&q=80')] bg-cover bg-fixed">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-8xl serif italic mb-6 gradient-text">Fragrance of Luxury</h1>
          <p className="text-xl text-gray-300 mb-8">Handcrafted candles that transform spaces</p>
        </div>
      </section>

{/* Dynamic Shop Grid */}
<section id="shop" className="py-20 px-6 max-w-7xl mx-auto">
  <h2 className="text-5xl serif italic text-center mb-16 gradient-text">Signature Collection</h2>
  <div className="grid md:grid-cols-3 gap-10">
    {/* ✅ Add this safety check */}
    {products && products.length > 0 ? (
      products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))
    ) : (
      <div className="col-span-3 text-center py-20 border border-zinc-900 rounded-lg">
        <p className="text-zinc-500 mb-4 font-light tracking-widest">THE COLLECTION IS CURRENTLY EMPTY</p>
        <a href="/admin" className="text-white underline text-xs tracking-tighter">LIST YOUR FIRST FRAGRANCE</a>
      </div>
    )}
  </div>
</section>
</main>
  );
}