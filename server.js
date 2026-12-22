import express from "express";
import prisma from "./db/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

const PORT = 8000;
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      error: "Access token is required",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Access token is required",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({
      error: "Invalid or expired token",
    });
  }
}
function requireAdmin(req, res, next) {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({
      error: "Admin access required",
    });
  }

  next();
}

app.get("/api/hotels", authenticateToken, async (req, res) => {
  const hotels = await prisma.hotel.findMany();
  res.json(hotels);
});
app.post("/api/hotels", authenticateToken, requireAdmin, async (req, res) => {
  const { name, stars, country, city, serialNumber } = req.body;

  if (!name || !stars || !country || !city || !serialNumber) {
    return res.status(400).json({
      error: "All hotel fields are required",
    });
  }

  if (stars < 1 || stars > 5) {
    return res.status(400).json({
      error: "Stars must be between 1 and 5",
    });
  }

  const hotel = await prisma.hotel.create({
    data: {
      name,
      stars,
      country,
      city,
      serialNumber,
    },
  });

  res.status(201).json(hotel);
});
app.get("/api/hotels/:id", authenticateToken, async (req, res) => {
  const id = Number(req.params.id);

  const hotel = await prisma.hotel.findUnique({
    where: {
      id: id,
    },
    include: {
      rooms: true,
      _count: {
        select: {
          rooms: true,
        },
      },
    },
  });

  if (!hotel) {
    return res.status(404).json({
      error: "Hotel not found",
    });
  }

  res.json(hotel);
});

app.post("/api/rooms", authenticateToken, requireAdmin, async (req, res) => {
  const { name, serialNumber, maxGuests, nightlyPrice, size, hotelId } =
    req.body;

  if (
    !name ||
    !serialNumber ||
    !maxGuests ||
    !nightlyPrice ||
    !size ||
    !hotelId
  ) {
    return res.status(400).json({
      error: "All room fields are required",
    });
  }

  const hotel = await prisma.hotel.findUnique({
    where: {
      id: hotelId,
    },
  });

  if (!hotel) {
    return res.status(400).json({
      error: "Hotel does not exist",
    });
  }

  const room = await prisma.room.create({
    data: {
      name,
      serialNumber,
      maxGuests,
      nightlyPrice,
      size,
      hotelId,
    },
  });

  res.status(201).json(room);
});
app.get("/api/rooms", authenticateToken, async (req, res) => {
  const rooms = await prisma.room.findMany();

  res.json(rooms);
});
app.get("/api/rooms/available", async (req, res) => {
  const { checkIn, checkOut } = req.query;

  if (!checkIn || !checkOut) {
    return res.status(400).json({
      error: "Check-in and check-out dates are required",
    });
  }

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
    return res.status(400).json({
      error: "Invalid check-in or check-out date",
    });
  }

  if (checkOutDate <= checkInDate) {
    return res.status(400).json({
      error: "Check-out date must be after check-in date",
    });
  }

  const availableRooms = await prisma.room.findMany({
    where: {
      bookings: {
        none: {
          checkIn: {
            lt: checkOutDate,
          },
          checkOut: {
            gt: checkInDate,
          },
        },
      },
    },
    include: {
      hotel: true,
    },
  });
  if (availableRooms.length === 0) {
    return res.json({
      message: "No rooms found on this date",
    });
  }

  res.json(availableRooms);
});

app.get("/api/rooms/:id", authenticateToken, async (req, res) => {
  const id = Number(req.params.id);

  const room = await prisma.room.findUnique({
    where: {
      id: Number(req.params.id),
    },
    include: {
      hotel: true,
    },
  });

  if (!room) {
    return res.status(404).json({
      error: "Room not found",
    });
  }

  res.json(room);
});
app.get("/api/bookings/my", authenticateToken, async (req, res) => {
  const userId = req.user.userId;

  const bookings = await prisma.booking.findMany({
    where: {
      userId: userId,
    },
    include: {
      hotel: true,
      room: true,
    },
    orderBy: {
      checkIn: "desc",
    },
  });

  res.json(bookings);
});

app.post("/api/bookings", authenticateToken, async (req, res) => {
  const { bookerName, checkIn, checkOut, hotelId, roomId } = req.body;
  const userId = req.user.userId;

  if (!bookerName || !checkIn || !checkOut || !hotelId || !roomId) {
    return res.status(400).json({
      error: "All booking fields are required",
    });
  }

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    return res.status(400).json({
      error: "User does not exist",
    });
  }
  const hotel = await prisma.hotel.findUnique({
    where: {
      id: hotelId,
    },
  });

  if (!hotel) {
    return res.status(400).json({
      error: "Hotel does not exist",
    });
  }

  const room = await prisma.room.findUnique({
    where: {
      id: roomId,
    },
  });

  if (!room) {
    return res.status(400).json({
      error: "Room does not exist",
    });
  }

  if (room.hotelId !== hotelId) {
    return res.status(400).json({
      error: "Room does not belong to the selected hotel",
    });
  }
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
    return res.status(400).json({
      error: "Invalid check-in or check-out date",
    });
  }

  if (checkOutDate <= checkInDate) {
    return res.status(400).json({
      error: "Check-out date must be after check-in date",
    });
  }
  const existingBooking = await prisma.booking.findFirst({
    where: {
      roomId: roomId,
      checkIn: {
        lt: checkOutDate,
      },
      checkOut: {
        gt: checkInDate,
      },
    },
  });

  if (existingBooking) {
    return res.status(400).json({
      error: "Room is already booked for the selected dates",
    });
  }

  const bookingNumber = `BK-${Date.now()}`;

  const booking = await prisma.booking.create({
    data: {
      bookingNumber,
      bookerName,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      userId,
      hotelId,
      roomId,
    },
  });

  res.status(201).json(booking);
});
app.post("/api/users", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      error: "Name, email and password are required",
    });
  }
  const existingUser = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (existingUser) {
    return res.status(400).json({
      error: "Email is already registered",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  res.status(201).json({
    id: user.id,
    name: user.name,
    email: user.email,
    isActive: user.isActive,
  });
});
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
    });
  }

  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (!user) {
    return res.status(400).json({
      error: "Invalid email or password",
    });
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.password);

  if (!passwordIsCorrect) {
    return res.status(400).json({
      error: "Invalid email or password",
    });
  }
  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );

  res.json({
    message: "Login successful",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

app.use(express.static(path.join(__dirname, "client", "dist")));

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
