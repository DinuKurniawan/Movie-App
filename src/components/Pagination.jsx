import "./Pagination.css";

function Pagination({ currentPage, totalPages, onPageChange }) {
  const maxPages = Math.min(totalPages, 500);

  const getPages = () => {
    const pages = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(maxPages, currentPage + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  if (maxPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ←
      </button>

      {currentPage > 3 && (
        <>
          <button onClick={() => onPageChange(1)}>1</button>
          {currentPage > 4 && <span className="pagination-dots">...</span>}
        </>
      )}

      {getPages().map((p) => (
        <button
          key={p}
          className={p === currentPage ? "active" : ""}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      {currentPage < maxPages - 2 && (
        <>
          {currentPage < maxPages - 3 && <span className="pagination-dots">...</span>}
          <button onClick={() => onPageChange(maxPages)}>{maxPages}</button>
        </>
      )}

      <button
        disabled={currentPage >= maxPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        →
      </button>
    </div>
  );
}

export default Pagination;
