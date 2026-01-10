import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// 1. GET - Pobranie pojedynczej rezerwacji
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // ZMIANA: Promise
) {
  try {
    const { id } = await params; // ZMIANA: await params
    const bookingId = parseInt(id);

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        customer: true,
        room: true
      }
    });

    if (!booking) {
      return NextResponse.json({ error: 'Nie znaleziono rezerwacji' }, { status: 404 });
    }

    return NextResponse.json(booking);
  } catch (error) {
    return NextResponse.json({ error: 'Błąd serwera' }, { status: 500 });
  }
}

// 2. PATCH - Zmiana statusu (np. zameldowanie)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // ZMIANA: Promise
) {
  try {
    const { id } = await params; // ZMIANA: await params
    const bookingId = parseInt(id);
    
    // Opcjonalnie: można pobrać body, jeśli chcesz zmieniać status dynamicznie
    // const body = await request.json(); 
    
    const updatedBooking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'w trakcie' }
    });

    return NextResponse.json({ message: 'Gość zameldowany', booking: updatedBooking });
  } catch (error) {
    return NextResponse.json({ error: 'Błąd aktualizacji' }, { status: 500 });
  }
}

// 3. DELETE - Usuwanie rezerwacji
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // ZMIANA: Promise
) {
  try {
    const { id } = await params; // ZMIANA: await params
    const bookingId = parseInt(id);
    
    await prisma.booking.delete({
      where: { id: bookingId }
    });

    return NextResponse.json({ message: 'Rezerwacja anulowana' });
  } catch (error) {
    return NextResponse.json({ error: 'Błąd usuwania rezerwacji' }, { status: 500 });
  }
}