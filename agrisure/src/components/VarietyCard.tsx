import { Link } from "react-router-dom";
import { ArrowRight, Clock, Droplets, Sprout } from "lucide-react";

import type { Variety } from "../types/Variety";

import "./VarietyCard.css";

interface VarietyCardProps {
  variety: Variety;
}

function VarietyCard({ variety }: VarietyCardProps) {
  return (
    <div className="variety-card">

      <div className="variety-card-image">
        <img src={variety.image} alt={variety.name} />
      </div>

      <div className="variety-card-content">

        <span className="variety-season">
          {variety.season}
        </span>

        <h3>{variety.name}</h3>

        <p className="variety-description">
          {variety.description}
        </p>

        <div className="variety-info">

          <div>
            <Clock size={17} />
            <span>{variety.duration}</span>
          </div>

          <div>
            <Droplets size={17} />
            <span>{variety.waterRequirement}</span>
          </div>

          <div>
            <Sprout size={17} />
            <span>{variety.expectedYield}</span>
          </div>

        </div>

        <div className="variety-soil">
          <strong>Suitable Soil:</strong>
          <p>{variety.suitableSoil.join(", ")}</p>
        </div>

        <Link
          to={`/varieties/${variety.id}`}
          className="variety-details-link"
        >
          View Full Details <ArrowRight size={17} />
        </Link>

      </div>
    </div>
  );
}

export default VarietyCard;