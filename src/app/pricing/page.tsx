import Features from '../../components/Features';
import Cta from '../../components/Cta';

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      <section id="features" className="scroll-mt-16">
        <Features />
      </section>
      <section id="cta" className="scroll-mt-16">
        <Cta />
      </section>
    </main>
  );
}