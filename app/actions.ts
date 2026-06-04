"use server";

import { redirect } from "next/navigation";
import {
  createBoard,
  createProduct,
  saveProductToDefaultBoard
} from "@/lib/data";

export async function createBoardAction(formData: FormData) {
  await createBoard(formData);
}

export async function saveProductAction(productId: string) {
  await saveProductToDefaultBoard(productId);
}

export async function submitProductAction(formData: FormData) {
  const id = await createProduct(formData);
  redirect(`/product/${id}`);
}
