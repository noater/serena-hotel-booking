import prisma from "./db/prisma.js";

async function main() {
  console.log("Starting database seed...");

  const hotels = [
    {
      name: "Sea View Hotel",
      stars: 5,
      country: "Israel",
      city: "Tel Aviv",
      serialNumber: "HTL001",
      description:
        "A relaxing seaside retreat in Tel Aviv, offering elegant rooms, Mediterranean views, and easy access to the beach.",
      imageUrl: "/images/hotels/sea-view-hotel.jpg",
    },
    {
      name: "Desert Moon Hotel",
      stars: 4,
      country: "Israel",
      city: "Eilat",
      serialNumber: "HTL002",
      description:
        "A peaceful desert-inspired escape in Eilat, combining warm hospitality, relaxing surroundings, and views of the southern landscape.",
      imageUrl: "/images/hotels/desert-moon-hotel.jpg",
    },
    {
      name: "Mountain Breeze Hotel",
      stars: 4,
      country: "Israel",
      city: "Jerusalem",
      serialNumber: "HTL003",
      description:
        "A calm Jerusalem stay inspired by stone, gardens, and mountain air, with comfortable rooms close to the city's attractions.",
      imageUrl: "/images/hotels/mountain-breeze-hotel.jpg",
    },
    {
      name: "Galilee Garden Hotel",
      stars: 3,
      country: "Israel",
      city: "Tiberias",
      serialNumber: "HTL004",
      description:
        "A welcoming garden retreat in Tiberias, offering a peaceful atmosphere near the Sea of Galilee and the beauty of northern Israel.",
      imageUrl: "/images/hotels/galilee-garden-hotel.jpg",
    },
  ];
  const seededHotels = {};

  for (const hotelData of hotels) {
    const hotel = await prisma.hotel.upsert({
      where: {
        serialNumber: hotelData.serialNumber,
      },
      update: hotelData,
      create: hotelData,
    });

    seededHotels[hotel.serialNumber] = hotel.id;
  }

  console.log("Hotels seeded successfully.");
  const rooms = [
    // Sea View Hotel — Hotel 1
    {
      name: "Deluxe Sea View",
      serialNumber: "ROOM001",
      maxGuests: 2,
      nightlyPrice: 850,
      size: 32.5,
      description:
        "A bright and comfortable room with beautiful sea views, ideal for couples or solo travelers.",
      imageUrl: "/images/rooms/deluxe-sea-view.jpg",

      hotelId: seededHotels["HTL001"],
    },
    {
      name: "Ocean Suite",
      serialNumber: "ROOM002",
      maxGuests: 4,
      nightlyPrice: 1200,
      size: 45,
      description:
        "A spacious suite overlooking the Mediterranean, with extra room for families or small groups.",
      imageUrl: "/images/rooms/ocean-suite.jpg",

      hotelId: seededHotels["HTL001"],
    },
    {
      name: "Standard Sea Room",
      serialNumber: "ROOM003",
      maxGuests: 2,
      nightlyPrice: 650,
      size: 25,
      description:
        "A cozy and practical room with a relaxing coastal atmosphere, perfect for a comfortable Tel Aviv stay.",
      imageUrl: "/images/rooms/standard-sea-room.jpg",

      hotelId: seededHotels["HTL001"],
    },
    {
      name: "Family Sea Room",
      serialNumber: "ROOM004",
      maxGuests: 5,
      nightlyPrice: 1400,
      size: 55,
      description:
        "A spacious family room designed for a relaxing seaside vacation, with plenty of room for up to five guests.",
      imageUrl: "/images/rooms/family-sea-room.jpg",

      hotelId: seededHotels["HTL001"],
    },
    {
      name: "Penthouse Suite",
      serialNumber: "ROOM005",
      maxGuests: 4,
      nightlyPrice: 2000,
      size: 75,
      description:
        "Our most spacious sea-view suite, offering an elegant setting and a premium stay above the Tel Aviv coastline.",
      imageUrl: "/images/rooms/penthouse-suite.jpg",
      hotelId: seededHotels["HTL001"],
    },

    // Desert Moon Hotel — Hotel 2
    {
      name: "Desert View Room",
      serialNumber: "ROOM006",
      maxGuests: 2,
      nightlyPrice: 600,
      size: 28,
      description:
        "A peaceful room with warm desert-inspired details, ideal for couples looking for a relaxing stay in Eilat.",
      imageUrl: "/images/rooms/desert-view-room.jpg",
      hotelId: seededHotels["HTL002"],
    },
    {
      name: "Desert Suite",
      serialNumber: "ROOM007",
      maxGuests: 4,
      nightlyPrice: 950,
      size: 42,
      description:
        "A spacious suite with a calm desert atmosphere, offering extra comfort for couples, families, or small groups.",
      imageUrl: "/images/rooms/desert-suite.jpg",

      hotelId: seededHotels["HTL002"],
    },
    {
      name: "Family Desert Room",
      serialNumber: "ROOM008",
      maxGuests: 5,
      nightlyPrice: 1100,
      size: 50,
      description:
        "A comfortable family room with generous space for up to five guests, designed for an easygoing Eilat vacation.",
      imageUrl: "/images/rooms/family-desert-room.jpg",

      hotelId: seededHotels["HTL002"],
    },
    {
      name: "Pool View Room",
      serialNumber: "ROOM009",
      maxGuests: 2,
      nightlyPrice: 750,
      size: 30,
      description:
        "A bright room overlooking the pool area, combining comfort with a relaxing resort atmosphere.",
      imageUrl: "/images/rooms/pool-view-room.jpg",
      hotelId: seededHotels["HTL002"],
    },
    {
      name: "Luxury Desert Suite",
      serialNumber: "ROOM010",
      maxGuests: 4,
      nightlyPrice: 1500,
      size: 60,
      description:
        "A spacious premium suite inspired by the desert landscape, designed for guests looking for extra comfort and privacy.",
      imageUrl: "/images/rooms/luxury-desert-suite.jpg",
      hotelId: seededHotels["HTL002"],
    },

    // Mountain Breeze Hotel — Hotel 3
    {
      name: "Mountain View Room",
      serialNumber: "ROOM011",
      maxGuests: 2,
      nightlyPrice: 700,
      size: 30,
      description:
        "A comfortable room with a calm mountain-inspired atmosphere, ideal for couples or solo travelers visiting Jerusalem.",
      imageUrl: "/images/rooms/mountain-view-room.jpg",
      hotelId: seededHotels["HTL003"],
    },
    {
      name: "Mountain Suite",
      serialNumber: "ROOM012",
      maxGuests: 3,
      nightlyPrice: 1000,
      size: 40,
      description:
        "A spacious suite combining modern comfort with a peaceful Jerusalem atmosphere, suitable for up to three guests.",
      imageUrl: "/images/rooms/mountain-suite.jpg",

      hotelId: seededHotels["HTL003"],
    },
    {
      name: "Family Mountain Room",
      serialNumber: "ROOM013",
      maxGuests: 5,
      nightlyPrice: 1250,
      size: 52,
      description:
        "A generous family room with plenty of space for up to five guests, designed for a comfortable stay in Jerusalem.",
      imageUrl: "/images/rooms/family-mountain-room.jpg",

      hotelId: seededHotels["HTL003"],
    },
    {
      name: "Garden Room",
      serialNumber: "ROOM014",
      maxGuests: 2,
      nightlyPrice: 650,
      size: 27,
      description:
        "A cozy room inspired by quiet garden surroundings, offering a relaxing retreat after a day exploring Jerusalem.",
      imageUrl: "/images/rooms/garden-room.jpg",
      hotelId: seededHotels["HTL003"],
    },
    {
      name: "Jerusalem Suite",
      serialNumber: "ROOM015",
      maxGuests: 4,
      nightlyPrice: 1600,
      size: 62,
      description:
        "An elegant and spacious suite offering a premium Jerusalem stay with extra room for families or small groups.",
      imageUrl: "/images/rooms/jerusalem-suite.jpg",
      hotelId: seededHotels["HTL003"],
    },

    // Galilee Garden Hotel — Hotel 4
    {
      name: "Garden View Room",
      serialNumber: "ROOM016",
      maxGuests: 2,
      nightlyPrice: 550,
      size: 26,
      description:
        "A cozy room overlooking peaceful garden surroundings, ideal for a quiet and relaxing stay in Tiberias.",
      imageUrl: "/images/rooms/garden-view-room.jpg",
      hotelId: seededHotels["HTL004"],
    },
    {
      name: "Lake View Room",
      serialNumber: "ROOM017",
      maxGuests: 2,
      nightlyPrice: 700,
      size: 30,
      description:
        "A bright and comfortable room with views inspired by the Sea of Galilee, perfect for couples or solo travelers.",
      imageUrl: "/images/rooms/lake-view-room.jpg",
      hotelId: seededHotels["HTL004"],
    },
    {
      name: "Family Garden Room",
      serialNumber: "ROOM018",
      maxGuests: 5,
      nightlyPrice: 950,
      size: 48,
      description:
        "A spacious family room with a welcoming garden atmosphere and plenty of space for up to five guests.",
      imageUrl: "/images/rooms/family-garden-room.jpg",

      hotelId: seededHotels["HTL004"],
    },
    {
      name: "Galilee Suite",
      serialNumber: "ROOM019",
      maxGuests: 4,
      nightlyPrice: 1200,
      size: 50,
      description:
        "A comfortable suite with generous living space, designed for a relaxing getaway in the Galilee.",
      imageUrl: "/images/rooms/galilee-suite.jpg",

      hotelId: seededHotels["HTL004"],
    },
    {
      name: "Premium Lake Suite",
      serialNumber: "ROOM020",
      maxGuests: 4,
      nightlyPrice: 1450,
      size: 58,
      description:
        "A premium and spacious suite with a peaceful lakeside atmosphere, offering extra comfort for up to four guests.",
      imageUrl: "/images/rooms/premium-lake-suite.jpg",
      hotelId: seededHotels["HTL004"],
    },
  ];

  for (const roomData of rooms) {
    await prisma.room.upsert({
      where: {
        serialNumber: roomData.serialNumber,
      },
      update: roomData,
      create: roomData,
    });
  }

  console.log("Rooms seeded successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
