export interface Variety {
  id: string;
  cropId: string;

  name: string;
  scientificName: string;
  description: string;

  expectedYield: string;
  averageYield: string;

  image: string;

  duration: string;
  season: string;

  suitableSoil: string[];
  waterRequirement: string;

  diseaseResistance: string[];
  specialFeatures: string[];

  source: string;
}