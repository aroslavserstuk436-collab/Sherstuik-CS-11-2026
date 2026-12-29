export default function BookCard({ book, onAdd }) {
  const { title, image, price, oldPrice } = book;

  return (
    <article className="book">
      <img src={"/images/" + image} alt={title + " book cover"} />
      <h3>{title}</h3>
      <p className="price">
        <del>${oldPrice.toFixed(2)}</del>
        <strong>${price.toFixed(2)}</strong>
      </p>
      <button onClick={onAdd} aria-label={"Add " + title + " to cart"}>
        Add to cart
      </button>
    </article>
  );
}
