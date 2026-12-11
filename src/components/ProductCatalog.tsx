import { useMemo, useState } from "react";
import { products } from "../data/products";
import { formatPrice, useBag } from "../store/BagContext";

type ProductCatalogProps = {
  limit?: number;
  titleId?: string;
};

export function ProductCatalog({ limit, titleId = "collection-title" }: ProductCatalogProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { add } = useBag();
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const visibleProducts = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch = `${product.name} ${product.category}`.toLocaleLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    }).slice(0, limit);
  }, [category, limit, search]);

  return (
    <section className="collection section-shell" id="collection" aria-labelledby={titleId}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">A good place to begin</p>
          <h2 id={titleId}>The cloth edit<span className="heading-period">.</span></h2>
        </div>
        <p className="section-heading-note">A changing selection of texture, pattern, and possibility.</p>
      </div>
      <p className="catalogue-note"><span aria-hidden="true">✳</span> Sample catalogue and prices — please confirm final details with us in WhatsApp.</p>
      <div className="shop-tools">
        <label className="search-field">
          <span className="sr-only">Search fabrics</span>
          <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          <input type="search" placeholder="Find a fabric…" autoComplete="off" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <div className="filter-wrap">
          <span className="filter-label" id="filter-label">Browse by</span>
          <div className="category-filters" role="group" aria-labelledby="filter-label">
            {categories.map((item) => (
              <button className="filter-button" type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        </div>
      </div>
      <p className="results-count" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? "fabric" : "fabrics"}</p>
      <div className="product-grid">
        {visibleProducts.length > 0 ? visibleProducts.map((product, index) => (
          <article className="product-card" key={product.id}>
            <div className="product-image-wrap">
              <img src={product.image} alt={product.alt} loading="lazy" />
              <span className="product-index">TEXTILE / {String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="product-info">
              <div className="product-topline"><h3 className="product-name">{product.name}</h3><span className="product-price">{formatPrice(product.price)}</span></div>
              <p className="product-category">{product.category} · Sample price</p>
              <button className="add-to-bag" type="button" onClick={() => add(product.id)} aria-label={`Add ${product.name} to bag`}>
                <span>Add to bag</span><span aria-hidden="true">＋</span>
              </button>
            </div>
          </article>
        )) : (
          <div className="empty-results"><strong>No fabrics found just yet.</strong>Try another search or choose a different category.</div>
        )}
      </div>
    </section>
  );
}
