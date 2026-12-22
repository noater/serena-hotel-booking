import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Hotels() {
    const [hotels, setHotels] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
  async function fetchHotels() {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://127.0.0.1:8000/api/hotels",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
  localStorage.removeItem("token");
  navigate("/login");
  return;
}

    setHotels(data);
  }

  fetchHotels();
}, [navigate]);
 return (
  <main className="hotels-page">
    <header className="hotels-header">
      <p className="section-eyebrow">SERENA COLLECTION</p>
      <h1>Our Hotels</h1>
      <p className="hotels-intro">
        Discover thoughtfully selected stays, each with its own
        atmosphere, landscape and sense of place.
      </p>
    </header>

    <section className="hotels-grid">
      {hotels.map((hotel) => (
        <article className="hotel-card" key={hotel.id}>
          <Link
            to={`/hotels/${hotel.id}`}
            className="hotel-card-image-link"
          >
            <img
              className="hotel-card-image"
              src={hotel.imageUrl}
              alt={hotel.name}
            />
          </Link>

          <div className="hotel-card-content">
            <div className="hotel-card-top">
              <p className="hotel-location">
                {hotel.city}, {hotel.country}
              </p>

              <p
                className="hotel-stars"
                aria-label={`${hotel.stars} stars`}
              >
                {"★".repeat(hotel.stars)}
              </p>
            </div>

            <h2>
              <Link to={`/hotels/${hotel.id}`}>
                {hotel.name}
              </Link>
            </h2>

            <p className="hotel-description">
              {hotel.description}
            </p>

            <div className="hotel-card-footer">
              <span className="hotel-serial">
                {hotel.serialNumber}
              </span>

              <Link
                to={`/hotels/${hotel.id}`}
                className="hotel-view-link"
              >
                View Hotel
                <span aria-hidden="true"> →</span>
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  </main>
);}

export default Hotels;