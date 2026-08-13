# SignalBoard — React Router Dynamic Routing Assignment

A small multi-page product catalog built to demonstrate **normal routing**,
**dynamic routing with URL parameters**, and the **`useParams()`** hook.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview
```

## Pages

| Page             | Route                    | Type              |
|------------------|---------------------------|-------------------|
| Home             | `/`                        | Normal route      |
| Products         | `/products`                | Normal route      |
| About            | `/about`                   | Normal route      |
| Contact          | `/contact`                 | Normal route      |
| Product Details  | `/products/:productId`     | **Dynamic route** |
| Page Not Found   | `*` (any unmatched URL)    | Wildcard route    |

## How the dynamic routing works

1. **One route, many pages** — `src/App.jsx` defines a single
   `<Route path="/products/:productId" element={<ProductDetails />} />`.
   The `:productId` segment is a placeholder that matches anything
   typed after `/products/`.

2. **Links are generated from data** — `src/components/ProductCard.jsx`
   builds each "View Details" link as `` `/products/${product.slug}` ``.
   No product has its own hand-written route.

3. **`useParams()` reads the URL** — `src/pages/ProductDetails.jsx` calls
   `const { productId } = useParams();` to pull the value straight out of
   the current address bar (e.g. `iphone`, `samsung`), then looks up the
   matching product in `src/data/products.js` and renders its details.

4. **Adding a 7th product** requires editing exactly one file —
   `src/data/products.js`. No new route, no new component.

## Project structure

```
src/
  App.jsx                 # Route table (BrowserRouter lives in main.jsx)
  main.jsx                # ReactDOM root + BrowserRouter
  index.css               # Design system (CSS variables, components)
  data/
    products.js            # Single source of truth for all product data
  components/
    Navbar.jsx              # NavLink-based nav bar with active states
    ProductCard.jsx          # Card + dynamic "View Details" Link
    Footer.jsx
  pages/
    Home.jsx
    Products.jsx
    About.jsx
    Contact.jsx
    ProductDetails.jsx       # useParams() lives here
    NotFound.jsx             # 404 page
```
