import ProductCard from './ProductCard';

const items = [
  { id: 1, name: 'PrivatBank', clients: 20000000, loans: 1500000, image: 'https://picsum.photos/id/1067/300/220' },
  { id: 2, name: 'Monobank', clients: 9000000, loans: 800000, image: 'https://picsum.photos/id/1068/300/220' },
  { id: 3, name: 'Oschadbank', clients: 8000000, loans: 400000, image: 'https://picsum.photos/id/1069/300/220' },
];

export default function ProductsSection() {
  return (
    <section className="products">
      <h2>You may like</h2>
      <div className="products__grid">
        {items.map(i => <ProductCard key={i.id} {...i} />)}
      </div>
    </section>
  );
}