import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { formatPrice, useBag } from "../store/BagContext";
import { whatsappNumber } from "../constants";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/collection", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader({ onOpenBag }: { onOpenBag: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { itemCount } = useBag();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="MUVBYYYY Textile home">
          <span>MUVBYYYY</span>
          <small>TEXTILE LTD.</small>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="menu-toggle-lines" aria-hidden="true" />
        </button>
        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          className="bag-trigger"
          type="button"
          aria-haspopup="dialog"
          aria-controls="bag-dialog"
          onClick={onOpenBag}
        >
          <span>Bag</span>
          <span className="bag-count" aria-label={`${itemCount} ${itemCount === 1 ? "item" : "items"} in bag`}>
            {itemCount}
          </span>
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="wordmark wordmark-light" to="/" aria-label="MUVBYYYY Textile home">
            <span>MUVBYYYY</span>
            <small>TEXTILE LTD.</small>
          </Link>
          <p>Cloth with character.<br />Room to make it yours.</p>
        </div>
        <div className="footer-links">
          <div>
            <h2>Explore</h2>
            {navigation.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
          </div>
          <div>
            <h2>Talk to us</h2>
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <p>Availability, delivery, and payment details are confirmed in chat.</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MUVBYYYY TEXTILE LTD.</span>
        <span>Made to be made yours.</span>
      </div>
    </footer>
  );
}

export function BagDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { items, subtotal, feedback, changeQuantity, remove } = useBag();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || items.length === 0) return;
    const formData = new FormData(form);
    const lines = items.map(({ product, quantity }) =>
      `• ${product.name} (${product.category}) × ${quantity} — ${formatPrice(product.price * quantity)}`,
    );
    const message = [
      "Hello MUVBYYYY TEXTILE LTD., I’d like to enquire about this order:",
      "",
      ...lines,
      "",
      `Sample subtotal: ${formatPrice(subtotal)}`,
      "",
      `Name: ${String(formData.get("name") ?? "").trim()}`,
      `Phone: ${String(formData.get("phone") ?? "").trim()}`,
      `Delivery address: ${String(formData.get("address") ?? "").trim()}`,
      "",
      "Please confirm availability, delivery arrangements, and payment details. I understand this request is not confirmed until your team replies.",
    ].join("\n");
    window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
  };

  return (
    <dialog
      className="bag-dialog"
      id="bag-dialog"
      aria-labelledby="bag-title"
      ref={dialogRef}
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <div className="bag-panel">
        <div className="bag-header">
          <div><p className="eyebrow">Your selections</p><h2 id="bag-title">Your bag<span className="heading-period">.</span></h2></div>
          <button className="dialog-close" type="button" aria-label="Close shopping bag" onClick={onClose}>×</button>
        </div>
        <div className="bag-items">
          {items.length === 0 ? <p className="bag-empty">Your bag is waiting for something good.</p> : items.map(({ product, quantity }) => (
            <article className="bag-line" key={product.id}>
              <img src={product.image} alt="" />
              <div>
                <h3>{product.name}</h3>
                <p className="bag-line-category">{product.category} · {formatPrice(product.price)} each</p>
                <div className="quantity-controls" aria-label={`Quantity for ${product.name}`}>
                  <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => changeQuantity(product.id, -1)}>−</button>
                  <span>{quantity}</span>
                  <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => changeQuantity(product.id, 1)}>+</button>
                </div>
                <button className="remove-item" type="button" onClick={() => remove(product.id)}>Remove</button>
              </div>
              <span className="bag-line-price">{formatPrice(product.price * quantity)}</span>
            </article>
          ))}
        </div>
        {items.length > 0 && (
          <>
            <div className="bag-summary">
              <div>Sample subtotal <small>Delivery and final details are confirmed in chat.</small></div>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <form className="checkout-form" onSubmit={handleCheckout}>
              <p className="checkout-note">Share your details and we’ll prepare a WhatsApp message for you to review and send. Your order is not confirmed until our team replies.</p>
              <label htmlFor="customer-name">Your name</label>
              <input id="customer-name" name="name" autoComplete="name" required />
              <label htmlFor="customer-phone">Phone number</label>
              <input id="customer-phone" name="phone" type="tel" autoComplete="tel" required />
              <label htmlFor="delivery-address">Delivery address</label>
              <textarea id="delivery-address" name="address" rows={3} autoComplete="street-address" required />
              <p className="checkout-note">We’ll confirm availability, delivery, and payment details with you in chat. No payment is taken on this site.</p>
              <button className="button button-dark checkout-submit" type="submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
            </form>
          </>
        )}
        <p className="storage-feedback" aria-live="polite">{feedback}</p>
      </div>
    </dialog>
  );
}
