import { categories, sources } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CategoryFilter({
  values
}: {
  values: {
    q?: string;
    category?: string;
    source?: string;
    minPrice?: string;
    maxPrice?: string;
  };
}) {
  return (
    <form action="/search" className="grid gap-3 rounded-md border border-[var(--border)] bg-white p-4 md:grid-cols-5">
      <input type="hidden" name="q" value={values.q ?? ""} />
      <div className="grid gap-1.5">
        <Label htmlFor="category">Category</Label>
        <select
          id="category"
          name="category"
          defaultValue={values.category ?? ""}
          className="h-10 rounded-md border border-[var(--border)] bg-white px-3 text-sm"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="source">Source</Label>
        <select
          id="source"
          name="source"
          defaultValue={values.source ?? ""}
          className="h-10 rounded-md border border-[var(--border)] bg-white px-3 text-sm"
        >
          <option value="">All sources</option>
          {sources.map((source) => (
            <option key={source}>{source}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="minPrice">Min price</Label>
        <Input id="minPrice" type="number" name="minPrice" min="0" step="1" defaultValue={values.minPrice} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="maxPrice">Max price</Label>
        <Input id="maxPrice" type="number" name="maxPrice" min="0" step="1" defaultValue={values.maxPrice} />
      </div>
      <div className="flex items-end">
        <Button type="submit" className="w-full">
          Apply
        </Button>
      </div>
    </form>
  );
}
