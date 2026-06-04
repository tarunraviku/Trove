"use client";

import { Bookmark } from "lucide-react";
import { useTransition } from "react";
import { saveProductAction } from "@/app/actions";
import { Button } from "@/components/ui/button";

export function SaveButton({ productId }: { productId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      disabled={isPending}
      onClick={(event) => {
        event.preventDefault();
        startTransition(() => saveProductAction(productId));
      }}
      aria-label="Save product"
    >
      <Bookmark className="h-4 w-4" />
      {isPending ? "Saving" : "Save"}
    </Button>
  );
}
