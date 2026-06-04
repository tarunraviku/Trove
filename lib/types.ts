export type ProductView = {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  source: string;
  originalUrl: string;
  imageUrl: string;
  category: string;
  tags: string[];
  createdAt: Date;
  uploadedById: string;
};

export type BoardView = {
  id: string;
  name: string;
  userId: string;
  isPublic: boolean;
  createdAt: Date;
  products?: ProductView[];
};
