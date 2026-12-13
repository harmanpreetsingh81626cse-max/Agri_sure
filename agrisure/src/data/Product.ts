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
    image: "https://dujjhct8zer0r.cloudfront.net/media/prod_image/1506c2fd0f618fe09e11a0ba27aeeb09-03-20-25-15-42-31.webp"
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
    image: "https://static.scientificamerican.com/sciam/cache/file/F6C02647-4B66-41FD-978DF41814785D05_source.jpg"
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoa2wdYK5A6TLbpSmYNY9er-158kE94wPYOIdlUDDfmw&s=10"
  }
];