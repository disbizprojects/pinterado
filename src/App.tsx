import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import ProductCategories from './components/ProductCategories';
import WhyPrinterado from './components/WhyPrinterado';
import B2BTeaser from './components/B2BTeaser';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <ProductCategories />
        <WhyPrinterado />
        <B2BTeaser />
      </main>
      <Footer />
    </div>
  );
}
