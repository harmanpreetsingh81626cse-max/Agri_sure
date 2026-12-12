import { useState } from "react";
import { Search } from "lucide-react";

import { crops } from "../data/crops";
import CropCard from "../components/CropCard";

import "./Crop.css";

const Crops = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [season, setSeason] = useState("All");

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch = crop.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || crop.category === category;

    const matchesSeason =
      season === "All" || crop.season === season;

    return matchesSearch && matchesCategory && matchesSeason;
  });

  return (
    <div className="crops-page">

      <section className="crops-hero">
        <h1>Explore Crops</h1>

        <p>
          Discover agricultural crops, their varieties,
          growing conditions and cultivation information.
        </p>
      </section>

      <section className="crops-container">

        <div className="crops-toolbar">

          <div className="crop-search">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search crops..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Cereals">Cereals</option>
            <option value="Pulses">Pulses</option>
            <option value="Oilseeds">Oilseeds</option>
            <option value="Cash Crops">Cash Crops</option>
          </select>

          <select
            value={season}
            onChange={(e) => setSeason(e.target.value)}
          >
            <option value="All">All Seasons</option>
            <option value="Kharif">Kharif</option>
            <option value="Rabi">Rabi</option>
            <option value="Zaid">Zaid</option>
          </select>

        </div>

        <div className="crops-results">
          <p>{filteredCrops.length} crops found</p>
        </div>

        <div className="crops-grid">

          {filteredCrops.length > 0 ? (
            filteredCrops.map((crop) => (
              <CropCard key={crop.id} crop={crop} />
            ))
          ) : (
            <p>No crops found.</p>
          )}

        </div>

      </section>
    </div>
  );
};

export default Crops;