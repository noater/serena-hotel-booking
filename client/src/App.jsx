import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import RoomDetails from "./pages/RoomDetails";
import Booking from "./pages/Booking";
import BookingConfirmation from "./pages/BookingConfirmation";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import MyBookings from "./pages/MyBookings";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
  path="/hotels"
  element={
    <ProtectedRoute>
      <Hotels />
    </ProtectedRoute>
  }
/>
        <Route
  path="/hotels/:id"
  element={
    <ProtectedRoute>
      <HotelDetails />
    </ProtectedRoute>
  }
/>

<Route
  path="/rooms/:id"
  element={
    <ProtectedRoute>
      <RoomDetails />
    </ProtectedRoute>
  }
/>

<Route
  path="/booking/:roomId"
  element={
    <ProtectedRoute>
      <Booking />
    </ProtectedRoute>
  }
/>

<Route
  path="/booking-confirmation"
  element={
    <ProtectedRoute>
      <BookingConfirmation />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-bookings"
  element={
    <ProtectedRoute>
      <MyBookings />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;