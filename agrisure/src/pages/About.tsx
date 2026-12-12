import { Sprout, BookOpen, ShieldCheck, Users } from "lucide-react";

import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About Agrisure</h1>

        <p>
          Growing agricultural knowledge for a smarter
          and more sustainable farming future.
        </p>
      </section>

      <section className="about-content">

        <div className="about-introduction">
          <span>WHO WE ARE</span>

          <h2>Knowledge is the foundation of better farming.</h2>

          <p>
            Agrisure is an agricultural knowledge platform designed
            to make useful farming information easier to discover
            and understand.
          </p>

          <p>
            From crop varieties and soil requirements to fertilizers,
            plant diseases and crop protection, our goal is to organize
            agricultural information in one accessible place.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
            alt="Agricultural farmland"
          />
        </div>

      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>

        <p>
          To make agricultural knowledge accessible, organized
          and understandable so that people can make more
          informed farming decisions.
        </p>
      </section>

      <section className="about-values">

        <h2>What Agrisure Offers</h2>

        <div className="about-values-grid">

          <div className="about-value-card">
            <Sprout size={32} />
            <h3>Crop Knowledge</h3>
            <p>Explore crops, varieties and growing requirements.</p>
          </div>

          <div className="about-value-card">
            <BookOpen size={32} />
            <h3>Learning Resources</h3>
            <p>Understand fertilizers, soils and plant diseases.</p>
          </div>

          <div className="about-value-card">
            <ShieldCheck size={32} />
            <h3>Crop Protection</h3>
            <p>Learn about pesticides and responsible crop protection.</p>
          </div>

          <div className="about-value-card">
            <Users size={32} />
            <h3>Accessible Information</h3>
            <p>Find organized agricultural information in one place.</p>
          </div>

        </div>

      </section>

    </div>
  );
};

export default About;