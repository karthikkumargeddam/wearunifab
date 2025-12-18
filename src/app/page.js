import Image from "next/image";
import { ProductCarousel } from "@/components/product/product-carousel";

export const dynamic = "force-dynamic";

async function getProducts() {
  const baseUrl = "http://localhost:1337";

  try {
    const res = await fetch(`${baseUrl}/api/products?populate=mainImage`, {
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Strapi error:", res.status, text);
      return { products: [], error: `Status ${res.status}` };
    }

    const json = await res.json();

    const products = (json.data || []).map((item) => {
      // default img
      let imageUrl = "/placeholder.png";

      // if you already added mainImage in Strapi, use it
      if (item.mainImage && item.mainImage.url) {
        imageUrl = item.mainImage.url.startsWith("http")
          ? item.mainImage.url
          : `${baseUrl}${item.mainImage.url}`;
      }

      return {
        id: item.id,
        name: item.name || "Untitled product",
        price: item.price || 0,
        imageUrl,                 // 🔥 this is what ProductCard will use
        badge: item.badge || "",
        bundleType: item.bundleType || "",
      };
    });

    return { products, error: null };
  } catch (err) {
    console.error("Fetch failed:", err);
    return { products: [], error: err.message || "Network error" };
  }
}

export default async function Home() {
  const { products, error } = await getProducts();

  return (
    <div className="min-h-screen bg-slate-900 pb-10">
      {/* Hero banner */}
      <section className="relative mx-auto mb-6 max-w-6xl px-3 pt-3 md:px-4">
        <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
          <div className="absolute inset-0 opacity-40">
            <Image
              src="/images/hero-workwear.jpg"
              alt="Durable workwear"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 flex flex-col gap-3 p-6 py-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-md space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
                Durable · Reliable · Professional
              </p>
              <h1 className="text-2xl font-extrabold md:text-3xl">
                Custom Workwear Bundles for Your Team
              </h1>
              <p className="text-sm text-slate-200">
                T-shirts, polos, hoodies &amp; jackets with your logo – perfect
                for start-ups, hospitality, salons, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {error && (
        <p className="mx-auto mb-4 max-w-6xl px-3 text-sm text-red-400">
          Could not load products from Strapi: {error}
        </p>
      )}

      {/* ✅ always pass an array */}
      <ProductCarousel title="Popular Bundles" products={products || []} />
    </div>
  );
}
