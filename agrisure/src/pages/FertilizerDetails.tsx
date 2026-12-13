import { useParams, Link, Navigate } from "react-router-dom";

import {
  ArrowLeft,
  Leaf,
  Sprout,
  FlaskConical,
  Wheat
} from "lucide-react";

import { fertilizers } from "../data/fertilizers";

import "./FertilizerDetails.css";

function FertilizerDetails() {
  const { fertilizerId } = useParams();

  const fertilizer = fertilizers.find(
    (item) => item.id === fertilizerId
  );

  if (!fertilizer) {
    return <Navigate to="/fertilizers" replace />;
  }

  return (
    <div className="fertilizer-details-page">

      <div className="fertilizer-details-container">

        {/* Back Navigation */}

        <Link to="/fertilizers" className="fertilizer-back-link">
          <ArrowLeft size={18} />
          Back to Fertilizers
        </Link>

        {/* Hero Section */}

        <section className="fertilizer-details-hero">

          <div className="fertilizer-details-image">
            <img
              src={fertilizer.image}
              alt={fertilizer.name}
            />
          </div>

          <div className="fertilizer-details-info">

            <span className="fertilizer-type-badge">
              {fertilizer.type}
            </span>

            <h1>{fertilizer.name}</h1>

            <p className="fertilizer-description">
              {fertilizer.description}
            </p>

            <div className="fertilizer-quick-info">

              <div>
                <Leaf size={20} />
                <span>{fertilizer.type}</span>
              </div>

              <div>
                <Sprout size={20} />
                <span>{fertilizer.suitableCrops.length} Suitable Crops</span>
              </div>

            </div>

          </div>

        </section>

        {/* Nutrient Information */}

        <section className="fertilizer-detail-section">

          <div className="fertilizer-section-heading">
            <FlaskConical />
            <h2>Nutrient Composition</h2>
          </div>

          <div className="fertilizer-nutrients">

            {fertilizer.nutrients.map((nutrient, index) => (
              <div className="fertilizer-nutrient-card" key={index}>
                <Leaf size={20} />
                <span>{nutrient}</span>
              </div>
            ))}

          </div>

        </section>

        {/* Suitable Crops */}

        <section className="fertilizer-detail-section">

          <div className="fertilizer-section-heading">
            <Wheat />
            <h2>Suitable Crops</h2>
          </div>

          <div className="fertilizer-crops">

            {fertilizer.suitableCrops.map((crop, index) => (
              <span key={index}>{crop}</span>
            ))}

          </div>

        </section>

      </div>

    </div>
  );
}

export default FertilizerDetails;