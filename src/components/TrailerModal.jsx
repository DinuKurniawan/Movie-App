import { useEffect } from "react";
import "./TrailerModal.css";

function TrailerModal({ videoKey, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="trailer-overlay" onClick={onClose}>
      <div className="trailer-content" onClick={(e) => e.stopPropagation()}>
        <button className="trailer-close" onClick={onClose}>✕</button>
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="Trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default TrailerModal;
