export interface FavoriteItem {
  id: string;
  name: string;
  description: string;
  images: string[];
  url: string;
  category: string;
  tags: string[];
  rating: number; // 1-5
  created_at: string; // ISO-8601
  updated_at: string; // ISO-8601
  is_deleted: boolean;
  deleted_at: string | null;
}

export type CreateFavoriteItem = Omit<FavoriteItem, 'id' | 'created_at' | 'updated_at' | 'is_deleted' | 'deleted_at'>;
export type UpdateFavoriteItem = Partial<CreateFavoriteItem>;
