import {
  Sprout,
  Leaf,
  Droplets,
  Bug,
  FlaskConical,
  ArrowRight,
  BookOpen,
  Wheat,
  Microscope,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* ================= HERO SECTION ================= */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            <Sprout size={16} />
            Agriculture Knowledge Platform
          </span>

          <h1>
            Growing Knowledge,
            <br />
            <span>Cultivating a Better Future.</span>
          </h1>

          <p>
            Explore crops, varieties, plant diseases, soil requirements
            and agricultural practices. Everything you need to understand
            agriculture, all in one place.
          </p>

          <div className="hero-buttons">

            <Link to="/crops" className="hero-primary-btn">
              Explore Crops
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="hero-secondary-btn">
              Learn More
            </Link>

          </div>

          <div className="hero-features">

            <div>
              <Leaf size={18} />
              <span>Crop Knowledge</span>
            </div>

            <div>
              <BookOpen size={18} />
              <span>Reliable Information</span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= EXPLORE SECTION ================= */}

      <section className="explore-section">

        <div className="section-heading">

          <span className="section-tag">EXPLORE AGRICULTURE</span>

          <h2>Everything About Agriculture</h2>

          <p>
            Discover agricultural knowledge through our
            organized information categories.
          </p>

        </div>


        <div className="explore-grid">

          <Link to="/crops" className="explore-card">

            <div className="explore-icon green">
              <Wheat size={27} />
            </div>

            <h3>Crops & Varieties</h3>

            <p>
              Explore different crops, their varieties,
              growing duration and cultivation requirements.
            </p>

            <span>Explore Crops <ArrowRight size={16} /></span>

          </Link>


          <Link to="/diseases" className="explore-card">

            <div className="explore-icon red">
              <Bug size={27} />
            </div>

            <h3>Plant Diseases</h3>

            <p>
              Understand plant diseases, their symptoms,
              causes, prevention and management.
            </p>

            <span>Explore Diseases <ArrowRight size={16} /></span>

          </Link>


          <Link to="/soil-guide" className="explore-card">

            <div className="explore-icon brown">
              <Sprout size={27} />
            </div>

            <h3>Soil Guide</h3>

            <p>
              Learn about soil types, pH levels,
              characteristics and suitable crops.
            </p>

            <span>Explore Soil <ArrowRight size={16} /></span>

          </Link>


          <Link to="/fertilizers" className="explore-card">

            <div className="explore-icon yellow">
              <FlaskConical size={27} />
            </div>

            <h3>Fertilizers</h3>

            <p>
              Discover nutrients, fertilizer types,
              application methods and their benefits.
            </p>

            <span>Explore Fertilizers <ArrowRight size={16} /></span>

          </Link>


          <Link to="/pesticides" className="explore-card">

            <div className="explore-icon blue">
              <Microscope size={27} />
            </div>

            <h3>Pesticides</h3>

            <p>
              Understand pest management, pesticide
              categories and safety information.
            </p>

            <span>Explore Pesticides <ArrowRight size={16} /></span>

          </Link>


          <Link to="/crop-calendar" className="explore-card">

            <div className="explore-icon light-green">
              <Droplets size={27} />
            </div>

            <h3>Crop Calendar</h3>

            <p>
              Explore seasonal crops, sowing periods
              and harvesting information.
            </p>

            <span>Explore Calendar <ArrowRight size={16} /></span>

          </Link>

        </div>

      </section>


      {/* ================= POPULAR CROPS ================= */}

      <section className="popular-section">

        <div className="section-heading">

          <span className="section-tag">DISCOVER CROPS</span>

          <h2>Explore Popular Crops</h2>

          <p>
            Get detailed information about some of the
            most widely cultivated crops.
          </p>

        </div>


        <div className="popular-grid">

          <div className="popular-card">
            <img
              src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600"
              alt="Wheat field"
            />

            <div className="popular-card-content">
              <span>Cereal Crop</span>
              <h3>Wheat</h3>
              <p>Learn about wheat varieties and cultivation.</p>
              <Link to="/crops/wheat">
                View Details <ArrowRight size={16} />
              </Link>
            </div>
          </div>


          <div className="popular-card">
            <img
              src="https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600"
              alt="Rice crop"
            />

            <div className="popular-card-content">
              <span>Cereal Crop</span>
              <h3>Rice</h3>
              <p>Explore rice varieties and growing requirements.</p>
              <Link to="/crops/rice">
                View Details <ArrowRight size={16} />
              </Link>
            </div>
          </div>


          <div className="popular-card">
            <img
              src="https://images.unsplash.com/photo-1601593768794-6b7b1c7e1c72?w=600"
              alt="Maize crop"
            />

            <div className="popular-card-content">
              <span>Cereal Crop</span>
              <h3>Maize</h3>
              <p>Discover maize cultivation and varieties.</p>
              <Link to="/crops/maize">
                View Details <ArrowRight size={16} />
              </Link>
            </div>
          </div>

        </div>

        <div className="view-all-container">
          <Link to="/crops" className="view-all-btn">
            View All Crops <ArrowRight size={18} />
          </Link>
        </div>

      </section>


      {/* ================= WHY AGRISURE ================= */}

      <section className="why-section">

        <div className="why-content">

          <span className="section-tag">WHY AGRISURE?</span>

          <h2>
            Knowledge That Helps
            Agriculture Grow.
          </h2>

          <p>
            Agriculture involves much more than growing crops.
            Understanding varieties, soil conditions, water
            requirements and plant health is essential.
          </p>

          <div className="why-points">

            <div>
              <div className="why-icon">
                <BookOpen size={22} />
              </div>

              <div>
                <h3>Organized Knowledge</h3>
                <p>
                  Agricultural information organized
                  into easy-to-understand categories.
                </p>
              </div>
            </div>


            <div>
              <div className="why-icon">
                <Leaf size={22} />
              </div>

              <div>
                <h3>Detailed Crop Information</h3>
                <p>
                  Explore crop varieties, growing conditions,
                  diseases and cultivation practices.
                </p>
              </div>
            </div>


            <div>
              <div className="why-icon">
                <Sprout size={22} />
              </div>

              <div>
                <h3>One Knowledge Platform</h3>
                <p>
                  Access different agricultural topics
                  through one platform.
                </p>
              </div>
            </div>

          </div>

        </div>


        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
            alt="Beautiful agricultural landscape"
          />
        </div>

      </section>


      {/* ================= FINAL CTA ================= */}

      <section className="cta-section">

        <div>
          <span>GROW YOUR AGRICULTURAL KNOWLEDGE</span>

          <h2>
            Start Exploring the World of Agriculture.
          </h2>

          <p>
            From crop varieties to soil health,
            discover the knowledge behind better cultivation.
          </p>

          <Link to="/crops" className="cta-button">
            Explore Agrisure <ArrowRight size={18} />
          </Link>
        </div>

      </section>

    </div>
  );
}

export default Home;