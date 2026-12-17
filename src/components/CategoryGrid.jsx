export default function CategoryGrid() {
  return (
    <section className="categories">
      <div className="cat cat--big">
        <span className="tag">Popular</span>
        <h2>Top Banks</h2>
        <p>Ukraine 2026</p>
      </div>
      <div className="cat cat--light">
        <p>6 banks</p>
        <h3>Most popular</h3>
      </div>
      <div className="cat cat--purple">
        <span className="tag">New</span>
        <h3>Digital banks</h3>
      </div>
      <div className="cat cat--pink">
        <span className="tag">New</span>
        <h3>Best for loans</h3>
      </div>
    </section>
  );
}