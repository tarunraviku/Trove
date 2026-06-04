import { PrismaClient } from "@prisma/client";
import { MOCK_USER_ID, mockBoards, sampleProducts } from "../lib/mock-data";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { id: MOCK_USER_ID },
    update: {},
    create: {
      id: MOCK_USER_ID,
      name: "Mock User",
      email: "mock@trove.local"
    }
  });

  for (const product of sampleProducts) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {
        title: product.title,
        description: product.description,
        price: product.price,
        currency: product.currency,
        source: product.source,
        originalUrl: product.originalUrl,
        imageUrl: product.imageUrl,
        category: product.category,
        tags: product.tags
      },
      create: product
    });
  }

  for (const board of mockBoards) {
    await prisma.board.upsert({
      where: { id: board.id },
      update: {
        name: board.name,
        isPublic: board.isPublic
      },
      create: {
        id: board.id,
        name: board.name,
        userId: MOCK_USER_ID,
        isPublic: board.isPublic,
        createdAt: board.createdAt
      }
    });

    for (const product of board.products ?? []) {
      await prisma.savedProduct.upsert({
        where: {
          userId_productId_boardId: {
            userId: MOCK_USER_ID,
            productId: product.id,
            boardId: board.id
          }
        },
        update: {},
        create: {
          userId: MOCK_USER_ID,
          productId: product.id,
          boardId: board.id
        }
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
