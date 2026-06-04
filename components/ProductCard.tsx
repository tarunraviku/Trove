import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SaveButton } from "@/components/SaveButton";
import { formatPrice } from "@/lib/utils";
import type { ProductView } from "@/lib/types";

export function ProductCard({ product }: { product: ProductView }) {
  return (
    <article className="group break-inside-avoid overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-[var(--border)] transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--muted)]">
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="grid gap-3 p-3">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/product/${product.id}`} className="min-w-0">
            <h3 className="line-clamp-2 text-sm font-semibold leading-snug">{product.title}</h3>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              {formatPrice(product.price, product.currency)}
            </p>
          </Link>
          <Badge>{product.source}</Badge>
        </div>
        <SaveButton productId={product.id} />
      </div>
    </article>
  );
}
