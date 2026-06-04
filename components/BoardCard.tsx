import Link from "next/link";
import Image from "next/image";
import type { BoardView } from "@/lib/types";

export function BoardCard({ board }: { board: BoardView }) {
  const preview = board.products?.slice(0, 4) ?? [];

  return (
    <Link
      href={`/boards/${board.id}`}
      className="block rounded-md bg-white p-3 shadow-sm ring-1 ring-[var(--border)] transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="grid aspect-square grid-cols-2 gap-1 overflow-hidden rounded-md bg-[var(--muted)]">
        {preview.length > 0 ? (
          preview.map((product) => (
            <div key={product.id} className="relative">
              <Image src={product.imageUrl} alt={product.title} fill sizes="160px" className="object-cover" />
            </div>
          ))
        ) : (
          <div className="col-span-2 flex items-center justify-center text-sm text-[var(--muted-foreground)]">
            Empty board
          </div>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-semibold">{board.name}</h3>
        <p className="text-sm text-[var(--muted-foreground)]">{board.products?.length ?? 0} products</p>
      </div>
    </Link>
  );
}
