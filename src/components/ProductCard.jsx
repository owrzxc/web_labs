import Button from './Button';

export default function ProductCard({ name, clients, loans, image }) {
  return (
    <article className="card">
      <img src={image} alt={name} />
      <div className="card__body">
        <h3>{name}</h3>
        <p>Loans issued: {loans.toLocaleString('uk-UA')}</p>
        <div className="card__footer">
          <span className="price">{clients.toLocaleString('uk-UA')} clients</span>
          <Button>View more</Button>
        </div>
      </div>
    </article>
  );
}