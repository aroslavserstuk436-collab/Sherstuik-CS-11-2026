import "./Header.css";
import Logo from "../Logo";

export default function Header({ count }) {
  return (
    <header>
      <div className="wrap bar">
        <Logo />
        <nav>
          <a href="#home">Home</a>
          <a href="#featured">About</a>
          <a href="#contact">Contact</a>
          <a href="#quiet-season">Page 1</a>
          <a href="#hold-still">Page 2</a>
          <a href="#store">Store</a>
        </nav>
        <span
          className="cart"
          aria-live="polite"
          aria-label={count + " items in cart"}
        >
          <span aria-hidden="true">🛒</span>
          <sup>{count}</sup>
        </span>
      </div>
    </header>
  );
}
