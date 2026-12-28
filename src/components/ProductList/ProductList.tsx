import products from '../../data/products.json';
import { ProductCard } from '../ProductCard/ProductCard';

export function ProductList() {
  return products.map((cardItem) => {
    return (
      <ProductCard
        key={cardItem.id}
        id={cardItem.id}
        title={cardItem.title}
        image={cardItem.image}
        price={cardItem.price}
        description={cardItem.description}
        category={cardItem.category}
      />
    );
  });
}
