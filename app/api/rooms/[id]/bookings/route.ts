import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const bookings = await prisma.booking.findMany({
      where: {
        room_id: parseInt(id),
        status: { in: ['confirmed', 'checked_in', 'paid'] } 
      },
      select: {
        check_in: true,
        check_out: true
      }
    });

    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Błąd pobierania dat' }, { status: 500 });
  }
}