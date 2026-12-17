import Button from './Button';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>Find the Best Bank for You</h1>
        <p>Compare the biggest banks of Ukraine by clients and issued loans.</p>
        <Button>Show More</Button>
      </div>
      <img src="https://picsum.photos/id/1060/400/300" alt="banking" />
    </section>
  );
}