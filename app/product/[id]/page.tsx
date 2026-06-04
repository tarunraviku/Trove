import Image from "next/image";
import { notFound } from "next/navigation";
import { Flag, Link2Off } from "lucide-react";
import { AgentButtons } from "@/components/AgentButtons";
import { SaveButton } from "@/components/SaveButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[var(--muted)] lg:sticky lg:top-24">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />
      </div>
      <section className="grid content-start gap-5">
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-2">
            <Badge>{product.source}</Badge>
            <Badge>{product.category}</Badge>
          </div>
          <h1 className="text-3xl font-black leading-tight tracking-tight">{product.title}</h1>
          <p className="text-2xl font-bold">{formatPrice(product.price, product.currency)}</p>
        </div>

        <p className="leading-7 text-[var(--muted-foreground)]">{product.description}</p>

        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <Badge key={tag} className="bg-[var(--accent)]">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="grid gap-3">
          <AgentButtons originalUrl={product.originalUrl} />
          <SaveButton productId={product.id} />
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
          <Button type="button" variant="ghost" size="sm">
            <Flag className="h-4 w-4" />
            Report product
          </Button>
          <Button type="button" variant="ghost" size="sm">
            <Link2Off className="h-4 w-4" />
            Report issue with link
          </Button>
        </div>
      </section>
    </div>
  );
}
