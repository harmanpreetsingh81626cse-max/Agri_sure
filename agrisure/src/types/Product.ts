export type ProductCategory =
  | "Insecticide"
  | "Herbicide"
  | "Fungicide"
  | "Bactericide"
  | "Nematicide";

export interface Product {
  id: string;
  name: string;
  brandName?: string;

  category: ProductCategory;

  activeIngredient: string;
  concentration?: string;
  formulation?: string;

  description: string;

  target: string[];
  suitableCrops: string[];

  applicationMethod: string;
  applicationTiming?: string;

  safetyPrecautions: string[];

  image: string;
}