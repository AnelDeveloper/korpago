import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProductPreview } from "@/components/sections/ProductPreview";
import { Benefits } from "@/components/sections/Benefits";
import { ForRetailers } from "@/components/sections/ForRetailers";
import { Pilot } from "@/components/sections/Pilot";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <Problem />
        <HowItWorks />
        <ProductPreview />
        <Benefits />
        <ForRetailers />
        <Pilot />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
