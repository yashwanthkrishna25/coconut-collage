import ProductCard from "./ProductCard";

export default function Category({ title, list }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="grid">
        {list.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
