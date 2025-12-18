import Image from "next/image";

export const dynamic = "force-dynamic";

async function getProduct(slug) {
  const baseUrl = "http://localhost:1337";
  const url = `${baseUrl}/api/products?filters[slug][$eq]=${encodeURIComponent(
    slug
  )}&populate=mainImage`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    const json = await res.json();

    if (!json.data || json.data.length === 0) return null;

    const item = json.data[0];
    const data = item.attributes ? item.attributes : item;

    let imageUrl = "/placeholder.png";
    const img = data.mainImage || item.mainImage;

    if (img?.url) {
      imageUrl = img.url.startsWith("http")
        ? img.url
        : `${baseUrl}${img.url}`;
    }

    return {
      id: item.id,
      name: data.name,
      slug: data.slug,
      description: data.description,
      price: data.price,
      badge: data.badge,
      bundleType: data.bundleType,
      imageUrl,
    };
  } catch (err) {
    console.error("Fetch failed:", err);
    return null;
  }
}

export default async function ProductPage({ params }) {
  const { slug } = await params;   // <<< IMPORTANT FIX
  const product = await getProduct(slug);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center">
        <p className="text-sm">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-10">
      <main className="mx-auto max-w-6xl px-3 pt-6 md:px-4">
        <div className="grid gap-6 md:grid-cols-[1.1fr,1fr]">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-[4/5]">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover rounded-md"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              {product.badge && (
                <span className="inline-block rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-300">
                  {product.badge}
                </span>
              )}
              <h1 className="mt-2 text-2xl font-bold">{product.name}</h1>
              <p className="mt-1 text-xs uppercase text-slate-400">
                Bundle type: {product.bundleType || "Standard"}
              </p>
            </div>

            <p className="text-sm text-slate-300">
              {product.description}
            </p>

            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-400">
                ₹{product.price}
              </div>
              <p className="text-xs text-slate-400">
                Prices include basic logo printing.
              </p>
            </div>

            <button className="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400">
              Add to Cart
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
