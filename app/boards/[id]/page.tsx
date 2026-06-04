import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/ProductGrid";
import { Badge } from "@/components/ui/badge";
import { getBoard } from "@/lib/data";

type BoardPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BoardPage({ params }: BoardPageProps) {
  const { id } = await params;
  const board = await getBoard(id);

  if (!board) notFound();

  return (
    <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight">{board.name}</h1>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{board.products?.length ?? 0} saved products</p>
        </div>
        <Badge>{board.isPublic ? "Public" : "Private"}</Badge>
      </div>
      <ProductGrid products={board.products ?? []} />
    </div>
  );
}
