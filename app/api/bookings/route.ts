import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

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
    const customer = await prisma.customer.upsert({
      where: { email: body.customer.email },
      update: {},
      create: {
        first_name: body.customer.first_name,
        last_name: body.customer.last_name,
        email: body.customer.email,
        telephone: parseInt(body.customer.telephone),
      }
    });
    const newBooking = await prisma.booking.create({
      data: {
        customer_id: customer.id,
        room_id: body.room_id,
        check_in: new Date(body.check_in),
        check_out: new Date(body.check_out),
        status: 'nowa', 
      }
    });

    return NextResponse.json(newBooking, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Błąd tworzenia rezerwacji' }, { status: 500 });
  }
}