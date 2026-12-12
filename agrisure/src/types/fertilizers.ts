export interface Fertilizer {
  id: string;
  name: string;
  type: string;
  description: string;
  nutrients: string[];
  suitableCrops: string[];
  image: string;
}