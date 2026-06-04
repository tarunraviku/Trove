import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductGrid } from "@/components/ProductGrid";
import { SearchBar } from "@/components/SearchBar";
import { getProducts } from "@/lib/data";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    source?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const products = await getProducts({
    query: params.q,
    category: params.category,
    source: params.source,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice
  });

  return (
    <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6">
      <div className="grid gap-2">
        <h1 className="text-2xl font-black tracking-tight">Search Trove</h1>
        <SearchBar query={params.q} />
      </div>
      <CategoryFilter values={params} />
      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--muted-foreground)]">{products.length} products</p>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
