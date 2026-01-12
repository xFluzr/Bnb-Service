import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        customer: true,
        room: true,
        payment: true, // Dołączamy informację o płatności
      },
      orderBy: { check_in: "desc" },
    });
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd pobierania rezerwacji" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      roomId,
      checkIn,
      checkOut,
      firstName,
      lastName,
      email,
      telephone,
      paymentMethod,
    } = body;

    if (!roomId || !email || !checkIn || !checkOut) {
      return NextResponse.json(
        { error: "Brak wymaganych danych" },
        { status: 400 }
      );
    }

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    const overlappingBooking = await prisma.booking.findFirst({
      where: {
        room_id: parseInt(roomId),
        status: { in: ["confirmed", "checked_in", "paid"] },
        AND: [{ check_in: { lt: endDate } }, { check_out: { gt: startDate } }],
      },
    });

    if (overlappingBooking) {
      return NextResponse.json(
        { error: "Ten termin jest już zajęty! Wybierz inną datę." },
        { status: 409 }
      );
    }

    const room = await prisma.room.findUnique({
      where: { id: parseInt(roomId) },
    });
    if (!room)
      return NextResponse.json(
        { error: "Nie znaleziono pokoju" },
        { status: 404 }
      );

    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) {
      return NextResponse.json(
        { error: "Data wyjazdu musi być później niż przyjazdu" },
        { status: 400 }
      );
    }
    const totalAmount = diffDays * room.price_per_night + 50;

    const customer = await prisma.customer.upsert({
      where: { email: email },
      update: {
        first_name: firstName,
        last_name: lastName,
        telephone: telephone,
      },
      create: {
        first_name: firstName,
        last_name: lastName,
        email: email,
        telephone: telephone,
      },
    });

    const result = await prisma.$transaction(async (tx) => {
      const newBooking = await tx.booking.create({
        data: {
          customer_id: customer.id,
          room_id: parseInt(roomId),
          check_in: startDate,
          check_out: endDate,
          status: "confirmed",
          when_created: new Date(),
        },
      });

      const newPayment = await tx.payment.create({
        data: {
          booking_id: newBooking.id,
          amount: totalAmount,
          payment_date: new Date(),
          method: paymentMethod || "karta",
        },
      });
      return { newBooking, newPayment };
    });

    return NextResponse.json(
      { message: "Rezerwacja udana", ...result },
      { status: 201 }
    );
  } catch (error) {
    console.error("Błąd API:", error);
    return NextResponse.json(
      { error: "Błąd tworzenia rezerwacji" },
      { status: 500 }
    );
  }
}
