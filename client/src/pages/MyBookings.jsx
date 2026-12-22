import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBookings() {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://127.0.0.1:8000/api/bookings/my",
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

      setBookings(data);
      setLoading(false);
    }

    fetchBookings();
  }, [navigate]);

  if (loading) {
    return (
      <div>
        <h1>My Bookings</h1>
        <p>Loading bookings...</p>
      </div>
    );
  }
return (
  <main className="my-bookings-page">
    <div className="my-bookings-heading">
      <p className="section-eyebrow">YOUR RESERVATIONS</p>
      <h1>My Bookings</h1>
      <p>
        View the details of your upcoming and previous stays.
      </p>
    </div>

    {bookings.length === 0 ? (
      <div className="empty-bookings">
        <h2>No stays yet.</h2>
        <p>
          When you reserve a room, your booking will appear here.
        </p>
      </div>
    ) : (
      <div className="bookings-list">
        {bookings.map((booking) => {
          const checkIn = new Date(booking.checkIn);
          const checkOut = new Date(booking.checkOut);

          const millisecondsPerDay = 1000 * 60 * 60 * 24;

          const numberOfNights =
            (checkOut - checkIn) / millisecondsPerDay;

          const nightlyPrice = Number(
            booking.room.nightlyPrice
          );

          const subtotal =
            numberOfNights * nightlyPrice;

          const vat = subtotal * 0.18;

          const totalPrice =
            subtotal + vat;

          return (
            <article
              className="booking-card"
              key={booking.id}
            >
              <div className="booking-card-image-wrapper">
                <img
                  className="booking-card-image"
                  src={booking.room.imageUrl}
                  alt={booking.room.name}
                />
              </div>

              <div className="booking-card-content">
                <div className="booking-card-top">
                  <div>
                    <p className="section-eyebrow">
                      {booking.hotel.name}
                    </p>

                    <h2>{booking.room.name}</h2>
                  </div>

                  <div className="booking-card-number">
                    <span>Booking Number</span>
                    <strong>
                      {booking.bookingNumber}
                    </strong>
                  </div>
                </div>

                <div className="booking-card-details">
                  <div>
                    <span>Guest</span>
                    <strong>
                      {booking.bookerName}
                    </strong>
                  </div>

                  <div>
                    <span>Check-in</span>
                    <strong>
                      {checkIn.toLocaleDateString()}
                    </strong>
                  </div>

                  <div>
                    <span>Check-out</span>
                    <strong>
                      {checkOut.toLocaleDateString()}
                    </strong>
                  </div>

                  <div>
                    <span>Nights</span>
                    <strong>
                      {numberOfNights}
                    </strong>
                  </div>
                </div>

                <div className="booking-card-price">
                  <div>
                    <span>Nightly Rate</span>
                    <strong>
                      ₪{nightlyPrice.toFixed(2)}
                    </strong>
                  </div>

                  <div>
                    <span>Subtotal</span>
                    <strong>
                      ₪{subtotal.toFixed(2)}
                    </strong>
                  </div>

                  <div>
                    <span>VAT (18%)</span>
                    <strong>
                      ₪{vat.toFixed(2)}
                    </strong>
                  </div>

                  <div className="booking-card-total">
                    <span>Total Paid</span>
                    <strong>
                      ₪{totalPrice.toFixed(2)}
                    </strong>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    )}
  </main>
);
}

export default MyBookings;