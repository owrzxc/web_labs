import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import BrandCarousel from './components/BrandCarousel';
import ProductsSection from './components/ProductsSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="container">
          <CategoryGrid />
          <BrandCarousel />
          <ProductsSection />
        </div>
      </main>
      <Footer />
    </>
  );
}