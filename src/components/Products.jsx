import { products } from "../data/products";

export default function Products({ onEnquire }) {
  return (
    <section id="products" className="products-section">
      <div className="container">
        <h2 className="section-title">Our Products & Solutions</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">{product.badge}</div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <button
                className="btn btn-primary"
                onClick={() => onEnquire(product.title)}
              >
                Enquire Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
