import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { crops } from "../data/crops";
import { varieties } from "../data/Variety";

import VarietyCard from "../components/VarietyCard";

import "./CropDetails.css";

function CropDetails() {
  const { cropId } = useParams();

  const crop = crops.find((item) => item.id === cropId);

  if (!crop) {
    return <Navigate to="/crops" replace />;
  }

  const cropVarieties = varieties.filter(
    (variety) => variety.cropId === cropId
  );

  return (
    <div className="crop-details-page">

      <div className="crop-details-container">

        <Link to="/crops" className="back-link">
          <ArrowLeft size={18} />
          Back to Crops
        </Link>

        <section className="crop-details-header">

          <h1>{crop.name} Varieties</h1>

          <p>{crop.description}</p>

          <span>
            {cropVarieties.length} varieties available
          </span>

        </section>

        {cropVarieties.length > 0 ? (

          <div className="varieties-grid">
            {cropVarieties.map((variety) => (
              <VarietyCard
                key={variety.id}
                variety={variety}
              />
            ))}
          </div>

        ) : (

          <div className="no-varieties">
            <h3>No varieties available yet</h3>
            <p>We are working on adding information for this crop.</p>
          </div>

        )}

      </div>

    </div>
  );
}

export default CropDetails;