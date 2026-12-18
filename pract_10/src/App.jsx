import { useState } from "react";
import Header from "./components/Header/Header";
import BestSellingBook from "./components/BestSellingBook/BestSellingBook";
import BookCollection from "./components/BookCollection/BookCollection";
import FeaturedBooks from "./components/FeaturedBooks/FeaturedBooks";
import HoldStill from "./components/HoldStill/HoldStill";
import Footer from "./components/Footer/Footer";

export default function App() {
  const [count, setCount] = useState(0);

  function addBook() {
    setCount((count) => count + 1);
  }

  return (
    <>
      <Header count={count} />
      <main>
        <BestSellingBook />
        <BookCollection onAdd={addBook} />
        <FeaturedBooks />
        <HoldStill />
      </main>
      <Footer />
    </>
  );
}
