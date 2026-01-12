import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    const bookingsToday = await prisma.booking.findMany({
      where: {
        check_in: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        customer: true,
        room: true,
      },
    });

    return NextResponse.json(bookingsToday);
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd pobierania dzisiejszych rezerwacji" },
      { status: 500 }
    );
  }
}
