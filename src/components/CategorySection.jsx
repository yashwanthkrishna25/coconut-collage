import ProductCard from "./ProductCard";

function CategorySection({ title, products, category }) {
  return (
    <section className="category">
      <h2>{title}</h2>

      <div className="product-list">
        {products
          .filter((p) => p.category === category)
          .map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
    </section>
  );
}

export default CategorySection;
