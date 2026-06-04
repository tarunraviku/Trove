import { Plus } from "lucide-react";
import { createBoardAction } from "@/app/actions";
import { BoardCard } from "@/components/BoardCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getBoards } from "@/lib/data";

export default async function BoardsPage() {
  const boards = await getBoards();

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6">
      <div>
        <h1 className="text-2xl font-black tracking-tight">Boards</h1>
        <p className="mt-1 text-sm text-[var(--muted-foreground)]">Mock user boards for saved products.</p>
      </div>

      <form action={createBoardAction} className="grid gap-3 rounded-md border border-[var(--border)] bg-white p-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div className="grid gap-1.5">
          <Label htmlFor="name">New board</Label>
          <Input id="name" name="name" placeholder="Desk setup, summer fits, apartment ideas" required />
        </div>
        <label className="flex h-10 items-center gap-2 text-sm font-semibold">
          <input name="isPublic" type="checkbox" defaultChecked className="h-4 w-4" />
          Public
        </label>
        <Button type="submit">
          <Plus className="h-4 w-4" />
          Create
        </Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {boards.map((board) => (
          <BoardCard key={board.id} board={board} />
        ))}
      </div>
    </div>
  );
}
