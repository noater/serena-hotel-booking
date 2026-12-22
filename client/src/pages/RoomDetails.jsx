import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function RoomDetails() {
    const { id } = useParams();
    const [room, setRoom] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
  async function fetchRoom() {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://127.0.0.1:8000/api/rooms/${id}`,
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

setRoom(data);
  }

  fetchRoom();
}, [id, navigate]);

if (!room) {
  return <p>Loading room...</p>;
}
 return (
  <main className="room-details-page">
    <Link
      to={`/hotels/${room.hotelId}`}
      className="back-link"
    >
      ← Back to Hotel
    </Link>

    <section className="room-details-layout">
      <div className="room-details-image-wrapper">
        <img
          className="room-details-image"
          src={room.imageUrl}
          alt={room.name}
        />
      </div>

      <div className="room-details-info">
        <p className="section-eyebrow">
          {room.hotel?.name || "SERENA HOTEL"}
        </p>

        <p className="room-serial">
          {room.serialNumber}
        </p>

        <h1>{room.name}</h1>

        <p className="room-details-description">
          {room.description}
        </p>

        <div className="room-features">
          <div>
            <span>Guests</span>
            <strong>Up to {room.maxGuests}</strong>
          </div>

          <div>
            <span>Room Size</span>
            <strong>{Number(room.size)} m²</strong>
          </div>
        </div>

        <div className="room-booking-area">
          <div className="room-price">
            <span>From</span>

            <p>
              ₪{Number(room.nightlyPrice).toFixed(2)}
              <small> / night</small>
            </p>
          </div>

          <Link
            to={`/booking/${room.id}`}
            className="book-now-button"
          >
            Book Now
          </Link>
        </div>
      </div>
    </section>
  </main>
);
}

export default RoomDetails;