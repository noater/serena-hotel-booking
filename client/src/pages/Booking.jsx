import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Booking() {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    const [bookerName, setBookerName] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [message, setMessage] = useState("");
    const [isBooking, setIsBooking] = useState(false);

    useEffect(() => {
  async function fetchRoom() {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://127.0.0.1:8000/api/rooms/${roomId}`,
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
}, [roomId, navigate]);

if (!room) {
  return <p>Loading room...</p>;
}

async function handleSubmit(e) {
  e.preventDefault();

  if (!bookerName || !checkIn || !checkOut) {
    alert("Please fill in all booking fields");
    return;
  }

  if (new Date(checkOut) <= new Date(checkIn)) {
    alert("Check-out date must be after check-in date");
    return;
  }
  setIsBooking(true);

  const token = localStorage.getItem("token");

const response = await fetch(
  "http://127.0.0.1:8000/api/bookings",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      bookerName,
      checkIn,
      checkOut,
      hotelId: room.hotelId,
      roomId: room.id
    })
  }
);

const data = await response.json();

if (response.status === 401 || response.status === 403) {
  localStorage.removeItem("token");
  navigate("/login");
  return;
}

if (response.ok) {
  navigate("/booking-confirmation", {
    state: {
      booking: data,
      room: room
    }
  });
} else {
  setMessage(data.error);
  setIsBooking(false);
}
}

  return (
  <main className="booking-page">
    <div className="booking-heading">
      <p className="section-eyebrow">YOUR STAY</p>
      <h1>Complete your booking.</h1>
      <p>
        Enter your details and choose the dates for your stay.
      </p>
    </div>

    <div className="booking-layout">

      <section className="booking-summary">
        <img
          className="booking-room-image"
          src={room.imageUrl}
          alt={room.name}
        />

        <div className="booking-summary-content">
          <p className="section-eyebrow">
            {room.hotel.name}
          </p>

          <h2>{room.name}</h2>

          <div className="booking-summary-details">
            <div>
              <span>Guests</span>
              <strong>Up to {room.maxGuests}</strong>
            </div>

            <div>
              <span>Room Size</span>
              <strong>{Number(room.size)} m²</strong>
            </div>
          </div>

          <div className="booking-summary-price">
            <span>Nightly Rate</span>
            <p>
              ₪{Number(room.nightlyPrice).toFixed(2)}
              <small> / night</small>
            </p>
          </div>
        </div>
      </section>

      <section className="booking-form-section">
        <h2>Booking details</h2>

        <form
          className="serena-form"
          onSubmit={handleSubmit}
        >
          <div className="form-field">
            <label htmlFor="booker-name">
              Booker Name
            </label>

            <input
              id="booker-name"
              type="text"
              value={bookerName}
              onChange={(e) => setBookerName(e.target.value)}
              required
            />
          </div>

          <div className="booking-date-fields">
            <div className="form-field">
              <label htmlFor="check-in">
                Check-in
              </label>

              <input
                id="check-in"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="check-out">
                Check-out
              </label>

              <input
                id="check-out"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>
          </div>

          <button
  type="submit"
  className="form-submit-button"
  disabled={isBooking}
>
  {isBooking ? "Booking..." : "Confirm Booking"}
</button>
        </form>

        {message && (
          <p className="form-message">
            {message}
          </p>
        )}
      </section>

    </div>
  </main>
);
}

export default Booking;