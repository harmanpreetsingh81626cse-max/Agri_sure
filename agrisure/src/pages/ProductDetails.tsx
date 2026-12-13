import { useParams, Link, Navigate } from "react-router-dom";

import {
  ArrowLeft,
  ShieldCheck,
  Leaf,
  FlaskConical,
  Sprout,
  Clock,
  AlertTriangle
} from "lucide-react";

import { products } from "../data/Product";

import "./ProductDetails.css";

function ProductDetails() {
  const { productId } = useParams();

  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    return <Navigate to="/agri-products" replace />;
  }

  return (
    <div className="product-details-page">

      <div className="product-details-container">

        {/* Back Navigation */}

        <Link to="/agri-products" className="product-back-link">
          <ArrowLeft size={18} />
          Back to Agri Products
        </Link>

        {/* Hero Section */}

        <section className="product-details-hero">

          <div className="product-details-image">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          <div className="product-details-info">

            <span className="product-category-badge">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            {product.brandName && (
              <p className="product-brand-name">
                Brand: {product.brandName}
              </p>
            )}

            <p className="product-details-description">
              {product.description}
            </p>

            <div className="product-quick-info">

              <div>
                <FlaskConical size={20} />
                <span>{product.activeIngredient}</span>
              </div>

              {product.concentration && (
                <div>
                  <Leaf size={20} />
                  <span>{product.concentration}</span>
                </div>
              )}

              {product.formulation && (
                <div>
                  <Sprout size={20} />
                  <span>{product.formulation}</span>
                </div>
              )}

            </div>

          </div>

        </section>

        {/* Product Targets */}

        <section className="product-detail-section">

          <div className="product-section-heading">
            <ShieldCheck />
            <h2>Target Pests / Organisms</h2>
          </div>

          <div className="product-tags">

            {product.target.map((target, index) => (
              <span key={index}>{target}</span>
            ))}

          </div>

        </section>

        {/* Suitable Crops */}

        <section className="product-detail-section">

          <div className="product-section-heading">
            <Sprout />
            <h2>Suitable Crops</h2>
          </div>

          <div className="product-tags">

            {product.suitableCrops.map((crop, index) => (
              <span key={index}>{crop}</span>
            ))}

          </div>

        </section>

        {/* Application Information */}

        <section className="product-detail-section">

          <div className="product-section-heading">
            <Clock />
            <h2>Application Information</h2>
          </div>

          <div className="product-application-info">

            <div>
              <h3>Application Method</h3>
              <p>{product.applicationMethod}</p>
            </div>

            {product.applicationTiming && (
              <div>
                <h3>Application Timing</h3>
                <p>{product.applicationTiming}</p>
              </div>
            )}

          </div>

        </section>

        {/* Safety Precautions */}

        <section className="product-safety-section">

          <div className="product-section-heading">
            <AlertTriangle />
            <h2>Safety Precautions</h2>
          </div>

          <ul>
            {product.safetyPrecautions.map((precaution, index) => (
              <li key={index}>{precaution}</li>
            ))}
          </ul>

        </section>

      </div>

    </div>
  );
}

export default ProductDetails;