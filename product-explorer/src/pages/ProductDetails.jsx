import { useParams, Link, Navigate } from "react-router-dom";
import { getProductBySlug } from "../data/products.js";

const AVAILABILITY_CLASS = {
  "In Stock": "avail-in",
  "Limited Stock": "avail-limited",
  "Out of Stock": "avail-out",
};

export default function ProductDetails() {

  const { productId } = useParams();

  const product = getProductBySlug(productId);

  if (!product) {
    return <Navigate to="/404" replace />;
  }

  const {
    name,
    brand,
    price,
    availability,
    category,
    description,
    highlights,
    tag,
    accent,
  } = product;

  return (
    <section className="section">
      <div className="container">
        <Link to="/products" className="back-link">
          ← Back to all products
        </Link>

        <div className="details-wrap">
          <div className="details-visual" style={{ "--card-accent": accent }}>
            {brand}
          </div>

          <div>
            <p className="eyebrow">
              Product ID from URL: <code>{productId}</code>
            </p>
            <h1 style={{ fontSize: 34, marginTop: 12 }}>{name}</h1>
            <p style={{ color: "var(--text-dim)", marginTop: 8 }}>{description}</p>

            <div className="spec-sheet">
              <div className="spec-row">
                <span className="spec-key">Tag</span>
                <span className="spec-val">#{tag}</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Brand</span>
                <span className="spec-val">{brand}</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Price</span>
                <span className="spec-val">₹{price.toLocaleString("en-IN")}</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Availability</span>
                <span className={`card-avail ${AVAILABILITY_CLASS[availability]}`}>
                  {availability}
                </span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Category</span>
                <span className="spec-val">{category}</span>
              </div>
            </div>

            <h3 style={{ fontSize: 16, marginBottom: 14 }}>Highlights</h3>
            <ul className="highlight-list">
              {highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
