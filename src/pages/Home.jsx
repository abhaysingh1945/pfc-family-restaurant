import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Menu from "./Menu";
import Offers from "../components/Offers";
import ChefSpecial from "../components/ChefSpecial";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import Gallery from "../components/Gallery";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Offers />
      <ChefSpecial />
      <Reviews />
      <Contact />
      <Gallery />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default Home;
