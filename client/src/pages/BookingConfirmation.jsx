import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;
  const room = location.state?.room;
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
  async function fetchHotel() {
    if (!booking) {
      return;
    }

    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://127.0.0.1:8000/api/hotels/${booking.hotelId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
}, [booking, navigate]);


  if (!booking || !room) {
  return <p>No booking information available.</p>;
}

  const checkInDate = new Date(booking.checkIn);
  const checkOutDate = new Date(booking.checkOut);

  const numberOfNights =
  (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24);

  const subtotal = numberOfNights * Number(room.nightlyPrice);
  const vat = subtotal * 0.18;
  const finalPrice = subtotal + vat;

 return (
  <main className="confirmation-page">
    <section className="confirmation-card">

      <div className="confirmation-header">
        <div className="confirmation-check">
          ✓
        </div>

        <p className="section-eyebrow">
          RESERVATION CONFIRMED
        </p>

        <h1>Your stay is booked.</h1>

        <p className="confirmation-intro">
          We look forward to welcoming you to SERENA.
        </p>
      </div>

      <div className="confirmation-number">
        <span>Booking Number</span>
        <strong>{booking.bookingNumber}</strong>
      </div>

      <div className="confirmation-columns">

        <div className="confirmation-details">
          <h2>Stay details</h2>

          <div className="confirmation-row">
            <span>Guest</span>
            <strong>{booking.bookerName}</strong>
          </div>

          <div className="confirmation-row">
            <span>Hotel</span>
            <strong>
              {hotel ? hotel.name : "Loading..."}
            </strong>
          </div>

          <div className="confirmation-row">
            <span>Room</span>
            <strong>{room.name}</strong>
          </div>

          <div className="confirmation-row">
            <span>Check-in</span>
            <strong>
              {checkInDate.toLocaleDateString()}
            </strong>
          </div>

          <div className="confirmation-row">
            <span>Check-out</span>
            <strong>
              {checkOutDate.toLocaleDateString()}
            </strong>
          </div>

          <div className="confirmation-row">
            <span>Number of Nights</span>
            <strong>{numberOfNights}</strong>
          </div>
        </div>

        <div className="confirmation-price">
          <h2>Price summary</h2>

          <div className="confirmation-row">
            <span>Nightly Rate</span>
            <strong>
              ₪{Number(room.nightlyPrice).toFixed(2)}
            </strong>
          </div>

          <div className="confirmation-row">
            <span>Subtotal</span>
            <strong>
              ₪{subtotal.toFixed(2)}
            </strong>
          </div>

          <div className="confirmation-row">
            <span>VAT (18%)</span>
            <strong>
              ₪{vat.toFixed(2)}
            </strong>
          </div>

          <div className="confirmation-total">
            <span>Final Price</span>
            <strong>
              ₪{finalPrice.toFixed(2)}
            </strong>
          </div>
        </div>

      </div>
    </section>
  </main>
);
}

export default BookingConfirmation;