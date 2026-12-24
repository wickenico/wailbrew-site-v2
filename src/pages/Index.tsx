import { Comparison } from "@/components/Comparison";
import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Homebrew } from "@/components/Homebrew";
import { Screenshots } from "@/components/Screenshots";
import { ScrollToTop } from "@/components/ScrollToTop";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <section className="py-20 px-4 bg-card/40" aria-labelledby="upcoming-highlights">
          <div className="container mx-auto max-w-4xl">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Coming in 1.0</p>
            <h2 id="upcoming-highlights" className="text-3xl md:text-4xl font-bold mb-6">
              A clearer view of your Homebrew setup
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              WailBrew 1.0 is in preparation. Its planned highlights include a dashboard, improved package browsing,
              Brewfile snapshots and security checks, alongside accessibility improvements.
            </p>
            <a className="text-primary underline underline-offset-2" href="/guides/brewfile-backup">
              Prepare your Brewfile and settings for the upgrade →
            </a>
          </div>
        </section>
        <Screenshots />
        <Comparison />
        <Homebrew />
        <Download />
        <Faq />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
