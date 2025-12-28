"use client"
import { useState } from 'react';
import { CldUploadWidget } from 'next-cloudinary';
import { addProduct } from '../../actions/product'; // We will create this next

export default function AdminPage() {
  const [imageUrl, setImageUrl] = useState("");

  return (
    <div className="min-h-screen bg-black text-white p-8 font-sans">
      <div className="max-w-2xl mx-auto glass p-10 rounded-lg border border-zinc-800">
        <h1 className="serif text-4xl mb-8 gradient-text">Admin: Add New Fragrance</h1>
        
        <form action={addProduct} className="space-y-6">
          <input name="name" placeholder="Fragrance Name" className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded focus:border-white outline-none" required />
          <textarea name="description" placeholder="Luxury Description" className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded focus:border-white outline-none" rows={3} />
          <input name="price" type="number" step="0.01" placeholder="Price (e.g., 85.00)" className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded focus:border-white outline-none" required />
          <input name="variantId" placeholder="Lemon Squeezy Variant ID" className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded focus:border-white outline-none" required />
          
          {/* Cloudinary Image Upload */}
          <CldUploadWidget uploadPreset="sirance_uploads" onUpload={(result: any) => setImageUrl(result.info.secure_url)}>
            {({ open }) => (
              <button type="button" onClick={() => open()} className="w-full p-6 border-2 border-dashed border-zinc-700 rounded hover:border-zinc-400 transition text-zinc-400">
                {imageUrl ? "✨ Image Uploaded Successfully" : "Click to Upload Product Photo"}
              </button>
            )}
          </CldUploadWidget>

          <input type="hidden" name="imageUrl" value={imageUrl} />
          
          <button type="submit" className="w-full py-4 bg-white text-black font-bold hover:bg-zinc-200 transition tracking-widest">
            PUBLISH TO COLLECTION
          </button>
        </form>
      </div>
    </div>
  );
}