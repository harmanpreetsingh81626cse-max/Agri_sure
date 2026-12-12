import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Leaf } from "lucide-react";

import type { Product } from "../types/Product";
import "./Product.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-card-image">
        <img
          src={product.image}
          alt={product.name}
        />

        <span className="product-category">
          {product.category}
        </span>
      </div>

      {/* Product Information */}
      <div className="product-card-content">

        <h3>{product.name}</h3>

        {product.brandName && (
          <span className="product-brand">
            {product.brandName}
          </span>
        )}

        <p className="product-ingredient">
          <strong>Active Ingredient:</strong>
          {" "}{product.activeIngredient}
        </p>

        <p className="product-description">
          {product.description}
        </p>

        {/* Target Information */}
        <div className="product-targets">
          <ShieldCheck size={17} />

          <div>
            <strong>Targets</strong>

            <p>{product.target.join(", ")}</p>
          </div>
        </div>

        {/* Suitable Crops */}
        <div className="product-crops">
          <Leaf size={17} />

          <div>
            <strong>Suitable Crops</strong>

            <p>{product.suitableCrops.join(", ")}</p>
          </div>
        </div>

        {/* Details Link */}
        <Link
          to={`/products/${product.id}`}
          className="product-card-link"
        >
          View Details
          <ArrowRight size={17} />
        </Link>

      </div>
    </div>
  );
};

export default ProductCard;