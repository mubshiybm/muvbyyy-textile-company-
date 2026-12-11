import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { products, currency } from "../data/products";
import type { Cart, Product } from "../types";

const storageKey = "muvbyyyy-bag-v1";
const maximumQuantity = 99;

type BagContextValue = {
  cart: Cart;
  items: Array<{ product: Product; quantity: number }>;
  itemCount: number;
  subtotal: number;
  feedback: string;
  add: (id: string) => void;
  changeQuantity: (id: string, delta: number) => void;
  remove: (id: string) => void;
};

const BagContext = createContext<BagContextValue | null>(null);

function isValidCart(value: unknown): Cart {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value).filter(
      ([id, quantity]) =>
        products.some((product) => product.id === id) &&
        Number.isSafeInteger(quantity) &&
        Number(quantity) > 0 &&
        Number(quantity) <= maximumQuantity,
    ),
  ) as Cart;
}

function readCart(): Cart {
  try {
    const stored = window.localStorage.getItem(storageKey);
    return stored ? isValidCart(JSON.parse(stored) as unknown) : {};
  } catch (error) {
    console.warn("The saved bag could not be read.", error);
    return {};
  }
}

export function BagProvider({ children }: PropsWithChildren) {
  const [cart, setCart] = useState<Cart>(readCart);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch (error) {
      console.error("The bag could not be saved.", error);
      setFeedback("Your browser could not save this bag. Keep this page open while you shop.");
    }
  }, [cart]);

  const add = useCallback((id: string) => {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    setCart((current) => {
      const quantity = current[id] ?? 0;
      if (quantity >= maximumQuantity) {
        setFeedback(`You can add up to ${maximumQuantity} of each fabric.`);
        return current;
      }
      setFeedback(`${product.name} added to your bag.`);
      return { ...current, [id]: quantity + 1 };
    });
  }, []);

  const changeQuantity = useCallback((id: string, delta: number) => {
    setCart((current) => {
      const next = (current[id] ?? 0) + delta;
      if (next < 1) {
        const { [id]: _removed, ...remaining } = current;
        return remaining;
      }
      if (next > maximumQuantity) {
        setFeedback(`You can add up to ${maximumQuantity} of each fabric.`);
        return current;
      }
      return { ...current, [id]: next };
    });
  }, []);

  const remove = useCallback((id: string) => {
    setCart((current) => {
      const { [id]: _removed, ...remaining } = current;
      return remaining;
    });
  }, []);

  const value = useMemo(() => {
    const items = Object.entries(cart)
      .map(([id, quantity]) => {
        const product = products.find((item) => item.id === id);
        return product ? { product, quantity } : null;
      })
      .filter((item): item is { product: Product; quantity: number } => item !== null);
    const itemCount = items.reduce((count, item) => count + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
    return { cart, items, itemCount, subtotal, feedback, add, changeQuantity, remove };
  }, [cart, feedback, add, changeQuantity, remove]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const context = useContext(BagContext);
  if (!context) throw new Error("useBag must be used within a BagProvider.");
  return context;
}

export function formatPrice(amount: number) {
  return currency.format(amount);
}
