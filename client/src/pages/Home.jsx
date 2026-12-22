import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">
      <section className="home-hero">
        <div className="home-hero-overlay"></div>

        <div className="home-hero-content">
          <p className="home-eyebrow">SERENA HOTELS & STAYS</p>

          <h1>Find your place to unwind.</h1>

          <p className="home-hero-text">
            Thoughtfully selected stays for quiet mornings,
            beautiful views and slower days.
          </p>

          <Link to="/hotels" className="home-hero-button">
            Explore Hotels
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;