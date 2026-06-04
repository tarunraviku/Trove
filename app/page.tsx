import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";
import { getProducts } from "@/lib/data";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6">
      <section className="grid gap-3">
        <div>
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">Trove</h1>
          <p className="mt-2 max-w-2xl text-[var(--muted-foreground)]">
            Browse global marketplace finds in a fast visual feed.
          </p>
        </div>
        <div className="sm:hidden">
          <SearchBar />
        </div>
      </section>
      <ProductGrid products={products} />
    </div>
  );
}
