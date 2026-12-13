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
    image: "https://media.bighaat.com/kvplus/articles/5dba6981-2b78-4d6c-ae35-34c4cb3cbd1b.png?w=3840&q=80&format=webp&compress=true",
  },

  {
    id: "dap",
    name: "DAP",
    type: "Phosphatic Fertilizer",
    description:
      "Diammonium phosphate supplies nitrogen and phosphorus to support early crop development.",
    nutrients: ["Nitrogen", "Phosphorus"],
    suitableCrops: ["Wheat", "Rice", "Mustard"],
    image: "https://muktigreen.in/storage/app/public/product/2023-01-31-63d900bea7605.png",
  },

  {
    id: "mop",
    name: "MOP",
    type: "Potassic Fertilizer",
    description:
      "Muriate of Potash is a potassium fertilizer used to supply potassium to crops.",
    nutrients: ["Potassium"],
    suitableCrops: ["Wheat", "Rice", "Maize"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpjA3-QivJ3ohxi3whhgDqg0mA_CfNefdPPAyHlc3MRw5OSRoVqEPPwB0&s=10",
  },
];