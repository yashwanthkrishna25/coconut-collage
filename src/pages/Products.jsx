// import { products } from "../data/products";
// import CategorySection from "../components/CategorySection";
// import "../styles/Products.css";

// function Products() {
//   return (
//     <>
//       <CategorySection title="🥥 Coconut Water" products={products} category="water" />
//       <CategorySection title="🍬 Coconut Sweets" products={products} category="sweets" />
//       <CategorySection title="🧴 Coconut Oil" products={products} category="oil" />
//       <CategorySection title="🥛 Coconut Milk" products={products} category="milk" />
//       <CategorySection title="🌴 Raw Coconut Materials" products={products} category="raw" />
//     </>
//   );
// }

// export default Products;

import { products } from "../data/products";
import Category from "../components/Category";

export default function Products() {
  return (
    <>
      <Category title="🥥 Coconut Water" list={products.filter(p => p.category==="water")} />
      <Category title="🍬 Coconut Sweets" list={products.filter(p => p.category==="sweets")} />
      <Category title="🧴 Coconut Oil" list={products.filter(p => p.category==="oil")} />
      <Category title="🥛 Coconut Milk" list={products.filter(p => p.category==="milk")} />
      <Category title="🌴 Raw Coconut" list={products.filter(p => p.category==="raw")} />
    </>
  );
}

