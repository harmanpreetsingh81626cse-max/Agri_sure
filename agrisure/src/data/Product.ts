import type { Product } from "../types/Product";

export const products: Product[] = [
  {
    id: "example-insecticide",
    name: "Example Insecticide",
    category: "Insecticide",
    activeIngredient: "Example ingredient",
    concentration: "To be verified",
    formulation: "To be verified",
    description:
      "Demonstration entry for an insect-control product.",
    target: ["Aphids", "Whiteflies"],
    suitableCrops: ["Cotton", "Vegetables"],
    applicationMethod: "Refer to the verified product label.",
    safetyPrecautions: [
      "Wear appropriate protective equipment.",
      "Follow the registered product label.",
      "Avoid contamination of water sources."
    ],
    image: "/images/insecticide.jpg"
  },

  {
    id: "example-herbicide",
    name: "Example Herbicide",
    category: "Herbicide",
    activeIngredient: "Example ingredient",
    description:
      "Demonstration entry for a weed-control product.",
    target: ["Grass weeds", "Broadleaf weeds"],
    suitableCrops: ["Wheat", "Rice"],
    applicationMethod: "Refer to the verified product label.",
    safetyPrecautions: [
      "Wear appropriate protective equipment.",
      "Follow the registered product label."
    ],
    image: "/images/herbicide.jpg"
  },

  {
    id: "example-fungicide",
    name: "Example Fungicide",
    category: "Fungicide",
    activeIngredient: "Example ingredient",
    description:
      "Demonstration entry for a fungal disease-control product.",
    target: ["Fungal diseases"],
    suitableCrops: ["Wheat", "Vegetables"],
    applicationMethod: "Refer to the verified product label.",
    safetyPrecautions: [
      "Wear appropriate protective equipment.",
      "Follow the registered product label."
    ],
    image: "/images/fungicide.jpg"
  }
];