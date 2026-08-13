export default function About() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">About</p>
          <h2>What SignalBoard demonstrates</h2>
          <p>
            This app is a compact teaching example of client-side routing with React
            Router DOM — normal routes, a dynamic route, and a catch-all 404 route,
            all in one small codebase.
          </p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <h3>Normal Routing</h3>
            <p>
              Home, Products, About, and Contact each have a fixed, hand-written
              <code> &lt;Route path="..."&gt;</code>. The URL never changes shape.
            </p>
          </div>
          <div className="info-card">
            <h3>Dynamic Routing</h3>
            <p>
              A single route, <code>/products/:productId</code>, matches
              <em> any</em> product slug. The colon marks a route parameter that
              React Router captures for us.
            </p>
          </div>
          <div className="info-card">
            <h3>useParams()</h3>
            <p>
              Inside the Product Details component, <code>useParams()</code> returns
              an object like <code>{"{ productId: 'iphone' }"}</code>, which we use to
              look up the matching product.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
