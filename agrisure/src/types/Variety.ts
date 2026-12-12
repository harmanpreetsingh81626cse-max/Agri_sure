export interface Variety {
  id: string;
  cropId: string;

  name: string;
  scientificName: string;
  description: string;

  image: string;

  duration: string;
  season: string;

  suitableSoil: string[];
  waterRequirement: string;
  averageYield: string;

  diseaseResistance: string[];
  specialFeatures: string[];
}