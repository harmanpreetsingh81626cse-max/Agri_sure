import { Link } from "react-router-dom";
import { ArrowRight, Sprout } from "lucide-react";
import type { Crop } from "../types/crop";
import "./CropCard.css"
interface CropCardProps {
  crop: Crop;
}

const CropCard = ({ crop }: CropCardProps) => {
  return (
    <div className="crop-card">

      <div className="crop-card-image">
        <img src={crop.image} alt={crop.name} />

        <span className="crop-season">
          {crop.season}
        </span>
      </div>

      <div className="crop-card-content">

        <span className="crop-category">
          {crop.category}
        </span>

        <h3>{crop.name}</h3>

        <p className="crop-scientific-name">
          {crop.scientificName}
        </p>

        <p className="crop-description">
          {crop.description}
        </p>

        <div className="crop-card-footer">

          <span className="crop-varieties">
            <Sprout size={16} />
            {crop.varieties} Varieties
          </span>

          <Link
            to={`/crops/${crop.id}`}
            className="crop-card-link"
          >
            Explore
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>
    </div>
  );
};

export default CropCard;