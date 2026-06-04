import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SearchBar({
  query,
  compact = false
}: {
  query?: string;
  compact?: boolean;
}) {
  return (
    <form action="/search" className={cn("flex gap-2", compact && "max-w-xl")}>
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
        <Input
          name="q"
          defaultValue={query}
          placeholder="Search products, categories, tags"
          className="pl-9"
        />
      </div>
      <Button type="submit" size="sm">
        Search
      </Button>
    </form>
  );
}
