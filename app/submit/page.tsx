import { submitProductAction } from "@/app/actions";
import { categories, sources } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <div className="mb-5">
        <h1 className="text-2xl font-black tracking-tight">Submit Product</h1>
        <p className="mt-1 text-sm text-[var(--muted-foreground)]">Add a marketplace find to Trove.</p>
      </div>

      <form action={submitProductAction} className="grid gap-4 rounded-md border border-[var(--border)] bg-white p-4">
        <div className="grid gap-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" required />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" name="description" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="price">Price</Label>
            <Input id="price" name="price" type="number" min="0" step="0.01" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="currency">Currency</Label>
            <Input id="currency" name="currency" defaultValue="USD" required />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="source">Source</Label>
            <select id="source" name="source" required className="h-10 rounded-md border border-[var(--border)] bg-white px-3 text-sm">
              {sources.map((source) => (
                <option key={source}>{source}</option>
              ))}
            </select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="category">Category</Label>
            <select id="category" name="category" required className="h-10 rounded-md border border-[var(--border)] bg-white px-3 text-sm">
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="originalUrl">Original URL</Label>
          <Input id="originalUrl" name="originalUrl" type="url" required />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="imageUrl">Image URL</Label>
          <Input id="imageUrl" name="imageUrl" type="url" required />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="tags">Tags</Label>
          <Input id="tags" name="tags" placeholder="Comma separated, e.g. desk, aluminum, compact" />
        </div>
        <Button type="submit">Submit product</Button>
      </form>
    </div>
  );
}
