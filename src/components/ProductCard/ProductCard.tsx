import type { Product } from '../../types/product';

export function ProductCard({ id, title, image, price, description, category }: Product) {
  return (
    <section className="product-card" id={id.toString()} data-category={category}>
      <img className="product-card__image" src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <span>{price}</span>
    </section>
  );
}
