export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  color: string;
};
export const catalog: Product[] = [
  {
    id: "cup",
    name: "Studio mug",
    category: "Objects",
    price: 1800,
    stock: 8,
    color: "sand",
  },
  {
    id: "book",
    name: "Everyday notebook",
    category: "Stationery",
    price: 1200,
    stock: 12,
    color: "blue",
  },
  {
    id: "lamp",
    name: "Arc desk lamp",
    category: "Objects",
    price: 6400,
    stock: 3,
    color: "orange",
  },
  {
    id: "bottle",
    name: "Field bottle",
    category: "Objects",
    price: 2400,
    stock: 6,
    color: "green",
  },
];
export type Cart = Record<string, number>;
export function setQuantity(
  cart: Cart,
  product: Product,
  quantity: number,
): Cart {
  if (!Number.isInteger(quantity) || quantity < 0)
    throw new Error("Quantity must be a whole, non-negative number.");
  if (quantity > product.stock)
    throw new Error(
      `Only ${product.stock} ${product.name.toLowerCase()} available.`,
    );
  const updated = { ...cart };
  if (quantity === 0) delete updated[product.id];
  else updated[product.id] = quantity;
  return updated;
}
export function cartTotal(cart: Cart, products: Product[]) {
  return Object.entries(cart).reduce((total, [id, quantity]) => {
    const product = products.find((p) => p.id === id);
    if (!product) throw new Error("Unknown product.");
    return total + product.price * quantity;
  }, 0);
}
export function checkout(cart: Cart, products: Product[]) {
  if (!Object.keys(cart).length)
    throw new Error("Add an item before checkout.");
  const lines = Object.entries(cart).map(([id, quantity]) => {
    const product = products.find((p) => p.id === id);
    if (!product) throw new Error("Unknown product.");
    setQuantity({}, product, quantity);
    if (quantity === 0) throw new Error("Receipt quantities must be positive.");
    return { name: product.name, quantity, price: product.price };
  });
  return {
    receipt: { lines, total: cartTotal(cart, products) },
    products: products.map((p) => ({
      ...p,
      stock: p.stock - (cart[p.id] || 0),
    })),
  };
}
export const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );
