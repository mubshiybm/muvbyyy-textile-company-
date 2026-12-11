import { useEffect, useRef, useState, type FormEvent, type PointerEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { products } from "./data/products";
import { whatsappNumber } from "./constants";
import { ProductCatalog } from "./components/ProductCatalog";

function PageMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} — MUVBYYYY TEXTILE LTD.`;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", description);
  }, [title, description]);
  return null;
}

function Hero() {
  const [activeIndex, setActiveIndex] = useState(1);
  const startX = useRef<number | null>(null);
  const selectedProduct = products[activeIndex];
  const move = (step: number) => setActiveIndex((index) => (index + step + products.length) % products.length);
  const pointerDown = (event: PointerEvent<HTMLDivElement>) => { startX.current = event.clientX; };
  const pointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
  };

  return (
    <section className="hero full-hero" id="top" aria-labelledby="hero-title">
      <span className="hero-backdrop-word" aria-hidden="true">MUVBYYYY</span>
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-mark" aria-hidden="true" />A Nigerian textile point of view</p>
        <h1 id="hero-title">Cloth for<br />your own <em>story.</em></h1>
        <p className="hero-intro">The right fabric can change the whole feeling. Find colour, character, and a little room to make it yours.</p>
        <Link className="button button-dark" to="/collection">Shop the collection <span aria-hidden="true">↗</span></Link>
        <p className="hero-note">Illustrated avatar artwork — garment fit is not simulated.</p>
      </div>
      <div className="hero-art" onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={() => { startX.current = null; }}>
        <button className="avatar-button" type="button" onClick={() => move(1)} aria-label={`Featured fabric: ${selectedProduct.name}. Activate to view the next fabric`}>
          <img src="/avatar-cutout.png" alt="MUVBYYYY's illustrated style avatar" fetchPriority="high" />
        </button>
        <span className="hero-fabric-label">{selectedProduct.name} / {String(activeIndex + 1).padStart(2, "0")}</span>
      </div>
      <div className="hero-carousel-controls" role="group" aria-label="Featured fabric controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous featured fabric">←</button>
        <span aria-live="polite">{String(activeIndex + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next featured fabric">→</button>
      </div>
      <p className="hero-script" aria-hidden="true">Wear your point of view</p>
      <div className="hero-stamp" aria-hidden="true"><span>Cloth<br />with<br />character</span><i>✳</i></div>
      <div className="hero-bottomline"><span>Made for the moments that become yours</span><a href="#collection">Explore the edit <span aria-hidden="true">↓</span></a></div>
    </section>
  );
}

function HomePage() {
  const [newsletterMessage, setNewsletterMessage] = useState("Newsletter signup is a preview and isn’t connected yet.");
  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterMessage("Thanks for your interest. Connect a newsletter service here to collect signups.");
  };

  return (
    <>
      <PageMeta title="Home" description="Explore expressive textiles and considered cloth for the way you dress, gather, and make. Discover MUVBYYYY TEXTILE LTD." />
      <main id="main">
        <Hero />
        <section className="page-directory section-shell" aria-labelledby="page-directory-title">
          <div className="section-heading"><div><p className="eyebrow">Take your own route</p><h2 id="page-directory-title">Explore MUVBYYYY<span className="heading-period">.</span></h2></div><p className="section-heading-note">Step into the collection, the story, and the details behind the cloth.</p></div>
          <div className="page-directory-grid">
            <Link to="/collection"><span>01 / SHOP</span><strong>The collection</strong><i aria-hidden="true">↗</i></Link>
            <Link to="/about"><span>02 / STORY</span><strong>About MUVBYYYY</strong><i aria-hidden="true">↗</i></Link>
            <Link to="/gallery"><span>03 / VISUALS</span><strong>Fabric gallery</strong><i aria-hidden="true">↗</i></Link>
            <Link to="/contact"><span>04 / CONNECT</span><strong>Contact us</strong><i aria-hidden="true">↗</i></Link>
          </div>
        </section>
        <ProductCatalog limit={4} />
        <section className="story-section" id="story" aria-labelledby="story-title">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85" alt="A confident street-style look in a warm, sunlit setting" loading="lazy" /><span className="image-index">A point of view, in motion</span></div>
          <div className="story-copy"><p className="eyebrow">A note from MUVBYYYY</p><h2 id="story-title">The fabric is<br />just the <em>beginning.</em></h2><p>We believe what you wear can hold a feeling, a memory, or the start of an idea. MUVBYYYY TEXTILE LTD. is a place to find cloth with character—and the freedom to imagine what comes next.</p><p>Choose the colour that stays with you. Take your time with the texture. Then make it part of your own story.</p><Link className="text-link" to="/about">Find your starting point <span aria-hidden="true">↗</span></Link><span className="story-decoration" aria-hidden="true">M / T</span></div>
        </section>
        <section className="care-section section-shell" id="care" aria-labelledby="care-title">
          <div className="care-heading"><p className="eyebrow">Before you make it yours</p><h2 id="care-title">A few good things<br />to know<span className="heading-period">.</span></h2></div>
          <div className="care-list">
            <article className="care-item"><span className="care-number">01</span><div><h3>Details, together</h3><p>Colour and texture can look different on screen. Message us to confirm the fabric details before you decide.</p></div></article>
            <article className="care-item"><span className="care-number">02</span><div><h3>Delivery, confirmed in chat</h3><p>We’ll discuss availability, delivery arrangements, and any associated costs with you on WhatsApp.</p></div></article>
            <article className="care-item"><span className="care-number">03</span><div><h3>Care for your cloth</h3><p>Care needs vary by fabric. Ask us for the right care guidance for your selection before washing or storing it.</p></div></article>
          </div>
        </section>
        <section className="newsletter-section" aria-labelledby="newsletter-title">
          <div className="newsletter-inner"><div><p className="eyebrow">Notes from the cloth edit</p><h2 id="newsletter-title">A little colour<br />in your inbox.</h2><p className="newsletter-copy">New finds, thoughtful details, and ideas to make your own.</p></div>
            <form className="newsletter-form" onSubmit={handleNewsletter}><label htmlFor="newsletter-email">Your email address</label><div className="newsletter-input-row"><input id="newsletter-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /><button type="submit" aria-label="Sign up for the newsletter">Join us <span aria-hidden="true">↗</span></button></div><p className="newsletter-feedback" aria-live="polite">{newsletterMessage}</p></form>
          </div><div className="newsletter-flower" aria-hidden="true">✳</div>
        </section>
      </main>
    </>
  );
}

function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return <section className="page-hero" aria-labelledby="page-title"><p className="eyebrow">{eyebrow}</p><h1 id="page-title">{title}</h1><p>{children}</p></section>;
}

function CollectionPage() {
  return (
    <>
      <PageMeta title="Collection" description="Browse MUVBYYYY TEXTILE LTD. sample fabrics and explore cloth by category." />
      <main id="main">
        <PageHero eyebrow="MUVBYYYY / 01 — THE EDIT" title={<>The <em>collection.</em></>}>Browse the sample edit by fabric family or search for a starting point. Ask us to confirm product details and current prices in WhatsApp.</PageHero>
        <ProductCatalog />
        <section className="page-section page-two-column"><div className="page-copy"><p className="eyebrow">Want to know more?</p><h2>Look closer.<br />Ask us anything.</h2><p>Fabric appearance, availability, delivery, and final pricing can be confirmed directly with our team before you decide.</p><div className="page-link-row"><Link className="button button-dark" to="/contact">Talk to us <span aria-hidden="true">↗</span></Link><Link className="button button-outline" to="/gallery">Open the gallery <span aria-hidden="true">↗</span></Link></div></div><div className="page-image"><img src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=85" alt="A styling edit arranged in a flat lay" loading="lazy" /></div></section>
      </main>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageMeta title="About" description="Discover the point of view behind MUVBYYYY TEXTILE LTD. and its expressive cloth edit." />
      <main id="main">
        <PageHero eyebrow="MUVBYYYY / 02 — OUR POINT OF VIEW" title={<>Cloth is where<br />the story <em>begins.</em></>}>A Nigerian textile point of view, with room for every person to make the cloth their own.</PageHero>
        <section className="page-section"><p className="page-lead">What you wear can hold a feeling, a memory, or the start of an idea. We make space for the cloth—and for the stories you choose to tell with it.</p></section>
        <section className="page-section page-two-column"><div className="page-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85" alt="An expressive street-style look" loading="lazy" /></div><div className="page-copy"><p className="eyebrow">A note from MUVBYYYY</p><h2>Choose what<br />stays with you.</h2><p>MUVBYYYY TEXTILE LTD. is a place to explore colour, texture, and possibility. We believe the fabric is a beginning—not a set of instructions.</p><p>Take your time with the details. Ask us about a selection. Then imagine what comes next in your own way.</p><Link className="text-link" to="/collection">Explore the collection <span aria-hidden="true">↗</span></Link></div></section>
        <section className="page-section"><p className="eyebrow">How we see it</p><h2 className="page-section-heading">A few things we value<span className="heading-period">.</span></h2><div className="page-feature-grid"><article className="page-feature"><span>01 / INDIVIDUALITY</span><h3>Your point of view</h3><p>Choose the fabric that speaks to your own sense of colour, pattern, and style.</p></article><article className="page-feature"><span>02 / CURIOSITY</span><h3>Look a little closer</h3><p>Ask about the specific cloth, its appearance, and care before making a decision.</p></article><article className="page-feature"><span>03 / CONVERSATION</span><h3>Details, together</h3><p>We’ll confirm availability, delivery arrangements, and payment details in chat.</p></article></div></section>
        <section className="page-section page-two-column"><div className="page-copy"><p className="eyebrow">Ready when you are</p><h2>Find your<br />starting point.</h2><p>Browse the current sample edit or get in touch with the team to discuss a selection.</p><div className="page-link-row"><Link className="button button-dark" to="/collection">View collection <span aria-hidden="true">↗</span></Link><Link className="button button-outline" to="/contact">Contact us <span aria-hidden="true">↗</span></Link></div></div><div className="page-image"><img src="https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=1000&q=85" alt="Folded denim and fabric layers" loading="lazy" /></div></section>
      </main>
    </>
  );
}

function GalleryPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selected = products.find((product) => product.id === selectedId);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  return (
    <>
      <PageMeta title="Gallery" description="Explore the MUVBYYYY TEXTILE LTD. visual gallery of sample cloth and styling." />
      <main id="main">
        <PageHero eyebrow="MUVBYYYY / 03 — THE VISUAL EDIT" title={<>Cloth, in <em>motion.</em></>}>A closer look at the sample edit. Select an image to open it; replace these temporary visuals with approved brand photography before launch.</PageHero>
        <section className="page-section">
          <div className="gallery-grid" aria-label="Fabric and style gallery">{products.map((product, index) => <button className="gallery-card" type="button" key={product.id} onClick={() => setSelectedId(product.id)} aria-label={`View ${product.name}`}><img src={product.image} alt={product.alt} loading="lazy" /><span className="gallery-card-index">{String(index + 1).padStart(2, "0")} / MUVBYYYY</span><span className="gallery-card-title">{product.name}<i aria-hidden="true">↗</i></span></button>)}</div>
          <div className="page-link-row gallery-cta"><Link className="button button-dark" to="/collection">Shop the collection <span aria-hidden="true">↗</span></Link></div>
        </section>
      </main>
      <dialog className="gallery-dialog" ref={dialogRef} aria-labelledby="gallery-dialog-title" onClose={() => setSelectedId(null)}>
        {selected && <><div className="gallery-dialog-header"><div><h2 id="gallery-dialog-title">{selected.name}</h2><p>{selected.category} · Sample image</p></div><button className="dialog-close" type="button" aria-label="Close gallery image" onClick={() => setSelectedId(null)}>×</button></div><img src={selected.image} alt={selected.alt} /></>}
      </dialog>
    </>
  );
}

function ContactPage() {
  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "Hello MUVBYYYY TEXTILE LTD., I have a question.",
      "",
      `Name: ${String(data.get("name") ?? "").trim()}`,
      `Phone: ${String(data.get("phone") ?? "").trim()}`,
      `Message: ${String(data.get("message") ?? "").trim()}`,
    ].join("\n");
    window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
  };

  return (
    <>
      <PageMeta title="Contact" description="Contact MUVBYYYY TEXTILE LTD. on WhatsApp to ask about fabrics, availability, and delivery." />
      <main id="main">
        <PageHero eyebrow="MUVBYYYY / 04 — SAY HELLO" title={<>Let’s talk<br /><em>cloth.</em></>}>Questions about a fabric or a selection? Start a conversation with the team.</PageHero>
        <section className="page-section contact-layout">
          <div className="page-copy"><p className="eyebrow">The conversation starts here</p><h2>Details,<br />confirmed together.</h2><p>Use WhatsApp to ask about fabric details, availability, delivery arrangements, or payment. The team will confirm the next steps in chat.</p><a className="contact-method" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer"><strong>WhatsApp</strong><span>Message MUVBYYYY TEXTILE LTD. ↗</span></a><p className="contact-form-note">No order is confirmed until the team replies. This website does not process payments.</p></div>
          <form className="contact-form" onSubmit={handleContact}><p className="eyebrow">Send a message</p><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required /><label htmlFor="contact-phone">Phone number</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" required /><label htmlFor="contact-message">What would you like to ask?</label><textarea id="contact-message" name="message" rows={5} required /><button className="button button-dark" type="submit">Prepare WhatsApp message <span aria-hidden="true">↗</span></button><p className="contact-form-note">Your message opens in WhatsApp for you to review and send.</p></form>
        </section>
      </main>
    </>
  );
}

export { AboutPage, CollectionPage, ContactPage, GalleryPage, HomePage };
