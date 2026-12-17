const banks = ['PrivatBank', 'Monobank', 'Oschadbank', 'Raiffeisen Bank'];

export default function BrandCarousel() {
  return (
    <section className="brands">
      <span className="arrow">‹</span>
      {banks.map(b => (
        <div className="brand" key={b}>
          <div className="brand__img" />
          <p>{b}</p>
        </div>
      ))}
      <span className="arrow">›</span>
    </section>
  );
}