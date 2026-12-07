import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Mission } from "@/components/Mission";
import { Stories } from "@/components/Stories";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Mission />
        <Stories />
      </main>
      <Footer />
    </>
  );
}
