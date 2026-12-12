import { useState } from "react";
import { Search } from "lucide-react";

import { fertilizers } from "../data/fertilizers";
import FertilizerCard from "../components/FertilizerCard";

import "./Fertilizers.css";

const Fertilizers = () => {
  const [search, setSearch] = useState("");

  const filteredFertilizers = fertilizers.filter((fertilizer) =>
    fertilizer.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fertilizers-page">

      <section className="fertilizers-hero">
        <h1>Fertilizer Guide</h1>

        <p>
          Explore different fertilizers, understand their nutrients,
          and learn how they support healthy crop growth.
        </p>
      </section>

      <section className="fertilizers-container">

        <div className="fertilizers-toolbar">

          <div className="fertilizer-search">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search fertilizers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span>
            {filteredFertilizers.length} fertilizers found
          </span>

        </div>

        <div className="fertilizers-grid">

          {filteredFertilizers.length > 0 ? (
            filteredFertilizers.map((fertilizer) => (
              <FertilizerCard
                key={fertilizer.id}
                fertilizer={fertilizer}
              />
            ))
          ) : (
            <p>No fertilizers found.</p>
          )}

        </div>

      </section>
    </div>
  );
};

export default Fertilizers;