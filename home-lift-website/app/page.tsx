import type { Metadata } from "next";
import StructuredData from "./components/StructuredData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import Safety from "./components/Safety";
import Services from "./components/Services";
import Projects from "./components/Projects";
import FAQ from "./components/FAQ";
import Contact from "./components/contact";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "KVM Home Lift | Home Lift Solutions in Karaikudi",
  description:
    "KVM Home Lift provides modern and reliable residential lift solutions from Karaikudi, Tamil Nadu.",
};

export default function Home() {
  return (
    <main>
      <StructuredData />
      <Navbar />
      <Hero />
      <Products />
      <About />
      <Safety />
      <Services />
      <Projects />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}