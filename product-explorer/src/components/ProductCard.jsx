import { Link } from "react-router-dom";

const AVAILABILITY_CLASS = {
  "In Stock": "avail-in",
  "Limited Stock": "avail-limited",
  "Out of Stock": "avail-out",
};

export default function ProductCard({ product }) {
  const { slug, tag, name, brand, price, availability, accent } = product;

  return (
    <article className="product-card" style={{ "--card-accent": accent }}>
      <div className="card-top">
        <span className="card-tag">#{tag}</span>
        <span className={`card-avail ${AVAILABILITY_CLASS[availability]}`}>{availability}</span>
      </div>

      <div>
        <p className="card-brand">{brand}</p>
        <h3 className="card-name">{name}</h3>
      </div>

      <p className="card-price">
        ₹{price.toLocaleString("en-IN")}
        <span>MRP</span>
      </p>
      <Link to={`/products/${slug}`} className="btn btn-primary btn-block">
        View Details
      </Link>
    </article>
  );
}
