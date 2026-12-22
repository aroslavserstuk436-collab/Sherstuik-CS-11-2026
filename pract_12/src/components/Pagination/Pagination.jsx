import "./Pagination.css";
export default function Pagination({ page, totalPages, onChange }) {
  const last = Math.min(totalPages, 500);
  if (last <= 1) return null;
  return (
    <nav className="pages" aria-label="Pages">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span>
        Page {page} of {last}
      </span>
      <button disabled={page >= last} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  );
}
