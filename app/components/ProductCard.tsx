"use client"
import Image from 'next/image';

export default function ProductCard({ product }: { product: any }) {
  const handlePurchase = async () => {
    // Call the Lemon Squeezy API we built in Step 2
    const res = await fetch("/api/checkout", {
      method: "POST",
      body: JSON.stringify({ 
        variantId: product.variantId,
        productName: product.name 
      }),
    });
    const { url } = await res.json();
    if (url) window.location.href = url;
  };

  return (
    <div className="product-card relative group">
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-zinc-900">
        <img src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="product-overlay flex items-end p-6 absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handlePurchase}
            className="w-full bg-white text-black py-3 font-bold text-sm hover:bg-zinc-200 transition"
          >
            PURCHASE — ${(product.price / 100).toFixed(2)}
          </button>
        </div>
      </div>
      <div className="mt-6 text-center">
        <h3 className="text-xl serif italic text-white">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-2">{product.description}</p>
        <div className="mt-3 text-white text-lg font-semibold">${(product.price / 100).toFixed(2)}</div>
      </div>
    </div>
  );
}