import { Link } from "react-router-dom";
import products from "../data/products.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Dynamic Routing Demo</p>
            <h1>
              Every product gets its own <span>address on the web.</span>
            </h1>
            <p className="hero-sub">
              SignalBoard is a small product catalog built to show how a single React
              route can serve unlimited pages — one per product — using URL parameters
              and the <code>useParams()</code> hook.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                Browse Products
              </Link>
              <Link to="/about" className="btn btn-ghost">
                How it works
              </Link>
            </div>

            <div className="stats-row">
              <div>
                <div className="stat-num">{products.length}</div>
                <div className="stat-label">Live products</div>
              </div>
              <div>
                <div className="stat-num">1</div>
                <div className="stat-label">Dynamic route</div>
              </div>
              <div>
                <div className="stat-num">0</div>
                <div className="stat-label">Hardcoded pages</div>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <p className="eyebrow" style={{ marginBottom: 14 }}>
              route.config
            </p>
            <div className="hero-panel-row">
              <span>path</span>
              <span>/products/:productId</span>
            </div>
            <div className="hero-panel-row">
              <span>hook</span>
              <span>useParams()</span>
            </div>
            <div className="hero-panel-row">
              <span>example</span>
              <span>/products/iphone</span>
            </div>
            <div className="hero-panel-row">
              <span>example</span>
              <span>/products/samsung</span>
            </div>
            <div className="hero-panel-row">
              <span>fallback</span>
              <span>* → 404</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why it matters</p>
            <h2>One route. Every product.</h2>
            <p>
              Instead of manually writing a page for Realme, then Samsung, then iPhone,
              and so on, we write <strong>one</strong> Product Details component. The
              part of the URL after <code>/products/</code> becomes a parameter that
              tells that single component which product to render.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
