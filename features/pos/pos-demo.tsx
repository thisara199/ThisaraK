"use client";
import { useState } from "react";
import {
  Minus,
  Plus,
  ArrowRight,
  ShoppingBag,
  Check,
  RotateCcw,
  Coffee,
  BookOpen,
  LampDesk,
  Milk,
} from "lucide-react";
import {
  catalog,
  checkout,
  money,
  setQuantity,
  cartTotal,
  type Cart,
  type Product,
} from "@/lib/cart";
const icons = [Coffee, BookOpen, LampDesk, Milk];
export function PosDemo() {
  const [products, setProducts] = useState(catalog);
  const [cart, setCart] = useState<Cart>({});
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState(
    "Select an item to start a sample sale.",
  );
  const [receipt, setReceipt] = useState<
    ReturnType<typeof checkout>["receipt"] | null
  >(null);
  function update(product: Product, quantity: number) {
    try {
      setCart(setQuantity(cart, product, quantity));
      setReceipt(null);
      setMessage(`${product.name}: ${quantity} in cart.`);
    } catch (error) {
      setMessage((error as Error).message);
    }
  }
  function pay() {
    try {
      const result = checkout(cart, products);
      setReceipt(result.receipt);
      setProducts(result.products);
      setCart({});
      setMessage(
        "Sample sale complete. Local stock updated. No payment was taken.",
      );
    } catch (error) {
      setMessage((error as Error).message);
    }
  }
  return (
    <div className="pos-app">
      <div className="pos-top">
        <span>
          <span className="pos-brand">
            s<span>ø</span>le
          </span>
          <span className="pos-brand-detail"> / THE RETAIL SANDBOX</span>
        </span>
        <span className="demo-label">NO REAL PAYMENTS</span>
      </div>
      <div className="pos-body">
        <div className="pos-catalog">
          <div className="pos-title">
            <h3>Good things, in store.</h3>
            <button
              className="icon-button"
              aria-label="Reset POS sandbox"
              onClick={() => {
                setCart({});
                setProducts(catalog);
                setReceipt(null);
                setMessage("Sample inventory reset.");
              }}
            >
              <RotateCcw size={14} />
            </button>
          </div>
          <div className="filter-tabs" aria-label="Product categories">
            {["All", "Objects", "Stationery"].map((item) => (
              <button
                key={item}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="pos-products">
            {products
              .filter(
                (product) => filter === "All" || product.category === filter,
              )
              .map((product) => {
                const Icon =
                  icons[catalog.findIndex((p) => p.id === product.id)];
                return (
                  <button
                    className="pos-product"
                    key={product.id}
                    onClick={() => update(product, (cart[product.id] || 0) + 1)}
                  >
                    <span className="sr-only">Add </span>
                    <div className={`object-art ${product.color}`}>
                      <Icon size={51} strokeWidth={1.2} />
                      <span className="product-add">
                        <Plus size={13} />
                      </span>
                    </div>
                    <div className="product-info">
                      <strong>{product.name}</strong>
                      <span>{money(product.price)}</span>
                    </div>
                    <small>{product.stock} in stock</small>
                  </button>
                );
              })}
          </div>
        </div>
        <div className="pos-cart">
          <div className="cart-heading">
            <h4>{receipt ? "Your receipt" : "Current order"}</h4>
            <ShoppingBag size={16} />
          </div>
          {receipt ? (
            <div className="receipt">
              <span className="receipt-check">
                <Check size={22} />
              </span>
              <p>All checked out.</p>
              <small>SAMPLE RECEIPT · USD</small>
              {receipt.lines.map((line) => (
                <div key={line.name}>
                  <span>
                    {line.quantity} × {line.name}
                  </span>
                  <span>{money(line.price * line.quantity)}</span>
                </div>
              ))}
              <div className="receipt-total">
                <strong>Total</strong>
                <strong>{money(receipt.total)}</strong>
              </div>
              <p className="receipt-note">
                Simulation only. No payment taken.
                <br />
                No taxes or fees applied.
              </p>
              <button
                className="button subtle small"
                onClick={() => {
                  setReceipt(null);
                  setMessage("Ready for another sample sale.");
                }}
              >
                New sale <ArrowRight size={13} />
              </button>
            </div>
          ) : (
            <>
              <div className="cart-lines">
                {Object.keys(cart).length === 0 ? (
                  <div className="cart-empty">
                    <ShoppingBag size={27} strokeWidth={1} />
                    <p>A little empty here.</p>
                    <span>Add something from the catalog.</span>
                  </div>
                ) : (
                  Object.entries(cart).map(([id, quantity]) => {
                    const product = products.find((p) => p.id === id)!;
                    return (
                      <div className="cart-line" key={id}>
                        <strong>{product.name}</strong>
                        <span>{money(product.price * quantity)}</span>
                        <div className="quantity-control">
                          <button
                            aria-label={`Remove one ${product.name}`}
                            onClick={() => update(product, quantity - 1)}
                          >
                            <Minus size={12} />
                          </button>
                          <span>{quantity}</span>
                          <button
                            aria-label={`Add one ${product.name}`}
                            onClick={() => update(product, quantity + 1)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              <div className="cart-summary">
                <div>
                  <span>
                    Total <small>USD</small>
                  </span>
                  <strong>{money(cartTotal(cart, products))}</strong>
                </div>
                <button
                  className="button primary"
                  onClick={pay}
                  disabled={!Object.keys(cart).length}
                >
                  Simulate checkout <ArrowRight size={15} />
                </button>
                <small>Sample prices · No taxes or fees</small>
              </div>
            </>
          )}
          <p role="status" className="pos-feedback">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
