import { getImageUrl } from "../services/api";
import "./CastCard.css";

function CastCard({ person }) {
  return (
    <div className="cast-card">
      <div className="cast-img">
        {person.profile_path ? (
          <img src={getImageUrl(person.profile_path, "w185")} alt={person.name} loading="lazy" />
        ) : (
          <div className="cast-placeholder">👤</div>
        )}
      </div>
      <div className="cast-info">
        <p className="cast-name">{person.name}</p>
        <p className="cast-character">{person.character}</p>
      </div>
    </div>
  );
}

export default CastCard;
