export type OrderItemPayload = {
  food_id: number;
  quantity: number;
};

export type CreateOrderPayload = {
  customer_name: string;
  customer_phone: string;
  address: string;
  items: OrderItemPayload[];
};

export type OrderItemResponse = {
  id: number;
  order_id: number;
  food_id: number;
  food_name: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
};

export type OrderResponse = {
  id: number;
  customer_name: string;
  customer_phone: string;
  address: string;
  total_price: number;
  status: "confirmed" | "cancelled";
  created_at: string;
  updated_at: string | null;
  items: OrderItemResponse[];
};
