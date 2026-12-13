import { useParams, Link, Navigate } from "react-router-dom";

import {
  ArrowLeft,
  Sprout,
  Clock,
  Droplets,
  Wheat,
  ShieldCheck,
  Leaf,
  FlaskConical,
} from "lucide-react";

import { varieties } from "../data/Variety";
import { crops } from "../data/crops";

import "./VarietyDetails.css";

function VarietyDetails() {
  const { varietyId } = useParams();

  // Find selected variety
  const variety = varieties.find(
    (item) => item.id === varietyId
  );

  // Redirect if variety doesn't exist
  if (!variety) {
    return <Navigate to="/crops" replace />;
  }

  // Find parent crop
  const crop = crops.find(
    (item) => item.id === variety.cropId
  );

  return (
    <div className="variety-details-page">

      <div className="variety-details-container">

        {/* Back Navigation */}

        <Link
          to={`/crops/${variety.cropId}`}
          className="variety-back-link"
        >
          <ArrowLeft size={18} />
          Back to {crop?.name || "Crop"} Varieties
        </Link>

        {/* Hero Section */}

        <section className="variety-details-hero">

          <div className="variety-details-image">
            <img
              src={variety.image}
              alt={variety.name}
            />
          </div>

          <div className="variety-details-heading">

            <span className="variety-season-badge">
              {variety.season} Season
            </span>

            <h1>{variety.name}</h1>

            <p className="variety-scientific-name">
              {variety.scientificName}
            </p>

            <p className="variety-full-description">
              {variety.description}
            </p>

            <div className="variety-quick-info">

              <div>
                <Clock size={20} />
                <span>{variety.duration}</span>
              </div>

              <div>
                <Wheat size={20} />
                <span>{variety.expectedYield}</span>
              </div>

              <div>
                <Sprout size={20} />
                <span>{crop?.name || "Crop"}</span>
              </div>

            </div>

          </div>

        </section>

        {/* Growing Information */}

        <section className="variety-info-section">

          <h2>Growing Information</h2>

          <div className="variety-info-grid">

            <div className="variety-info-box">
              <Clock />
              <h3>Growing Duration</h3>
              <p>{variety.duration}</p>
            </div>

            <div className="variety-info-box">
              <Droplets />
              <h3>Water Requirement</h3>
              <p>{variety.waterRequirement}</p>
            </div>

            <div className="variety-info-box">
              <Wheat />
              <h3>Expected Yield</h3>
              <p>{variety.expectedYield}</p>
            </div>

            <div className="variety-info-box">
              <Sprout />
              <h3>Average Yield</h3>
              <p>{variety.averageYield}</p>
            </div>

          </div>

        </section>

        {/* Soil Requirements */}

        <section className="variety-detail-section">

          <div className="variety-section-heading">
            <Leaf />
            <h2>Suitable Soil</h2>
          </div>

          <div className="variety-tags">
            {variety.suitableSoil.map((soil, index) => (
              <span key={index}>{soil}</span>
            ))}
          </div>

        </section>

        {/* Disease Resistance */}

        <section className="variety-detail-section">

          <div className="variety-section-heading">
            <ShieldCheck />
            <h2>Disease Resistance</h2>
          </div>

          {variety.diseaseResistance.length > 0 ? (
            <ul className="variety-list">
              {variety.diseaseResistance.map((disease, index) => (
                <li key={index}>{disease}</li>
              ))}
            </ul>
          ) : (
            <p>Information not available.</p>
          )}

        </section>

        {/* Special Features */}

        <section className="variety-detail-section">

          <div className="variety-section-heading">
            <FlaskConical />
            <h2>Special Features</h2>
          </div>

          {variety.specialFeatures.length > 0 ? (
            <ul className="variety-list">
              {variety.specialFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          ) : (
            <p>Information not available.</p>
          )}

        </section>

        {/* Source */}

        <section className="variety-source">
          <h3>Information Source</h3>
          <p>{variety.source}</p>
        </section>

      </div>

    </div>
  );
}

export default VarietyDetails;