import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Products() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Catalog</p>
          <h2>Products</h2>
          <p>
            Click <strong>View Details</strong> on any card — the URL changes to
            <code> /products/&lt;name&gt;</code> without a page reload, and the details
            page reads that name straight out of the address bar.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
