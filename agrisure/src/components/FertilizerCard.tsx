import { Link } from "react-router-dom";
import { ArrowRight, Leaf } from "lucide-react";
import type { Fertilizer } from "../types/fertilizers";

interface FertilizerCardProps {
  fertilizer: Fertilizer;
}

const FertilizerCard = ({ fertilizer }: FertilizerCardProps) => {
  return (
    <div className="fertilizer-card">

      <div className="fertilizer-card-image">
        <img src={fertilizer.image} alt={fertilizer.name} />

        <span className="fertilizer-type">
          {fertilizer.type}
        </span>
      </div>

      <div className="fertilizer-card-content">

        <h3>{fertilizer.name}</h3>

        <p>{fertilizer.description}</p>

        <div className="fertilizer-nutrients">
          <Leaf size={16} />

          {fertilizer.nutrients.map((nutrient) => (
            <span key={nutrient}>{nutrient}</span>
          ))}
        </div>

        <Link
          to={`/fertilizers/${fertilizer.id}`}
          className="fertilizer-card-link"
        >
          Explore Fertilizer
          <ArrowRight size={17} />
        </Link>

      </div>
    </div>
  );
};

export default FertilizerCard;