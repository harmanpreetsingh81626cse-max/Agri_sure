import type { Fertilizer } from "../types/fertilizers";

export const fertilizers: Fertilizer[] = [
  {
    id: "urea",
    name: "Urea",
    type: "Nitrogen Fertilizer",
    description:
      "A concentrated nitrogen fertilizer used to support vegetative growth in crops.",
    nutrients: ["Nitrogen"],
    suitableCrops: ["Wheat", "Rice", "Maize"],
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b",
  },

  {
    id: "dap",
    name: "DAP",
    type: "Phosphatic Fertilizer",
    description:
      "Diammonium phosphate supplies nitrogen and phosphorus to support early crop development.",
    nutrients: ["Nitrogen", "Phosphorus"],
    suitableCrops: ["Wheat", "Rice", "Mustard"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
  },

  {
    id: "mop",
    name: "MOP",
    type: "Potassic Fertilizer",
    description:
      "Muriate of Potash is a potassium fertilizer used to supply potassium to crops.",
    nutrients: ["Potassium"],
    suitableCrops: ["Wheat", "Rice", "Maize"],
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399",
  },
];