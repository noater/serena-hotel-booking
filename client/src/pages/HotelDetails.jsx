import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
  async function fetchHotel() {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://127.0.0.1:8000/api/hotels/${id}`,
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

setHotel(data);
  }

  fetchHotel();
}, [id]);
if (!hotel) {
  return <p>Loading hotel...</p>;
}

return (
  <main className="hotel-details-page">
    <Link to="/hotels" className="back-link">
      ← All Hotels
    </Link>

    <section className="hotel-details-hero">
      <div className="hotel-details-image-wrapper">
        <img
          className="hotel-details-image"
          src={hotel.imageUrl}
          alt={hotel.name}
        />
      </div>

      <div className="hotel-details-info">
        <p className="section-eyebrow">
          {hotel.city}, {hotel.country}
        </p>

        <p
          className="hotel-details-stars"
          aria-label={`${hotel.stars} stars`}
        >
          {"★".repeat(hotel.stars)}
        </p>

        <h1>{hotel.name}</h1>

        <p className="hotel-details-description">
          {hotel.description}
        </p>

        <div className="hotel-details-meta">
          <div>
            <span>Rooms</span>
            <strong>{hotel._count.rooms}</strong>
          </div>

          <div>
            <span>Hotel Number</span>
            <strong>{hotel.serialNumber}</strong>
          </div>
        </div>
      </div>
    </section>

    <section className="rooms-section">
      <header className="rooms-section-header">
        <p className="section-eyebrow">ROOMS & SUITES</p>
        <h2>Choose your stay</h2>
      </header>

      <div className="rooms-grid">
        {hotel.rooms.map((room) => (
          <article className="room-card" key={room.id}>
            {room.imageUrl && (
              <Link
                to={`/rooms/${room.id}`}
                className="room-card-image-link"
              >
                <img
                  className="room-card-image"
                  src={room.imageUrl}
                  alt={room.name}
                />
              </Link>
            )}

            <div className="room-card-content">
              <p className="room-card-serial">
                {room.serialNumber}
              </p>

              <h3>
                <Link to={`/rooms/${room.id}`}>
                  {room.name}
                </Link>
              </h3>

              <div className="room-card-details">
                <span>Up to {room.maxGuests} guests</span>
                <span>{Number(room.size)} m²</span>
              </div>

              <div className="room-card-footer">
                <p>
                  <strong>
                    ₪{Number(room.nightlyPrice).toFixed(2)}
                  </strong>
                  <span> / night</span>
                </p>

                <Link
                  to={`/rooms/${room.id}`}
                  className="room-view-link"
                >
                  View Room →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  </main>
);
}

export default HotelDetails;