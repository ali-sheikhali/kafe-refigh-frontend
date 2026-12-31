export type Product = {
  id: number;
  category_id: number;
  product_name: string;
  product_description: string | null;
  price: number;
  quantity: number;
  is_active: boolean;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};
