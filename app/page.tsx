import FAQ from "../components/FAQ";
import Features from "../components/Features";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Pricing from "../components/Pricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <FAQ />
    </main>
  );
}