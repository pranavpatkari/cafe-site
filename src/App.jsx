import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu/Menu";
import Books from "./components/Books";
import Cart from "./components/Cart";
import About from "./components/About";
import Hours from "./components/Hours";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <Books />
      <Cart />
      <About />
      <Hours />
    </>
  );
}
