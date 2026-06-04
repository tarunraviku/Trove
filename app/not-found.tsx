import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-4 text-center">
      <div className="grid gap-3">
        <h1 className="text-2xl font-black">Not found</h1>
        <p className="text-[var(--muted-foreground)]">That Trove page or product does not exist.</p>
        <Button asChild>
          <Link href="/">Back to feed</Link>
        </Button>
      </div>
    </div>
  );
}
