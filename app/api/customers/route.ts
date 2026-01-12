import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const customers = await prisma.customer.findMany({
      orderBy: { last_name: "asc" },
      include: {
        bookings: true,
      },
    });
    return NextResponse.json(customers);
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd pobierania klientów" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const existing = await prisma.customer.findUnique({
      where: { email: body.email },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Klient z tym emailem już istnieje" },
        { status: 400 }
      );
    }

    const newCustomer = await prisma.customer.create({
      data: {
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        telephone: parseInt(body.telephone),
      },
    });

    return NextResponse.json(newCustomer, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Błąd dodawania klienta" },
      { status: 500 }
    );
  }
}
