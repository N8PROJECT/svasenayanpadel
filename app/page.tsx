import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { LocationSection } from "@/components/LocationSection";
import { MembershipSection } from "@/components/MembershipSection";
import { About, Courts, DJSection } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Courts />
        <MembershipSection />
        <DJSection />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}
