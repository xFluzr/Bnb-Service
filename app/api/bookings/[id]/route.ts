import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const bookingId = parseInt(params.id);
    const updatedBooking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'w trakcie' }
    });

    return NextResponse.json({ message: 'Gość zameldowany', booking: updatedBooking });
  } catch (error) {
    return NextResponse.json({ error: 'Błąd aktualizacji' }, { status: 500 });
  }
}
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const bookingId = parseInt(params.id);
    await prisma.booking.delete({
      where: { id: bookingId }
    });

    return NextResponse.json({ message: 'Rezerwacja anulowana' });
  } catch (error) {
    return NextResponse.json({ error: 'Błąd usuwania rezerwacji' }, { status: 500 });
  }
}