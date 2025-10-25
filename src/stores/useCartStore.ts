import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  description?: string;
  qty?: number;
};

export type CartState = {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  updateQuantity: (id: number, qty: number) => void;
};

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      addToCart: (product) => {
        const exist = get().cart.find((item) => item.id === product.id);
        let newCart: Product[];

        if (exist) {
          newCart = get().cart.map((item) =>
            item.id === product.id
              ? { ...item, qty: (item.qty ?? 1) + 1 }
              : item
          );
        } else {
          newCart = [...get().cart, { ...product, qty: 1 }];
        }

        set({ cart: newCart });
      },

      removeFromCart: (id) =>
        set({
          cart: get().cart.filter((item) => item.id !== id),
        }),

      clearCart: () => set({ cart: [] }),

      updateQuantity: (id, qty) => {
        set({
          cart: get().cart.map((item) =>
            item.id === id
              ? { ...item, qty: qty > 0 ? qty : 1 }
              : item
          ),
        });
      },
    }),
    {
      name: "cart-storage",
    }
  )
);

export default useCartStore;
