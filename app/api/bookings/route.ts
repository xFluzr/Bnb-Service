import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// Uwaga: W Next.js w trybie dev lepiej używać singletona (plik lib/prisma.ts),
// ale ten kod też zadziała (tylko może czasem rzucić ostrzeżenie "Too many connections").
const prisma = new PrismaClient();

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        customer: true, 
        room: true      
      },
      orderBy: { check_in: 'desc' }
    });
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Błąd pobierania rezerwacji' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.room_id || !body.customer) {
        return NextResponse.json({ error: 'Brak wymaganych danych' }, { status: 400 });
    }

    const customer = await prisma.customer.upsert({
      where: { email: body.customer.email },
      update: {
        first_name: body.customer.first_name,
        last_name: body.customer.last_name,
        telephone: body.customer.telephone, 
      },
      create: {
        first_name: body.customer.first_name,
        last_name: body.customer.last_name,
        email: body.customer.email,
        telephone: body.customer.telephone,
      }
    });

    const newBooking = await prisma.booking.create({
      data: {
        customer_id: customer.id,
        room_id: parseInt(body.room_id), 
        check_in: new Date(body.check_in),
        check_out: new Date(body.check_out),
        status: 'nowa', 
      }
    });

    return NextResponse.json(newBooking, { status: 201 });
  } catch (error) {
    console.error("Szczegóły błędu:", error); // Ważne do debugowania
    return NextResponse.json({ error: 'Błąd tworzenia rezerwacji' }, { status: 500 });
  }
}