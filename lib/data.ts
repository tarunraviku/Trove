import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { MOCK_USER_ID, mockBoards, sampleProducts } from "@/lib/mock-data";
import type { BoardView, ProductView } from "@/lib/types";

type ProductFilters = {
  query?: string;
  category?: string;
  source?: string;
  minPrice?: string;
  maxPrice?: string;
};

const hasDatabase = Boolean(process.env.DATABASE_URL);
const runtimeProducts = [...sampleProducts];
const runtimeBoards = [...mockBoards];

function serializeProduct(product: {
  id: string;
  title: string;
  description: string;
  price: unknown;
  currency: string;
  source: string;
  originalUrl: string;
  imageUrl: string;
  category: string;
  tags: string[];
  createdAt: Date;
  uploadedById: string;
}): ProductView {
  return {
    ...product,
    price: Number(product.price)
  };
}

function matchesFilters(product: ProductView, filters: ProductFilters) {
  const query = filters.query?.trim().toLowerCase();
  const minPrice = filters.minPrice ? Number(filters.minPrice) : undefined;
  const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : undefined;

  return (
    (!query ||
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.tags.some((tag) => tag.toLowerCase().includes(query))) &&
    (!filters.category || product.category === filters.category) &&
    (!filters.source || product.source === filters.source) &&
    (minPrice === undefined || product.price >= minPrice) &&
    (maxPrice === undefined || product.price <= maxPrice)
  );
}

export async function getProducts(filters: ProductFilters = {}) {
  if (!hasDatabase) {
    return runtimeProducts
      .filter((product) => matchesFilters(product, filters))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  const query = filters.query?.trim();
  const minPrice = filters.minPrice ? Number(filters.minPrice) : undefined;
  const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : undefined;

  const products = await prisma.product.findMany({
    where: {
      AND: [
        query
          ? {
              OR: [
                { title: { contains: query, mode: "insensitive" } },
                { category: { contains: query, mode: "insensitive" } },
                { tags: { has: query } }
              ]
            }
          : {},
        filters.category ? { category: filters.category } : {},
        filters.source ? { source: filters.source } : {},
        minPrice !== undefined ? { price: { gte: minPrice } } : {},
        maxPrice !== undefined ? { price: { lte: maxPrice } } : {}
      ]
    },
    orderBy: { createdAt: "desc" }
  });

  return products.map(serializeProduct);
}

export async function getProduct(id: string) {
  if (!hasDatabase) {
    return runtimeProducts.find((product) => product.id === id) ?? null;
  }

  const product = await prisma.product.findUnique({ where: { id } });
  return product ? serializeProduct(product) : null;
}

export async function getBoards() {
  if (!hasDatabase) return runtimeBoards;

  const boards = await prisma.board.findMany({
    where: { userId: MOCK_USER_ID },
    include: {
      savedProducts: {
        include: { product: true },
        orderBy: { createdAt: "desc" }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return boards.map((board) => ({
    id: board.id,
    name: board.name,
    userId: board.userId,
    isPublic: board.isPublic,
    createdAt: board.createdAt,
    products: board.savedProducts.map((saved) => serializeProduct(saved.product))
  }));
}

export async function getBoard(id: string) {
  const boards = await getBoards();
  return boards.find((board) => board.id === id) ?? null;
}

export async function createBoard(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;

  if (!hasDatabase) {
    runtimeBoards.unshift({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      name,
      userId: MOCK_USER_ID,
      isPublic: formData.get("isPublic") === "on",
      createdAt: new Date(),
      products: []
    });
    revalidatePath("/boards");
    return;
  }

  await prisma.user.upsert({
    where: { id: MOCK_USER_ID },
    update: {},
    create: { id: MOCK_USER_ID, name: "Mock User", email: "mock@trove.local" }
  });

  await prisma.board.create({
    data: {
      name,
      userId: MOCK_USER_ID,
      isPublic: formData.get("isPublic") === "on"
    }
  });

  revalidatePath("/boards");
}

export async function saveProductToDefaultBoard(productId: string) {
  if (!hasDatabase) {
    const product = runtimeProducts.find((item) => item.id === productId);
    const board = runtimeBoards[0];
    if (product && board && !board.products?.some((item) => item.id === productId)) {
      board.products = [product, ...(board.products ?? [])];
    }
    revalidatePath("/boards");
    return;
  }

  await prisma.user.upsert({
    where: { id: MOCK_USER_ID },
    update: {},
    create: { id: MOCK_USER_ID, name: "Mock User", email: "mock@trove.local" }
  });

  const board = await prisma.board.upsert({
    where: { id: "default-board" },
    update: {},
    create: {
      id: "default-board",
      name: "Saved Finds",
      userId: MOCK_USER_ID,
      isPublic: true
    }
  });

  await prisma.savedProduct.upsert({
    where: {
      userId_productId_boardId: {
        userId: MOCK_USER_ID,
        productId,
        boardId: board.id
      }
    },
    update: {},
    create: {
      userId: MOCK_USER_ID,
      productId,
      boardId: board.id
    }
  });

  revalidatePath("/boards");
}

export async function createProduct(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const productInput = {
    title,
    description: String(formData.get("description") ?? "").trim(),
    price: Number(formData.get("price") ?? 0),
    currency: String(formData.get("currency") ?? "USD").trim() || "USD",
    source: String(formData.get("source") ?? "").trim(),
    originalUrl: String(formData.get("originalUrl") ?? "").trim(),
    imageUrl: String(formData.get("imageUrl") ?? "").trim(),
    category: String(formData.get("category") ?? "").trim(),
    tags
  };

  if (!hasDatabase) {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const product = {
      id,
      ...productInput,
      createdAt: new Date(),
      uploadedById: MOCK_USER_ID
    };
    runtimeProducts.unshift(product);
    revalidatePath("/");
    return id;
  }

  await prisma.user.upsert({
    where: { id: MOCK_USER_ID },
    update: {},
    create: { id: MOCK_USER_ID, name: "Mock User", email: "mock@trove.local" }
  });

  const product = await prisma.product.create({
    data: {
      ...productInput,
      uploadedById: MOCK_USER_ID
    }
  });

  revalidatePath("/");
  return product.id;
}
